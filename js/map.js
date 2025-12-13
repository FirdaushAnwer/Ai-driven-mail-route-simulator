// Map Visualization Module

window.MapModule = (function () {
    let map;
    let hubMarkers = {};
    let routeLayerGroup;

    const ICONS = {
        NSH: L.divIcon({
            className: 'custom-div-icon',
            html: "<div style='background-color: #D32F2F; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.4);'></div>",
            iconSize: [12, 12],
            iconAnchor: [6, 6]
        }),
        INT: L.divIcon({
            className: 'custom-div-icon',
            html: "<div style='background-color: #673AB7; width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.4);'></div>",
            iconSize: [14, 14],
            iconAnchor: [7, 7]
        })
    };

    const COLORS = {
        air: '#D32F2F', // Red
        rail: '#1976D2', // Blue
        road: '#388E3C',  // Green
        water: '#00BCD4' // Cyan
    };

    function initConfirmed() {
        // Centered on India but zoomed out for International
        map = L.map('map').setView([20, 78], 3);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        routeLayerGroup = L.layerGroup().addTo(map);
    }

    function renderHubs(hubs) {
        hubs.forEach(hub => {
            let icon = hub.type === 'INT' ? ICONS.INT : ICONS.NSH;
            let marker = L.marker([hub.lat, hub.lon], { icon: icon }).addTo(map);
            marker.bindTooltip(`<b>${hub.name}</b><br>${hub.type}`, {
                className: 'custom-tooltip',
                direction: 'top'
            });
            hubMarkers[hub.id] = marker;
        });
    }

    function clearRoute() {
        if (routeLayerGroup) {
            routeLayerGroup.clearLayers();
        }
    }

    function drawRoute(routeData, isAlternative = false) {
        if (!routeData || !routeData.path) return;

        const pathEdges = routeData.path;
        let latlngs = [];

        pathEdges.forEach(edge => {
            const fromHub = window.DataModule.HUBS.find(h => h.id === edge.from);
            const toHub = window.DataModule.HUBS.find(h => h.id === edge.to);

            if (fromHub && toHub) {
                let color = COLORS[edge.mode] || '#333';
                let dashArray = isAlternative ? '10, 10' : null;
                let opacity = isAlternative ? 0.6 : 1.0;
                let weight = isAlternative ? 4 : 5;

                let polyline = L.polyline([
                    [fromHub.lat, fromHub.lon],
                    [toHub.lat, toHub.lon]
                ], {
                    color: color,
                    weight: weight,
                    opacity: opacity,
                    dashArray: dashArray,
                    lineCap: 'round'
                }).addTo(routeLayerGroup);

                polyline.bindTooltip(`Mode: ${edge.mode.toUpperCase()}<br>Dur: ${edge.duration}m`, {
                    sticky: true
                });

                // Fit bounds
                latlngs.push([fromHub.lat, fromHub.lon]);
                latlngs.push([toHub.lat, toHub.lon]);
            }
        });

        if (latlngs.length > 0 && !isAlternative) {
            map.fitBounds(latlngs, { padding: [50, 50] });
        }
    }

    // --- REAL-TIME POSITIONING ---
    let realTimeMarker = null;

    function showProgress(routeData, progress) {
        if (!routeData || !routeData.path) return;

        // Collect all points
        let points = [];
        routeData.path.forEach(edge => {
            const fromHub = window.DataModule.HUBS.find(h => h.id === edge.from);
            // We don't add 'to' here to avoid duplicates, except for the last one
            if (fromHub) {
                points.push(L.latLng(fromHub.lat, fromHub.lon));
            }
        });
        // Add final point
        if (routeData.path.length > 0) {
            const lastEdge = routeData.path[routeData.path.length - 1];
            const lastHub = window.DataModule.HUBS.find(h => h.id === lastEdge.to);
            if (lastHub) points.push(L.latLng(lastHub.lat, lastHub.lon));
        }

        if (points.length < 2) return;

        // Calculate total distance
        let totalDist = 0;
        let segmentDists = [];
        for (let i = 0; i < points.length - 1; i++) {
            let d = points[i].distanceTo(points[i + 1]);
            totalDist += d;
            segmentDists.push(d);
        }

        const targetDist = totalDist * progress;

        // Find which segment contains the target distance
        let distSoFar = 0;
        let segmentIndex = 0;
        for (let i = 0; i < segmentDists.length; i++) {
            if (targetDist <= distSoFar + segmentDists[i]) {
                segmentIndex = i;
                break;
            }
            distSoFar += segmentDists[i];
        }

        // Handle Case: Progress = 1.0 (end of route)
        if (progress >= 0.999) {
            segmentIndex = points.length - 2;
            distSoFar = totalDist - segmentDists[segmentIndex];
        }

        // Interpolate
        const segLen = segmentDists[segmentIndex];
        const segProgress = segLen > 0 ? (targetDist - distSoFar) / segLen : 0; // Avoid divide by zero

        const p1 = points[segmentIndex];
        const p2 = points[segmentIndex + 1];

        const lat = p1.lat + (p2.lat - p1.lat) * segProgress;
        const lng = p1.lng + (p2.lng - p1.lng) * segProgress;
        const newPos = [lat, lng];

        // Update Marker
        if (!realTimeMarker) {
            realTimeMarker = L.marker(newPos, {
                zIndexOffset: 2000,
                icon: L.divIcon({
                    className: 'live-marker',
                    html: `<div style="background-color:#E91E63; width:16px; height:16px; border:3px solid white; border-radius:50%; box-shadow:0 0 10px rgba(0,0,0,0.5); position:relative;">
                            <div style="position:absolute; top:-35px; left:-50%; width:80px; text-align:center; background:white; padding:2px 5px; border-radius:4px; font-weight:bold; font-size:10px; box-shadow:0 2px 4px rgba(0,0,0,0.2);">LIVE</div>
                           </div>`,
                    iconSize: [16, 16],
                    iconAnchor: [8, 8]
                })
            }).addTo(map);
        } else {
            realTimeMarker.setLatLng(newPos);
        }

        // Optional: Pan map to keep package in view if tracking
        // map.panTo(newPos);
    }

    return {
        initConfirmed,
        renderHubs,
        clearRoute,
        drawRoute,
        showProgress
    };
})();
