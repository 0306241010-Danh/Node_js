
// Ham chuan hoa ho ten
function chuanHoaTen(s) {
    return s
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ")
        .split(" ")
        .map(tu => tu.charAt(0).toUpperCase() + tu.slice(1))
        .join(" ");
}

// Ham tach ho ten
function tachHoTen(s) {
    let tenDaChuanHoa = chuanHoaTen(s);

    let mangTen = tenDaChuanHoa.split(" ");

    return {
        ho: mangTen[0],
        tenDem: mangTen.slice(1, -1).join(" "),
        ten: mangTen[mangTen.length - 1]
    };
}

// Goi ham
let ten = " Nguyễn Văn AN ";

console.log(chuanHoaTen(ten));
console.log(tachHoTen(ten));
