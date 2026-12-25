const values = [undefined, null, true, 42, 3.14, NaN, 10n, 'abc', Symbol('x'), {},
[], function () {}]
for (const v of values) {
    console.log(String(v).padEnd(12), typeof v)
}
console.log(Array.isArray([]))