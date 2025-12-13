// Main Application Controller

document.addEventListener('DOMContentLoaded', () => {
    console.log('Mail Route Simulator Initializing...');

    // 1. Init Data (Static) -> Auto-loaded

    // 2. Init Graph Engine
    if (window.GraphModule && window.DataModule) {
        // Graph initializes itself via IIFE
        console.log("Graph Module Loaded.");
    }

    // 3. Init Map
    if (window.MapModule) {
        window.MapModule.initConfirmed();
        // Render Hubs immediately
        window.MapModule.renderHubs(window.DataModule.HUBS);
    } else {
        console.error('MapModule not found');
    }

    // 4. Init UI
    if (window.UIModule) {
        window.UIModule.init();
    }
});
