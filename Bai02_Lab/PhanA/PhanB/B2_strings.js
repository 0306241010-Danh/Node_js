const ds = require('./data')
for (const { ma, ten, lop } of ds) {
const vietTat = ten.split(' ').map(t => t[0]).join('')
console.log(`${ma}-${lop}`.padEnd(12), ten.toUpperCase().padEnd(15), vietTat)
}