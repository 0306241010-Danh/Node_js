class TaiKhoan {
    #soDu;

    constructor(soDu = 0) {
        if (soDu < 0) throw new Error("So du khong hop le");
        this.#soDu = soDu;
    }

    napTien(soTien) {
        if (soTien <= 0) throw new Error("So tien nap phai lon hon 0");
        this.#soDu += soTien;
    }

    rutTien(soTien) {
        if (soTien <= 0) throw new Error("So tien rut phai lon hon 0");
        if (soTien > this.#soDu) throw new Error("Khong du tien trong tai khoan");
        this.#soDu -= soTien;
    }

    get soDu() {
        return this.#soDu;
    }

    static chuyenTien(tu, den, soTien) {
        if (soTien <= 0) throw new Error("So tien chuyen phai lon hon 0");
        if (tu.soDu < soTien) throw new Error("Tai khoan khong du tien");

        tu.rutTien(soTien);
        den.napTien(soTien);
    }
}

class TaiKhoanTietKiem extends TaiKhoan {
    constructor(soDu, laiSuat) {
        super(soDu);
        this.laiSuat = laiSuat;
    }

    tinhLai(soThang) {
        if (soThang < 0) throw new Error("So thang khong hop le");
        return this.soDu * this.laiSuat / 100 * soThang / 12;
    }
}

let tk1 = new TaiKhoan(1000000);
let tk2 = new TaiKhoan(500000);

tk1.napTien(200000);
tk1.rutTien(100000);

TaiKhoan.chuyenTien(tk1, tk2, 300000);

console.log("So du TK1:", tk1.soDu);
console.log("So du TK2:", tk2.soDu);

let tietKiem = new TaiKhoanTietKiem(10000000, 6);
console.log("Tien lai:", tietKiem.tinhLai(12));