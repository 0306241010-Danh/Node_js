
let soKwh = Number(process.argv[2]);

if (isNaN(soKwh) || soKwh < 0) {
    console.log("So kWh khong hop le");
} else {
    let bac = [50, 100, 200, 300, 400, Infinity];
    let gia = [1806, 1866, 2167, 2729, 3050, 3151];

    let tienDien = 0;
    let dienConLai = soKwh;
    let gioiHanTruoc = 0;

    for (let i = 0; i < bac.length; i++) {
        let soDienBac = Math.min(
            dienConLai,
            bac[i] - gioiHanTruoc
        );

        tienDien += soDienBac * gia[i];

        dienConLai -= soDienBac;

        gioiHanTruoc = bac[i];

        if (dienConLai <= 0) {
            break;
        }
    }

    let vat = tienDien * 0.08;
    let tongTien = tienDien + vat;

    console.log("Tien dien:", tienDien.toLocaleString("vi-VN"), "d");
    console.log("VAT:", vat.toLocaleString("vi-VN"), "d");
    console.log("Tong tien:", Math.round(tongTien).toLocaleString("vi-VN"), "d");
}
