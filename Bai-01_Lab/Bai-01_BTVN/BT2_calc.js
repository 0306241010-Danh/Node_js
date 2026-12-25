const a = Number(process.argv[2]);
const phepTinh = process.argv[3];
const b = Number(process.argv[4]);
if (process.argv.length !== 5 || !Number.isFinite(a) || !Number.isFinite(b)) {
    console.log("Du lieu khong hop le");
} else {
    let ketQua;
    switch (phepTinh) {
        case "+":
            ketQua = a + b;
            break;
        case "-":
            ketQua = a - b;
            break;
        case "x":
        case "*":
            ketQua = a * b;
            break;
        case "/":
            if (b === 0) {
                console.log("Khong the chia cho 0");
                process.exit(1);
            }
            ketQua = a / b;
            break;
        default:
            console.log("Toan tu khong hop le");
            process.exit(1);
    }
    console.log(ketQua);
}
