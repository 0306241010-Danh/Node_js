const vanBan = `Hoc lap trinh JavaScript giup chung ta phat trien tu duy.
JavaScript la ngon ngu lap trinh pho bien va huu ich.
Hoc JavaScript moi ngay giup ban tien bo nhanh hon.`;
const danhSachTu = vanBan
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) || [];
const soTu = danhSachTu.length;
const soCau = vanBan
    .split(/[.!?]+/)
    .filter(cau => cau.trim() !== "").length;
const tuDaiNhat = danhSachTu.reduce((daiNhat, tu) =>
    tu.length > daiNhat.length ? tu : daiNhat, "");
const demTu = {};
for (const tu of danhSachTu) {
    demTu[tu] = (demTu[tu] || 0) + 1;
}
const top5 = Object.entries(demTu)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
const tuKhongTrung = [...new Set(danhSachTu)]
    .sort((a, b) => a.localeCompare(b, "vi"));
console.log("So tu:", soTu);
console.log("So cau:", soCau);
console.log("Tu dai nhat:", tuDaiNhat);
console.log("5 tu xuat hien nhieu nhat:");
top5.forEach(([tu, soLan]) => {
    console.log(tu + ": " + soLan);
});
console.log("Danh sach tu khong trung:");
console.log(tuKhongTrung.join(", "));