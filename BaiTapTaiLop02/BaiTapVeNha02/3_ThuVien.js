
class Sach {
    constructor(ma, tenSach, tacGia, namXB, conHang = true) {
        this.ma = ma;
        this.tenSach = tenSach;
        this.tacGia = tacGia;
        this.namXB = namXB;
        this.conHang = conHang;
    }
}

class ThuVien {
    constructor() {
        this.sach = [];
    }

    them(sach) {
        if (this.sach.some(s => s.ma === sach.ma)) {
            console.log("Ma sach da ton tai!");
            return;
        }

        this.sach.push(sach);
        console.log("Them sach thanh cong!");
    }

    timTheoTacGia(tg) {
        return this.sach.filter(s =>
            s.tacGia.toLowerCase() === tg.toLowerCase()
        );
    }

    muon(ma) {
        const sach = this.sach.find(s => s.ma === ma);

        if (!sach) {
            console.log("Khong tim thay sach!");
        } else if (!sach.conHang) {
            console.log("Sach da duoc muon!");
        } else {
            sach.conHang = false;
            console.log("Muon sach thanh cong!");
        }
    }

    tra(ma) {
        const sach = this.sach.find(s => s.ma === ma);

        if (!sach) {
            console.log("Khong tim thay sach!");
        } else if (sach.conHang) {
            console.log("Sach dang co san trong thu vien!");
        } else {
            sach.conHang = true;
            console.log("Tra sach thanh cong!");
        }
    }

    thongKeTheoNam() {
        const ketQua = {};

        for (const sach of this.sach) {
            ketQua[sach.namXB] = (ketQua[sach.namXB] || 0) + 1;
        }

        return ketQua;
    }
}

// CHUONG TRINH DEMO

const tv = new ThuVien();

// Them sach
tv.them(new Sach("S01", "Lap trinh JavaScript", "Nguyen Van A", 2022));
tv.them(new Sach("S02", "Hoc Node.js", "Nguyen Van B", 2023));
tv.them(new Sach("S03", "Lap trinh Python", "Nguyen Van A", 2022));
tv.them(new Sach("S04", "Co so du lieu", "Nguyen Van C", 2024));

// Them sach trung ma
tv.them(new Sach("S01", "Sach trung ma", "Nguyen Van D", 2025));

console.log("\nDANH SACH SACH:");
console.log(tv.sach);

// Tim theo tac gia
console.log("\nSACH CUA NGUYEN VAN A:");
console.log(tv.timTheoTacGia("Nguyen Van A"));

// Muon sach
console.log("\nMUON SACH S01:");
tv.muon("S01");

// Muon lai sach
tv.muon("S01");

// Tra sach
console.log("\nTRA SACH S01:");
tv.tra("S01");

// Thong ke theo nam
console.log("\nTHONG KE THEO NAM:");
console.log(tv.thongKeTheoNam());

// Danh sach sau khi muon va tra
console.log("\nDANH SACH CUOI CUNG:");
console.log(tv.sach);
