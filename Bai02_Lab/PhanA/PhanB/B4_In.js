const ds = require('./data')
ds.forEach(sv => console.log(sv.ten, sv.email?.toLowerCase() ?? 'chưa cập nhật'))
const banSao = structuredClone(ds[0])
banSao.diem.toan = 1
console.log(ds[0].diem.toan, banSao.diem.toan) // 8 1