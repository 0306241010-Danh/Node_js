// non-blocking.js
const fs = require('node:fs')
console.log('Bắt đầu')
fs.readFile('data.txt', 'utf8', (err, data) => {
if (err) return console.error(err)
console.log(data)
})
console.log('Kết thúc')