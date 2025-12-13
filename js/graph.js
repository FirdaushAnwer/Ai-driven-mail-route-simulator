// Graph Routing Engine with AI & Capacity Logic

window.GraphModule = (function () {
    // Haversine Distance Heuristic (returns km)
    function getDistance(nodeAId, nodeBId) {
        const hubA = window.DataModule.HUBS.find(h => h.id === nodeAId);
        const hubB = window.DataModule.HUBS.find(h => h.id === nodeBId);
        if (!hubA || !hubB) return 0;

        const R = 6371; // Radius of the earth in km
        const dLat = deg2rad(hubB.lat - hubA.lat);
        const dLon = deg2rad(hubB.lon - hubA.lon);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(deg2rad(hubA.lat)) * Math.cos(deg2rad(hubB.lat)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    function deg2rad(deg) {
        return deg * (Math.PI / 180);
    }

    class Graph {
        constructor() {
            this.adjacencyList = new Map();
        }

        addVertex(v) {
            if (!this.adjacencyList.has(v)) {
                this.adjacencyList.set(v, []);
            }
        }

        addEdge(edge) {
            this.adjacencyList.get(edge.from).push(edge);
        }

        // --- AI Routing Core (A*) ---
        // priorities: 'fastest', 'reliable', 'eco', 'cheapest', 'smart'
        findPath(start, end, priority = 'fastest') {
            const queue = new PriorityQueue();
            const gScore = new Map(); // Cost to reach node
            const fScore = new Map(); // Estimated total cost (g + h)
            const previous = new Map();
            const path = [];

            // Initialize
            window.DataModule.HUBS.forEach(hub => {
                gScore.set(hub.id, Infinity);
                fScore.set(hub.id, Infinity);
                previous.set(hub.id, null);
            });

            gScore.set(start, 0);

            // Heuristic only applies if we are minimizing DISTANCE or TIME mostly.
            // For cost/reliability, distance heuristic is less relevant but still a good guide for direction.
            // We'll map km distance to rough minutes (e.g. 60km/h avg speed) for 'fastest'
            let initialH = 0;
            if (priority === 'fastest') initialH = getDistance(start, end);
            fScore.set(start, initialH);

            queue.enqueue(start, initialH);

            while (!queue.isEmpty()) {
                const currentId = queue.dequeue();

                if (currentId === end) {
                    // Reconstruct path
                    let curr = end;
                    while (previous.get(curr)) {
                        const prevNode = previous.get(curr).node;
                        const edgeUsed = previous.get(curr).edge;
                        path.unshift(edgeUsed);
                        curr = prevNode;
                    }
                    return path;
                }

                if (!this.adjacencyList.has(currentId)) continue;

                const neighbors = this.adjacencyList.get(currentId);
                for (let edge of neighbors) {

                    // --- CAPACITY & DISRUPTION CHECK ---
                    const capacityRatio = edge.currentLoad / edge.maxCapacity;
                    if (capacityRatio >= 1.0) continue; // Hard block

                    const disruptionFactor = window.UIModule ? window.UIModule.getDisruptionState(edge.id) : 1.0;
                    if (disruptionFactor === Infinity) continue; // Link down

                    let capacityPenalty = 1.0;
                    if (capacityRatio > 0.9) capacityPenalty = 5.0;

                    // --- COST FUNCTION (g) ---
                    let edgeCost = 0;

                    // Transfer Penalty
                    let transferPenalty = 0;
                    const prevEdge = previous.get(currentId)?.edge;
                    if (prevEdge && prevEdge.mode !== edge.mode) {
                        transferPenalty = 60;
                    }

                    if (priority === 'fastest') {
                        // Base: Duration
                        edgeCost = edge.duration * disruptionFactor * capacityPenalty + transferPenalty;
                    } else if (priority === 'reliable') {
                        // Base: Reliability penalty
                        edgeCost = ((1 - edge.reliability) * 5000) + edge.duration + transferPenalty;
                    } else if (priority === 'cheapest') {
                        // Base: Money
                        edgeCost = edge.cost + (transferPenalty / 10);
                    } else if (priority === 'eco') {
                        // Base: CO2 Emissions (Approx units)
                        // Air: 50, Road: 10, Rail: 2, Water: 1 (per km unit roughly)
                        let emissionFactor = 10;
                        if (edge.mode === 'air') emissionFactor = 50;
                        if (edge.mode === 'road') emissionFactor = 10;
                        if (edge.mode === 'rail') emissionFactor = 2;
                        if (edge.mode === 'water') emissionFactor = 1;

                        // cost = distance * emissions
                        edgeCost = (edge.distance * emissionFactor) + transferPenalty;
                    } else if (priority === 'smart') {
                        // Smart Mix
                        const timeScore = edge.duration * disruptionFactor;
                        const costScore = edge.cost * 2;
                        const congestionScore = (capacityRatio > 0.8) ? (edge.duration * 5) : 0;
                        edgeCost = timeScore + costScore + congestionScore + transferPenalty;
                    }

                    const tentativeG = gScore.get(currentId) + edgeCost;

                    if (tentativeG < gScore.get(edge.to)) {
                        previous.set(edge.to, { node: currentId, edge: edge });
                        gScore.set(edge.to, tentativeG);

                        // f = g + h
                        let h = 0;
                        if (priority === 'fastest') {
                            // H: Distance to end / Max speed (approx 800km/h air) * 60min
                            // Just use distance as a loose heuristic for direction
                            h = getDistance(edge.to, end);
                        }
                        // For other modes, A* might devolve to Dijkstra if h=0, which is fine.

                        fScore.set(edge.to, tentativeG + h);

                        // In a proper PriorityQueue, we should update priority if exists, 
                        // but simple enqueue works for lazy Dijkstra/A*
                        queue.enqueue(edge.to, tentativeG + h);
                    }
                }
            }
            return null; // No path found
        }
    }

    // Min-Priority Queue (Unchanged)
    class PriorityQueue {
        constructor() { this.values = []; }
        enqueue(val, priority) {
            this.values.push({ val, priority });
            this.sort();
        }
        dequeue() { return this.values.shift().val; }
        sort() { this.values.sort((a, b) => a.priority - b.priority); }
        isEmpty() { return this.values.length === 0; }
    }

    // --- Singleton Instance ---
    let networkGraph = new Graph();

    function buildGraph() {
        networkGraph = new Graph();
        window.DataModule.HUBS.forEach(hub => networkGraph.addVertex(hub.id));
        window.DataModule.CONNECTIONS.forEach(conn => networkGraph.addEdge(conn));
    }

    // Initial build
    buildGraph();

    function findRoute(origin, dest, priority) {
        // Rebuild graph if needed? No, edges are ref'd.
        const pathEdges = networkGraph.findPath(origin, dest, priority);
        if (!pathEdges) return null;

        // Calculate stats
        let totalDuration = 0;
        let totalReliability = 1.0;
        let totalCost = 0;

        pathEdges.forEach(edge => {
            const disrup = window.UIModule ? window.UIModule.getDisruptionState(edge.id) : 1.0;
            totalDuration += (edge.duration * disrup);
            totalReliability *= edge.reliability;
            totalCost += edge.cost;
        });

        return {
            path: pathEdges,
            totalDuration: Math.round(totalDuration),
            totalReliability: parseFloat(totalReliability.toFixed(4)),
            totalCost: totalCost
        };
    }

    return {
        findRoute,
        rebuild: buildGraph
    };
})();
