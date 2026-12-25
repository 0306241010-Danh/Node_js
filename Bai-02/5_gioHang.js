let sanPham = [
    { ten: "Tra sua", gia: 25000, soLuong: 2, loai: "do-uong" },
    { ten: "Ca phe", gia: 20000, soLuong: 3, loai: "do-uong" },
    { ten: "Banh mi", gia: 15000, soLuong: 2, loai: "do-an" },
    { ten: "Banh ngot", gia: 30000, soLuong: 1, loai: "do-an" },
    { ten: "Nuoc suoi", gia: 10000, soLuong: 4, loai: "do-uong" }
];

let tongTien = sanPham.reduce((tong, sp) => {
    return tong + sp.gia * sp.soLuong;
}, 0);

console.log("Tong tien gio hang:", tongTien);

let doUong = sanPham.filter(sp => sp.loai === "do-uong");
console.log("San pham do uong:");
console.log(doUong);

let tongTheoLoai = sanPham.reduce((nhom, sp) => {
    if (!nhom[sp.loai]) nhom[sp.loai] = 0;
    nhom[sp.loai] += sp.gia * sp.soLuong;
    return nhom;
}, {});

console.log("Tong tien theo loai:");
console.log(tongTheoLoai);

let datNhat = sanPham.reduce((max, sp) => {
    return sp.gia > max.gia ? sp : max;
});

console.log("San pham dat nhat:");
console.log(datNhat);