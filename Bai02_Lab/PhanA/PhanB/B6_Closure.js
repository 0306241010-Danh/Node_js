function taoBoSinhMa (tienTo, batDau = 1) {
let so = batDau
return () => `${tienTo}${String(so++).padStart(2, '0')}`
}
const sinhMa = taoBoSinhMa('SV', 5)
console.log(sinhMa(), sinhMa()) // SV05 SV06