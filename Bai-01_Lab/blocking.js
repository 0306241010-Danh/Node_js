// blocking.js
const fs = require('node:fs')
console.log('Bắt đầu')
const data = fs.readFileSync('data.txt', 'utf8')
console.log(data)
console.log('Kết thúc')