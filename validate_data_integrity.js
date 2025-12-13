
const fs = require('fs');
const path = require('path');

// Mock window object to load data.js
const window = {};

// Read data.js content
const dataJsPath = path.join(__dirname, 'js', 'data.js');
const dataJsContent = fs.readFileSync(dataJsPath, 'utf8');

// internalize DataModule definition
eval(dataJsContent);

const hubs = window.DataModule.HUBS;
const connections = window.DataModule.CONNECTIONS;

console.log(`Loaded ${hubs.length} Hubs and ${connections.length} Connections.`);

const hubIds = new Set(hubs.map(h => h.id));
const errors = [];

// 1. Check for Duplicate Hub IDs
const seenIds = new Set();
hubs.forEach(h => {
    if (seenIds.has(h.id)) {
        errors.push(`DUPLICATE HUB ID: ${h.id}`);
    }
    seenIds.add(h.id);
});

// 2. Check for Connections with Missing Hubs
connections.forEach((conn, index) => {
    if (!hubIds.has(conn.from)) {
        errors.push(`Connection [${index}] has INVALID 'from' ID: ${conn.from}`);
    }
    if (!hubIds.has(conn.to)) {
        errors.push(`Connection [${index}] has INVALID 'to' ID: ${conn.to}`);
    }
});

if (errors.length > 0) {
    const errorMsg = "DATA INTEGRITY ERRORS FOUND:\n" + errors.map(e => `- ${e}`).join('\n');
    console.error(errorMsg);
    fs.writeFileSync('validation_errors.txt', errorMsg);
    process.exit(1);
} else {
    console.log("Data Integrity Check PASSED. All IDs valid.");
    fs.writeFileSync('validation_errors.txt', "PASS");
}
