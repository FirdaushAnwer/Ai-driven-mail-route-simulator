const fs = require('fs');

const content = fs.readFileSync('js/data.js', 'utf8');
const lines = content.split('\n');

const targets = ['UNI_SO', 'ITW_SO', 'HIN_SO', 'FAN_BAZ_SO'];
const found = {};

lines.forEach((line, index) => {
    targets.forEach(target => {
        if (line.includes(`id: '${target}'`)) {
            if (!found[target]) found[target] = [];
            found[target].push(index + 1);
        }
    });
});

let output = '';
for (const target in found) {
    output += `${target}: ${found[target].join(', ')}\n`;
}

fs.writeFileSync('duplicate_lines.txt', output);
console.log(output);
