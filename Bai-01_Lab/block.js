const start = Date.now()
setTimeout(() => console.log('Timer chạy sau', Date.now() - start, 'ms'), 100)
let s = 0
for (let i = 0; i < 2e9; i++) s += i
console.log('Tính xong')