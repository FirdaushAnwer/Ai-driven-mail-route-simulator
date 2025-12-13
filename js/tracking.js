/**
 * TrackingModule
 * Handles consignment booking, storage, and retrieval.
 */

window.TrackingModule = (function () {

    // Internal cache for faster access
    const consignments = new Map();

    /**
     * Generates a unique Tracking ID.
     * Format: IP-YYYY-RANDOM (e.g., IP-2025-1234)
     */
    function generateID() {
        const year = new Date().getFullYear();
        const random = Math.floor(1000 + Math.random() * 9000);
        return `IP-${year}-${random}`;
    }

    /**
     * Books a new consignment.
     * 1. Calculates the best route.
     * 2. Saves data to LocalStorage (to avoid page reloads).
     * 3. Triggers an email notification via the backend.
     */
    async function bookConsignment(details) {
        // For Generating  Consingnment ID
        const id = generateID();

        // Calculate Route using GraphModule LeafLet
        const route = window.GraphModule.findRoute(details.originId, details.destId, details.priority);

        if (!route) {
            console.error("❌ Booking Failed: No valid route found.");
            return null;
        }

        // Calculate Estimated Time of Arrival (ETA)
        const eta = new Date();
        eta.setMinutes(eta.getMinutes() + route.totalDuration);

        // Create initial history entry
        let desc = `Booked ${details.type} (${details.weight}kg)`;
        if (details.fragile) desc += " [Fragile]";

        // Build the Consignment Object
        const consignment = {
            id: id,
            ...details, // Spread all booking details (sender, receiver, etc.)
            status: 'Booked',
            bookedAt: new Date(),
            eta: eta,
            route: route,
            history: [
                {
                    status: 'Booked',
                    timestamp: new Date(),
                    location: details.originId,
                    description: desc
                }
            ]
        };

        // --- STEP 1: Save to Local Storage ---
        // We use localStorage instead of a file write to prevent the live-server from reloading the page immediately.
        try {
            const savedData = JSON.parse(localStorage.getItem('india-post-consignments') || '{}');
            savedData[id] = consignment;
            localStorage.setItem('india-post-consignments', JSON.stringify(savedData));
            console.log(`[STORAGE] ✅ Consignment ${id} saved locally.`);
        } catch (e) {
            console.error("⚠️ Storage Warning:", e);
        }

        // --- STEP 2: Send Email Notification ---
        // Calls the Node.js backend to send a real email.
        try {
            fetch('http://localhost:3000/api/notify-booking', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(consignment)
            })
                .then(res => res.json())
                .then(data => console.log("[EMAIL] 📨 Notification Request:", data.message))
                .catch(err => console.error("[EMAIL] ❌ Notification Failed:", err));
        } catch (e) {
            console.error("⚠️ Network Error:", e);
        }

        // Update internal cache
        consignments.set(id, consignment);
        return consignment;
    }

    /**
     * Retrieves consignment details by ID.
     * Checks memory first, then LocalStorage.
     */
    async function getConsignment(id) {
        // 1. Check Memory Cache
        if (consignments.has(id)) return consignments.get(id);

        // 2. Check LocalStorage
        const savedData = JSON.parse(localStorage.getItem('india-post-consignments') || '{}');
        if (savedData[id]) {
            const data = savedData[id];

            // Restore Date objects (JSON stores them as strings)
            if (data.bookedAt) data.bookedAt = new Date(data.bookedAt);
            if (data.eta) data.eta = new Date(data.eta);
            if (data.history) data.history.forEach(h => h.timestamp = new Date(h.timestamp));

            // Update cache
            consignments.set(id, data);
            return data;
        }

        return null; // Not found
    }

    /**
     * Calculates real-time status based on elapsed time.
     * Returns progress (0.0 - 1.0) and status info.
     */
    function getTrackingDetails(consignment) {
        if (!consignment || !consignment.bookedAt || !consignment.eta) return null;

        const start = new Date(consignment.bookedAt).getTime();
        const end = new Date(consignment.eta).getTime();
        const now = Date.now();
        const totalDuration = end - start;

        // Validation
        if (totalDuration <= 0) return { progress: 1, status: 'Completed', remainingSeconds: 0 };

        let progress = (now - start) / totalDuration;
        let remainingSeconds = Math.max(0, (end - now) / 1000);

        // Clamp progress
        if (progress < 0) progress = 0;
        if (progress > 1) progress = 1;

        let status = 'In Transit';
        if (progress === 0) status = 'Booked';
        if (progress >= 1) status = 'Delivered';

        return {
            progress,
            status,
            remainingSeconds,
            totalDurationSeconds: totalDuration / 1000
        };
    }

    // Public API
    return {
        bookConsignment,
        getConsignment,
        getTrackingDetails
    };
})();
