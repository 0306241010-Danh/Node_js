// info.js
const name = process.argv[2] || 'Danh'
console.log(`Xin chào ${name}!`)
console.log('Phiên bản Node :', process.version)
console.log('Hệ điều hành :', process.platform, process.arch)
console.log('Thư mục hiện tại:', process.cwd())
console.log('Tất cả tham số :', process.argv)