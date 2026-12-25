const N = Number(process.argv[2]) || 50
const ketQua = []
for (let n = 2; n < N; n++) {
let laNguyenTo = true
for (let d = 2; d * d <= n; d++) {
if (n % d === 0) { laNguyenTo = false; break }
}
if (laNguyenTo) ketQua.push(n)
}
console.log(ketQua.join(' '))