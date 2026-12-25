class Nguoi {
constructor (ten) { this.ten = ten }
toString () { return this.ten }
}
class SinhVien extends Nguoi {
#diem
constructor ({ ma, ten, diem }) {
super(ten)
this.ma = ma
this.#diem = diem
}
get diemTB () {
const { toan, ly, tin } = this.#diem
return (toan + ly + tin) / 3
}
static soSanh (a, b) { return b.diemTB - a.diemTB }
toString () { return `${this.ma} - ${super.toString()} (${this.diemTB.toFixed(1)})`
}
}
const ds = require('./data').map(o => new SinhVien(o))
ds.sort(SinhVien.soSanh).forEach(sv => console.log(String(sv)))