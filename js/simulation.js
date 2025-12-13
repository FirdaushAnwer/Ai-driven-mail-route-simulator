// AI Simulation Module
// it Handles real-time events, dynamic capacity updates, and disruption simulation

window.SimulationModule = (function () {
    let isRunning = false;
    let tickInterval = null;
    const TICK_RATE = 2000; // 2 seconds per 'tick'

    // Notifications store
    let notifications = [];

    // Dashboard references (will be set by UI)
    let updateDashboardCallback = null;

    function start() {
        if (isRunning) return;
        isRunning = true;
        console.log("AI Simulation Engine Started.");
        tickInterval = setInterval(tick, TICK_RATE);
    }

    function stop() {
        isRunning = false;
        clearInterval(tickInterval);
        console.log("AI Simulation Engine Stopped.");
    }

    function setDashboardCallback(cb) {
        updateDashboardCallback = cb;
    }

    function tick() {
        // 1. Simulate Dynamic Network Conditions
        simulateNetworkFluctuations();

        // 2. Simulate Capacity Usage
        simulateCapacityChanges();

        // 3. Check for Disrupted Consignments and Reroute
        checkConsignments();

        // 4. Update Dashboard
        if (updateDashboardCallback) updateDashboardCallback(getStats());
    }

    function simulateNetworkFluctuations() {
        
        if (Math.random() > 0.95) { // 5% chance per tick
            triggerRandomEvent();
        }
    }

    function triggerRandomEvent() {
        const edges = window.DataModule.getConnections();
        const edge = edges[Math.floor(Math.random() * edges.length)];

        // Don't disrupt if already broken
        if (window.UIModule.getDisruptionState(edge.id) === Infinity) return;

        // Create alert
        const types = ['Weather Delay', 'Congestion', 'Technical Glitch', 'Security Check'];
        const type = types[Math.floor(Math.random() * types.length)];

        addNotification('warning', `${type} detected on route ${edge.from}-${edge.to}. Delays expected.`);

        
    }

    function simulateCapacityChanges() {
        // Randomly fill/empty capacity on edges to show dynamic graphs
        const edges = window.DataModule.getConnections();
        edges.forEach(edge => {
            // Fluctuate load by +/- 10kg
            const change = (Math.random() - 0.5) * 50;
            edge.currentLoad = Math.max(0, Math.min(edge.maxCapacity, edge.currentLoad + change));
        });
    }

    function checkConsignments() {
    
    }

    function addNotification(type, msg) {
        const alert = { id: Date.now(), type, msg, time: new Date() };
        notifications.unshift(alert);
        if (notifications.length > 20) notifications.pop();

        // Trigger UI ?
        if (window.UIModule && window.UIModule.showNotification) {
            window.UIModule.showNotification(alert);
        }
    }

    function getStats() {
        // Aggregate metrics for Dashboard
        const edges = window.DataModule.getConnections();
        let totalLoad = 0;
        let maxLoad = 0;
        let avgReliability = 0;

        edges.forEach(e => {
            totalLoad += e.currentLoad;
            maxLoad += e.maxCapacity;
            avgReliability += e.reliability;
        });

        return {
            networkHealth: Math.floor((avgReliability / edges.length) * 100),
            totalCapacityUtil: Math.floor((totalLoad / maxLoad) * 100),
            activeAlerts: notifications.length,
            recentNotifications: notifications.slice(0, 5)
        };
    }

    return {
        start,
        stop,
        setDashboardCallback,
        addNotification // Allow other modules to push alerts
    };
})();
