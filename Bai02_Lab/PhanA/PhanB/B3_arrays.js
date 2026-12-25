const ds = require('./B1_data')
const tb = d => (d.toan + d.ly + d.tin) / 3
const coTB = ds.map(sv => ({ ...sv, tb: Number(tb(sv.diem).toFixed(2)) }))
console.table(coTB.map(({ ma, ten, tb }) => ({ ma, ten, tb })))
const dat = coTB.filter(sv => sv.tb >= 5).map(sv => sv.ten)
console.log('Đạt:', dat)
const caoNhat = coTB.reduce((max, sv) => (sv.tb > max.tb ? sv : max))
console.log('Cao nhất:', caoNhat.ten, caoNhat.tb)
const theoLop = ds.reduce((acc, sv) => {
acc[sv.lop] = (acc[sv.lop] ?? 0) + 1
return acc
}, {})
console.log(theoLop) // { CNTT1: 2, CNTT2: 2 }