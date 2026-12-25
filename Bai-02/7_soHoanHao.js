/**
 * Kiem tra so hoan hao
 * @param {number} n - So can kiem tra
 * @returns {boolean} True neu la so hoan hao
 */
function laSoHoanHao(n) {
    let tong = 0;

    for (let i = 1; i < n; i++) {
        if (n % i === 0) {
            tong += i;
        }
    }

    return tong === n;
}

/**
 * In cac so hoan hao nho hon 10000
 */
function inSoHoanHao() {
    console.log("Cac so hoan hao:");

    for (let i = 1; i < 10000; i++) {
        if (laSoHoanHao(i)) {
            console.log(i);
        }
    }
}

/**
 * Kiem tra so Armstrong co 3 chu so
 * @param {number} n - So can kiem tra
 * @returns {boolean} True neu la so Armstrong
 */
function laSoArmstrong(n) {
    let tram = Math.floor(n / 100);
    let chuc = Math.floor(n / 10) % 10;
    let donVi = n % 10;

    let tong = tram ** 3 + chuc ** 3 + donVi ** 3;

    return tong === n;
}

/**
 * In cac so Armstrong co 3 chu so
 */
function inSoArmstrong() {
    console.log("Cac so Armstrong:");

    for (let i = 100; i <= 999; i++) {
        if (laSoArmstrong(i)) {
            console.log(i);
        }
    }
}

inSoHoanHao();
inSoArmstrong();