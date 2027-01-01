const thang = Number(process.argv[2]);
const nam = Number(process.argv[3]);
if (thang < 1 || thang > 12 || !Number.isInteger(thang) || !Number.isInteger(nam)) {
    console.log("Thang hoac nam khong hop le");
} else {
    const soNgay = new Date(nam, thang, 0).getDate();
    const thuDauTien = new Date(nam, thang - 1, 1).getDay();
    console.log(`Lich thang ${thang}/${nam}`);
    console.log(" CN  T2  T3  T4  T5  T6  T7");
    let dong = "    ".repeat(thuDauTien);
    for (let ngay = 1; ngay <= soNgay; ngay++) {
        dong += String(ngay).padStart(3, " ") + " ";
        if ((thuDauTien + ngay) % 7 === 0) {
            console.log(dong);
            dong = "";
        }
    }
    if (dong !== "") {
        console.log(dong);
    }
}
