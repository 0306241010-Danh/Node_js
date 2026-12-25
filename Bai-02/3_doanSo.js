
let soBiMat = Math.floor(Math.random() * 100) + 1;

let trai = 1;
let phai = 100;
let soLanDoan = 0;
let doan;

do {
    doan = Math.floor((trai + phai) / 2);

    soLanDoan++;

    console.log("Lan " + soLanDoan + ": Doan " + doan);

    if (doan < soBiMat) {
        console.log("So can tim lon hon");
        trai = doan + 1;
    } else if (doan > soBiMat) {
        console.log("So can tim nho hon");
        phai = doan - 1;
    } else {
        console.log("Doan dung!");
    }

} while (doan !== soBiMat);

console.log("So bi mat: " + soBiMat);
console.log("So lan doan: " + soLanDoan);
