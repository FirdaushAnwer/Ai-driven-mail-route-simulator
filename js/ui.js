

window.UIModule = (function () {

    // --- ELEMENT REFERENCES ---
    // Centralized cache of DOM elements to avoid repeated querySelector calls
    const elements = {
        // Route Planner Elements
        originSelect: document.getElementById('origin-select'),
        destSelect: document.getElementById('dest-select'),
        findBtn: document.getElementById('find-route-btn'),
        resetBtn: document.getElementById('reset-btn'),
        resultsPanel: document.getElementById('results-panel'),
        disruptionPanel: document.getElementById('disruption-panel'),
        activeSegmentsList: document.getElementById('active-segments-list'),
        comparisonCard: document.getElementById('comparison-card'),
        priorityBtns: document.querySelectorAll('.priority-btn'),

        // Navigation Tabs
        navBtns: document.querySelectorAll('.nav-btn'),
        tabContents: document.querySelectorAll('.tab-content'),

        // Booking & Tracking Elements
        subNavBtns: document.querySelectorAll('.sub-nav-btn'),
        bookingView: document.getElementById('booking-view'),
        trackingView: document.getElementById('tracking-view'),
        bookOrigin: document.getElementById('book-origin'),
        bookDest: document.getElementById('book-dest'),
        bookBtn: document.getElementById('book-btn'),
        bookingSuccess: document.getElementById('booking-success'),
        newTrackingId: document.getElementById('new-tracking-id'),

        // Tracking Input
        trackInput: document.getElementById('track-input'),
        trackBtn: document.getElementById('track-btn'),
        trackingResult: document.getElementById('tracking-result'),
        trackStatusContent: document.getElementById('track-status-content'),

        // Cascading Dropdowns (Route Planner)
        originState: document.getElementById('origin-state'),
        originDistrict: document.getElementById('origin-district'),
        originCity: document.getElementById('origin-city'),
        destState: document.getElementById('dest-state'),
        destDistrict: document.getElementById('dest-district'),
        destCity: document.getElementById('dest-city'),

        // Cost Calculation Inputs
        costDisplay: document.getElementById('cost-display'),
        costBase: document.getElementById('cost-base'),
        costGst: document.getElementById('cost-gst'),
        itemWeight: document.getElementById('item-weight'),
        itemType: document.getElementById('item-type'),
        itemFragile: document.getElementById('item-fragile')
    };

    let currentPriority = 'fastest';
    let currentRoute = null;
    let disruptionState = {}; // Stores status of edges (Normal vs Delayed vs Broken)

    /**
     * Initialization Routine
     */
    function init() {
        populateSelects();
        attachListeners();

        // Initialize disruption state for all connections as 'Normal' (1.0)
        window.DataModule.getConnections().forEach(conn => {
            disruptionState[conn.id] = 1.0;
        });
    }

    /**
     * Populates initial dropdown options.
     */
    function populateSelects() {
        const hubs = window.DataModule.HUBS;

        // Populate simple Hub lists for Booking
        const fillFlat = (sel) => {
            if (!sel) return;
            sel.innerHTML = '<option value="">Select Hub...</option>';
            hubs.sort((a, b) => a.name.localeCompare(b.name)).forEach(hub => {
                let opt = new Option(hub.name, hub.id);
                sel.add(opt);
            });
        };
        fillFlat(elements.bookOrigin);
        fillFlat(elements.bookDest);

        // Populate State Dropdowns for Planner
        const states = [...new Set(hubs.map(h => h.state))].sort();

        const fillStates = (sel) => {
            if (!sel) return;
            sel.innerHTML = '<option value="">Select State...</option>';
            states.forEach(state => {
                sel.add(new Option(state, state));
            });
        };

        fillStates(elements.originState);
        fillStates(elements.destState);
    }

    // --- CASCADING DROPDOWN LOGIC ---

    function populateDistricts(stateSelect, districtSelect) {
        districtSelect.innerHTML = '<option value="">Select District...</option>';
        districtSelect.disabled = true;

        const state = stateSelect.value;
        if (!state) return;

        const hubs = window.DataModule.HUBS.filter(h => h.state === state);
        const districts = [...new Set(hubs.map(h => h.district || h.city))].sort();

        districts.forEach(dist => {
            districtSelect.add(new Option(dist, dist));
        });
        districtSelect.disabled = false;
    }

    function populateCities(districtSelect, citySelect) {
        citySelect.innerHTML = '<option value="">Select City...</option>';
        citySelect.disabled = true;

        const district = districtSelect.value;
        if (!district) return;

        const hubs = window.DataModule.HUBS.filter(h => (h.district || h.city) === district);
        const cities = [...new Set(hubs.map(h => h.city))].sort();

        cities.forEach(city => {
            citySelect.add(new Option(city, city));
        });
        citySelect.disabled = false;
    }

    function populateHubsByCity(citySelect, hubSelect) {
        hubSelect.innerHTML = '<option value="">Select Hub...</option>';
        hubSelect.disabled = true;

        const city = citySelect.value;
        if (!city) return;

        const hubs = window.DataModule.HUBS.filter(h => h.city === city);
        hubs.forEach(hub => {
            hubSelect.add(new Option(hub.name, hub.id));
        });

        // Auto-select if there is only one hub in the city
        if (hubs.length === 1) {
            hubSelect.value = hubs[0].id;
        }
        hubSelect.disabled = false;
    }

    // --- COST ESTIMATION ---

    function updateCostEstimation() {
        const weight = parseFloat(elements.itemWeight.value) || 1.0;
        const type = elements.itemType.value || "Parcel";
        const fragile = elements.itemFragile.checked;

        // Pricing Rates
        let ratePerKg = 50; // Standard Parcel
        if (type === "Document") ratePerKg = 100;
        if (type === "Electronics") ratePerKg = 150;
        if (type === "Perishable") ratePerKg = 120;

        let baseTotal = Math.ceil(weight * ratePerKg);
        if (fragile) baseTotal += 100; // Handling Fee

        const gst = Math.ceil(baseTotal * 0.18);
        const finalTotal = baseTotal + gst;

        if (elements.costDisplay) {
            if (elements.costBase) elements.costBase.textContent = baseTotal;
            if (elements.costGst) elements.costGst.textContent = gst;
            elements.costDisplay.textContent = finalTotal;
        }
    }

    // --- EVENT LISTENERS ---

    function attachListeners() {
        // 1. Route Planner Controls
        elements.priorityBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                elements.priorityBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                currentPriority = e.target.dataset.priority;
            });
        });

        if (elements.findBtn) elements.findBtn.addEventListener('click', handleFindRoute);

        if (elements.resetBtn) elements.resetBtn.addEventListener('click', () => {
            window.MapModule.clearRoute();
            elements.resultsPanel.classList.add('hidden');
            elements.disruptionPanel.classList.add('hidden');
            disruptionState = {};
            currentRoute = null;
            window.DataModule.getConnections().forEach(conn => {
                disruptionState[conn.id] = 1.0;
            });
        });

        // 2. Tab Navigation
        elements.navBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabId = e.target.dataset.tab;

                elements.navBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                elements.tabContents.forEach(content => {
                    content.classList.add('hidden');
                    if (content.id === tabId) content.classList.remove('hidden');
                });

                // Helper: Auto-copy selected hubs to booking form
                if (tabId === 'book-tab') {
                    if (elements.originSelect && elements.originSelect.value) {
                        elements.bookOrigin.value = elements.originSelect.value;
                    }
                    if (elements.destSelect && elements.destSelect.value) {
                        elements.bookDest.value = elements.destSelect.value;
                    }
                }
            });
        });

        // 3. Sub-Navigation (Book vs Track)
        elements.subNavBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const isTrack = e.target.id === 'show-track-form';

                elements.subNavBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                if (isTrack) {
                    elements.bookingView.classList.add('hidden');
                    elements.trackingView.classList.remove('hidden');
                } else {
                    elements.bookingView.classList.remove('hidden');
                    elements.trackingView.classList.add('hidden');
                }
            });
        });

        // 4. Booking Actions
        if (elements.bookBtn) elements.bookBtn.addEventListener('click', handleBooking);
        if (elements.itemWeight) elements.itemWeight.addEventListener('input', updateCostEstimation);
        if (elements.itemType) elements.itemType.addEventListener('change', updateCostEstimation);
        if (elements.itemFragile) elements.itemFragile.addEventListener('change', updateCostEstimation);

        // Initial Calculation
        updateCostEstimation();

        // 5. Tracking Actions
        if (elements.trackBtn) elements.trackBtn.addEventListener('click', handleTracking);

        // 6. Cascading Dropdown Listeners (Origin)
        if (elements.originState) {
            elements.originState.addEventListener('change', () => {
                populateDistricts(elements.originState, elements.originDistrict);
                clearDropdown(elements.originCity, 'Select District First...');
                clearDropdown(elements.originSelect, 'Select City First...');
            });
        }
        if (elements.originDistrict) {
            elements.originDistrict.addEventListener('change', () => {
                populateCities(elements.originDistrict, elements.originCity);
                clearDropdown(elements.originSelect, 'Select City First...');
            });
        }
        if (elements.originCity) {
            elements.originCity.addEventListener('change', () => {
                populateHubsByCity(elements.originCity, elements.originSelect);
            });
        }

        // 7. Cascading Dropdown Listeners (Destination)
        if (elements.destState) {
            elements.destState.addEventListener('change', () => {
                populateDistricts(elements.destState, elements.destDistrict);
                clearDropdown(elements.destCity, 'Select District First...');
                clearDropdown(elements.destSelect, 'Select City First...');
            });
        }
        if (elements.destDistrict) {
            elements.destDistrict.addEventListener('change', () => {
                populateCities(elements.destDistrict, elements.destCity);
                clearDropdown(elements.destSelect, 'Select City First...');
            });
        }
        if (elements.destCity) {
            elements.destCity.addEventListener('change', () => {
                populateHubsByCity(elements.destCity, elements.destSelect);
            });
        }
    }

    function clearDropdown(el, msg) {
        el.innerHTML = `<option value="">${msg}</option>`;
        el.disabled = true;
    }

    // --- MAIN ROUTE LOGIC ---

    function handleFindRoute() {
        const origin = elements.originSelect.value;
        const dest = elements.destSelect.value;

        if (!origin || !dest) {
            showNotification({ type: 'Warning', msg: "Please select both origin and destination." });
            return;
        }
        if (origin === dest) {
            showNotification({ type: 'Warning', msg: "Origin and Destination cannot be the same." });
            return;
        }

        const route = window.GraphModule.findRoute(origin, dest, currentPriority);

        if (route) {
            currentRoute = route;
            // Map actions
            window.MapModule.clearRoute();
            window.MapModule.drawRoute(route, false);

            showDisruptionPanel(route);
            showResults(route, route);
        } else {
            showNotification({ type: 'Error', msg: "No route found!" });
        }
    }

    // --- MAIN BOOKING LOGIC ---

    async function handleBooking(e) {
        if (e) e.preventDefault();

        try {
            // Collect Form Data
            const originId = elements.bookOrigin.value;
            const destId = elements.bookDest.value;
            const sender = document.getElementById('sender-name').value;
            const senderPhone = document.getElementById('sender-phone').value;
            const senderEmail = document.getElementById('sender-email').value;
            const receiver = document.getElementById('receiver-name').value;
            const receiverPhone = document.getElementById('receiver-phone').value;
            const receiverEmail = document.getElementById('receiver-email').value;

            // Collect Item Details
            const weightInput = document.getElementById('item-weight');
            const weight = weightInput ? (weightInput.value || "1.0") : "1.0";
            const typeInput = document.getElementById('item-type');
            const type = typeInput ? typeInput.value : "Parcel";
            const fragileInput = document.getElementById('item-fragile');
            const fragile = fragileInput ? fragileInput.checked : false;

            // Simple Validation
            if (!originId || !destId || !sender || !receiver || !senderPhone || !receiverPhone) {
                showNotification({ type: 'Warning', msg: "Please fill in all fields (Name, Phone, Origin, Dest)." });
                return;
            }
            if (originId === destId) {
                showNotification({ type: 'Warning', msg: "Origin and Destination cannot be the same." });
                return;
            }

            const details = {
                sender,
                senderPhone,
                senderEmail,
                receiver,
                receiverPhone,
                receiverEmail,
                originId,
                destId,
                priority: currentPriority,
                weight: parseFloat(weight),
                type,
                fragile
            };

            // Process Booking
            const result = await window.TrackingModule.bookConsignment(details);

            if (result) {
                console.log("✅ Booking successful:", result);
                elements.bookingSuccess.classList.remove('hidden');
                elements.newTrackingId.textContent = result.id;
            } else {
                showNotification({ type: 'Error', msg: "Booking Failed: No valid route available." });
            }
        } catch (err) {
            console.error("CRITICAL: handleBooking crashed", err);
            showNotification({ type: 'Error', msg: "System Error: " + err.message });
        }
    }

    // --- TRACKING LOGIC ---


    // --- LIVE TRACKING POLLER ---
    let trackingInterval = null;

    function startLiveTracking(consignment) {
        if (trackingInterval) clearInterval(trackingInterval);

        const poll = () => {
            const details = window.TrackingModule.getTrackingDetails(consignment);
            if (!details) return;

            // 1. Update Map Position
            if (consignment.route) {
                window.MapModule.showProgress(consignment.route, details.progress);
            }

            // 2. Update Status Text in real-time
            const statusEl = document.querySelector('.tracking-stat strong'); // Target the Status element
            if (statusEl) {
                if (details.status === 'In Transit') {
                    const mins = Math.ceil(details.remainingSeconds / 60);
                    statusEl.textContent = `In Transit (Arriving in ${mins} min)`;
                    statusEl.style.color = '#E91E63'; // Live color
                } else {
                    statusEl.textContent = details.status;
                    statusEl.style.color = details.status === 'Delivered' ? 'green' : 'var(--primary-color)';
                }
            }

            // Auto-stop if delivered
            if (details.progress >= 1) {
                clearInterval(trackingInterval);
            }
        };

        // Initial call
        poll();

        // Loop every 5 seconds
        trackingInterval = setInterval(poll, 5000);
    }

    async function handleTracking() {
        const id = elements.trackInput.value.trim();
        if (!id) return;

        // Clear previous poller
        if (trackingInterval) clearInterval(trackingInterval);

        const consignment = await window.TrackingModule.getConsignment(id);
        const resultPanel = elements.trackingResult;
        const content = elements.trackStatusContent;

        resultPanel.classList.remove('hidden');

        if (!consignment) {
            content.innerHTML = `<p style="color:var(--primary-color); font-weight:bold;">Consignment not found.</p>`;
            return;
        }

        const originName = window.DataModule.HUBS.find(h => h.id === consignment.originId)?.name;
        const destName = window.DataModule.HUBS.find(h => h.id === consignment.destId)?.name;

        // Visual Badge for Fragile items
        const fragileBadge = consignment.fragile
            ? '<span style="color:red; font-weight:bold; font-size:0.8rem; border:1px solid red; padding:2px 4px; border-radius:4px;">FRAGILE</span>'
            : '';

        // Build History Timeline
        let timelineHtml = `<div class="tracking-timeline">`;
        consignment.history.forEach(item => {
            timelineHtml += `
            <div class="timeline-item">
                <div class="status">${item.status}</div>
                <div class="desc">${item.description}</div>
                <div class="time">${item.timestamp.toLocaleString()}</div>
            </div>`;
        });
        timelineHtml += `</div>`;

        content.innerHTML = `
            <div class="tracking-info">
                <div class="tracking-stat"><span>Status:</span> <strong style="color:var(--primary-color)">${consignment.status}</strong></div>
                <div class="tracking-stat"><span>Sender:</span> <span>${consignment.sender || 'N/A'} <small>(${consignment.senderPhone || '-'})</small></span></div>
                <div class="tracking-stat"><span>Receiver:</span> <span>${consignment.receiver || 'N/A'} <small>(${consignment.receiverPhone || '-'})</small></span></div>
                <div class="tracking-stat"><span>Item:</span> <span>${consignment.type} (${consignment.weight}kg) ${fragileBadge}</span></div>
                <div class="tracking-stat"><span>Origin:</span> ${originName}</div>
                <div class="tracking-stat"><span>Destination:</span> ${destName}</div>
                <div class="tracking-stat"><span>ETA:</span> ${new Date(consignment.eta).toLocaleString('en-US', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}</div>
            </div>
            
            <div class="route-breakdown" style="margin-top: 20px; border-top: 1px solid #eee; padding-top: 15px;">
                <h4 style="margin: 0 0 10px 0; color: var(--primary-color);">Journey Breakdown</h4>
                ${consignment.route ? consignment.route.path.map(step => {
            const durationStr = step.duration >= 60
                ? `${Math.floor(step.duration / 60)}h ${step.duration % 60}m`
                : `${step.duration}m`;
            return `
                    <div style="display: flex; justify-content: space-between; font-size: 0.9em; margin-bottom: 5px; padding: 5px; background: #f9f9f9; border-radius: 4px;">
                        <span>
                            <strong>${window.DataModule.HUBS.find(h => h.id === step.from)?.name || step.from}</strong> 
                            &rarr; 
                            <strong>${window.DataModule.HUBS.find(h => h.id === step.to)?.name || step.to}</strong>
                            <span style="color: #666; font-size: 0.85em;"> (${step.mode.toUpperCase()})</span>
                        </span>
                        <span>⏱️ ${durationStr}</span>
                    </div>`;
        }).join('') : '<p>Route details unavailable.</p>'}
            </div>

            ${timelineHtml}
        `;

        // Visualize on Map
        if (consignment.route) {
            window.MapModule.clearRoute();
            window.MapModule.drawRoute(consignment.route, false);

            // START REAL-TIME TRACKING INSTEAD OF ANIMATION
            startLiveTracking(consignment);
        }
    }

    // --- DISRUPTION SIMULATION ---

    function getDisruptionState(edgeId) {
        return disruptionState[edgeId] || 1.0;
    }

    function showDisruptionPanel(route) {
        elements.disruptionPanel.classList.remove('hidden');
        elements.activeSegmentsList.innerHTML = '';

        route.path.forEach(edge => {
            const div = document.createElement('div');
            div.className = 'segment-item';

            const isDelayed = disruptionState[edge.id] > 1.0;
            const isBroken = disruptionState[edge.id] === Infinity;

            div.innerHTML = `
                <div class="segment-header">
                    ${edge.from} ➔ ${edge.to} (${edge.mode.toUpperCase()})
                </div>
                <div class="segment-details">
                   Dur: ${edge.duration}m | Rel: ${(edge.reliability * 100).toFixed(0)}%
                </div>
                <div class="disruption-controls">
                    <label>
                        <input type="checkbox" class="delay-check" data-id="${edge.id}" ${isDelayed ? 'checked' : ''}>
                        Heavy Traffic / Delay (2x time)
                    </label>
                    <label>
                        <input type="checkbox" class="broken-check" data-id="${edge.id}" ${isBroken ? 'checked' : ''}>
                        Link Down / Cancelled
                    </label>
                </div>
            `;
            elements.activeSegmentsList.appendChild(div);
        });

        // Attach listeners for simulator toggles
        elements.activeSegmentsList.querySelectorAll('.delay-check').forEach(box => {
            box.addEventListener('change', (e) => {
                const id = e.target.dataset.id;
                // delay logic (2.0 factor)
                if (e.target.checked) {
                    disruptionState[id] = 2.0;
                    // Uncheck broken if checked
                    e.target.parentElement.nextElementSibling.querySelector('input').checked = false;
                } else {
                    disruptionState[id] = 1.0;
                }
                reCalculateWithDisruption();
            });
        });

        elements.activeSegmentsList.querySelectorAll('.broken-check').forEach(box => {
            box.addEventListener('change', (e) => {
                const id = e.target.dataset.id;
                // break logic (Infinity)
                if (e.target.checked) {
                    disruptionState[id] = Infinity;
                    // Uncheck delay if checked
                    e.target.parentElement.previousElementSibling.querySelector('input').checked = false;
                } else {
                    disruptionState[id] = 1.0;
                }
                reCalculateWithDisruption();
            });
        });
    }

    function reCalculateWithDisruption() {
        const origin = elements.originSelect.value;
        const dest = elements.destSelect.value;
        if (!origin || !dest) return;

        const newRoute = window.GraphModule.findRoute(origin, dest, currentPriority);

        window.MapModule.clearRoute();
        if (newRoute) {
            window.MapModule.drawRoute(newRoute, false);
        }
        showResults(currentRoute, newRoute);
    }

    function formatDuration(minutes) {
        const days = Math.floor(minutes / 1440);
        const hours = Math.floor((minutes % 1440) / 60);
        const mins = minutes % 60;

        let parts = [];
        if (days > 0) parts.push(`${days}d`);
        if (hours > 0) parts.push(`${hours}h`);
        if (mins > 0 || parts.length === 0) parts.push(`${mins}m`);

        return parts.join(' ');
    }

    function showResults(original, current) {
        elements.resultsPanel.classList.remove('hidden');

        if (!current) {
            elements.comparisonCard.innerHTML = `<div style="color:var(--primary-color); font-weight:bold; padding:10px;">Route Broken! No path found.</div>`;
            return;
        }

        let timeDiff = current.totalDuration - original.totalDuration;
        let relDiff = current.totalReliability - original.totalReliability;

        let timeClass = timeDiff > 0 ? 'stat-diff-bad' : 'stat-diff-good';
        let relClass = relDiff < -0.01 ? 'stat-diff-bad' : 'stat-diff-good';

        let timeSign = timeDiff > 0 ? '+' : '';
        let relSign = relDiff > 0 ? '+' : '';

        elements.comparisonCard.innerHTML = `
            <div class="route-stat">
                <span class="stat-label">Expected Time</span>
                <span class="stat-value">${formatDuration(current.totalDuration)} <span class="${timeClass}">(${timeSign}${timeDiff})</span></span>
            </div>
            <div class="route-stat">
                <span class="stat-label">Reliability Score</span>
                <span class="stat-value">${(current.totalReliability * 100).toFixed(1)}% <span class="${relClass}">(${relSign}${(relDiff * 100).toFixed(1)}%)</span></span>
            </div>
            <div class="route-stat">
                <span class="stat-label">Hops</span>
                <span class="stat-value">${current.path.length}</span>
            </div>
            <div class="route-stat" style="margin-top:10px; border-top:1px solid #eee; padding-top:5px;">
                 <span class="stat-label">Total Cost</span>
                 <span class="stat-value">₹${current.totalCost || 'N/A'}</span>
            </div>
        `;
    }

    // --- DASHBOARD & SIMULATION ---

    setTimeout(() => {
        if (window.SimulationModule) {
            window.SimulationModule.setDashboardCallback(updateDashboard);
            window.SimulationModule.start();
        }
    }, 1000);

    const simBtn = document.getElementById('sim-toggle-btn');
    if (simBtn) {
        let simActive = true;
        simBtn.addEventListener('click', () => {
            simActive = !simActive;
            if (simActive) {
                window.SimulationModule.start();
                simBtn.textContent = 'Stop Simulation';
                simBtn.classList.remove('primary-btn');
                simBtn.classList.add('secondary-btn');
            } else {
                window.SimulationModule.stop();
                simBtn.textContent = 'Resume Simulation';
                simBtn.classList.remove('secondary-btn');
                simBtn.classList.add('primary-btn');
            }
        });
    }

    function updateDashboard(stats) {
        // stats: { networkHealth, totalCapacityUtil, recentNotifications }
        const healthEl = document.getElementById('dash-health');
        if (healthEl) healthEl.textContent = stats.networkHealth + '%';

        const capEl = document.getElementById('dash-capacity');
        if (capEl) {
            capEl.textContent = stats.totalCapacityUtil + '%';
            capEl.style.color = stats.totalCapacityUtil > 80 ? 'red' : 'var(--primary-color)';
        }

        const feed = document.getElementById('notification-feed');
        if (feed) {
            if (stats.recentNotifications.length === 0) {
                feed.innerHTML = '<div class="empty-feed">System Normal. AI monitoring active.</div>';
            } else {
                feed.innerHTML = '';
                stats.recentNotifications.forEach(n => {
                    const div = document.createElement('div');
                    div.className = `notif-item ${n.type === 'warning' ? 'warning' : ''}`;
                    div.innerHTML = `<strong>${n.type}</strong>: ${n.msg} <div style="font-size:0.75em; color:#666; margin-top:2px;">${n.time.toLocaleTimeString()}</div>`;
                    feed.appendChild(div);
                });
            }
        }
    }

    // --- PUSH NOTIFICATIONS ---

    function showNotification(alert) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const div = document.createElement('div');
        div.className = 'toast';
        div.innerHTML = `<strong>${alert.type}</strong>: ${alert.msg}`;
        container.appendChild(div);

        setTimeout(() => {
            div.style.opacity = '0';
            setTimeout(() => div.remove(), 300);
        }, 4000);
    }

    return {
        init,
        getDisruptionState,
        showNotification
    };
})();
