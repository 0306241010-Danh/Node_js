function xepLoai (diem) {
if (diem >= 9) return 'Xuất sắc'
if (diem >= 8) return 'Giỏi'
if (diem >= 6.5) return 'Khá'
if (diem >= 5) return 'Trung bình'
return 'Yếu'
}
const diem = Number(process.argv[2])
if (Number.isNaN(diem) || diem < 0 || diem > 10) {
console.error('Điểm phải là số từ 0 đến 10')
process.exit(1)
}
console.log(`Điểm ${diem}: ${xepLoai(diem)}`)