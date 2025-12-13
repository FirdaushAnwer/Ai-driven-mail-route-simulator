const fs = require('fs');

// Mock window object to load data.js
const window = {};
const dataContent = fs.readFileSync('./js/data.js', 'utf8');
eval(dataContent);

const hubs = window.DataModule.HUBS;
const connections = window.DataModule.CONNECTIONS;

// Build Adjacency List
const adjacencyList = {};
hubs.forEach(hub => {
    adjacencyList[hub.id] = [];
});

connections.forEach(conn => {
    if (adjacencyList[conn.from] && adjacencyList[conn.to]) {
        adjacencyList[conn.from].push(conn.to);
        //Adjacent Connections For the routes which is going to triggered when we give the user input .
    }
});

// BFS to find reachable nodes from Delhi (assuming DEL is part of the main component)
const startNode = 'DEL';
const visited = new Set();
const queue = [startNode];
visited.add(startNode);

while (queue.length > 0) {
    const current = queue.shift();
    const neighbors = adjacencyList[current] || [];

    neighbors.forEach(neighbor => {
        if (!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push(neighbor);
        }
    });
}

// Identify Unreachable Nodes
const unreachable = hubs.filter(hub => !visited.has(hub.id));

if (unreachable.length > 0) {
    let output = '';
    output += `Found ${unreachable.length} unreachable hubs (disconnected from Main Component starting at ${startNode}):\n`;

    // Group by State/City for better readability
    const unreachableByState = {};
    unreachable.forEach(hub => {
        const key = `${hub.state} - ${hub.city}`;
        if (!unreachableByState[key]) unreachableByState[key] = [];
        unreachableByState[key].push(hub.id);
    });

    for (const [group, ids] of Object.entries(unreachableByState)) {
        output += `\n${group}:\n`;
        output += `  IDs: ${ids.join(', ')}\n`;
    }

    fs.writeFileSync('connectivity_report.txt', output);
    console.log("Report written to connectivity_report.txt");

    // Also check for "Islands" - small connected components isolated from main
    // We can do this by picking an unreachable node and running BFS from it to see its local cluster.
} else {
    console.log("All hubs are reachable from Delhi (Graph is fully connected from DEL).");
    fs.writeFileSync('connectivity_report.txt', "ALL CONNECTED");
}

// Check for Nodes with NO outgoing connections (Dead ends)
const deadEnds = hubs.filter(hub => (adjacencyList[hub.id] || []).length === 0);
if (deadEnds.length > 0) {
    let deadMsg = `\nFound ${deadEnds.length} Dead-End Hubs (No outgoing connections):\n`;
    deadEnds.forEach(hub => deadMsg += `- ${hub.id} (${hub.city}, ${hub.state})\n`);
    fs.appendFileSync('connectivity_report.txt', deadMsg);
}

// Check for Nodes with NO incoming connections (Source only - unlikely for Post)
const incomingCounts = {};
hubs.forEach(h => incomingCounts[h.id] = 0);
connections.forEach(c => {
    if (incomingCounts[c.to] !== undefined) incomingCounts[c.to]++;
});
const sources = hubs.filter(hub => incomingCounts[hub.id] === 0);
if (sources.length > 0) {
    let srcMsg = `\nFound ${sources.length} Source-Only Hubs (No incoming connections):\n`;
    sources.forEach(hub => srcMsg += `- ${hub.id} (${hub.city}, ${hub.state})\n`);
    fs.appendFileSync('connectivity_report.txt', srcMsg);
}
