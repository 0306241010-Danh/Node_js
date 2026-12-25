
// Lay 3 gia tri tu dong lenh
let a = Number(process.argv[2]);
let b = Number(process.argv[3]);
let c = Number(process.argv[4]);

// Kiem tra truong hop a = 0
if (a === 0) {
    if (b === 0) { 
        if (c === 0) {
            console.log("Phuong trinh vo so nghiem");
        } else {
            console.log("Phuong trinh vo nghiem");
        }
    } else {
        let x = -c / b;
        console.log("x = " + x);
    }
} else {
    // Tinh delta
    let delta = b * b - 4 * a * c;

    if (delta < 0) {
        console.log("Phuong trinh vo nghiem");
    } else if (delta === 0) {
        let x = -b / (2 * a);
        console.log("x = " + x);
    } else {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);

        console.log("x1 = " + x1 + ", x2 = " + x2);
    }
}
