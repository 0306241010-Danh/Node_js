// hot.js
function cong (a, b) { return a + b }
let s = 0
for (let i = 0; i < 1e6; i++) s = cong(s, i)
    console.log(s)
