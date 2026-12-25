const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'data.txt');
console.time('readFileSync');
const data1 = fs.readFileSync(filePath, 'utf8');
console.timeEnd('readFileSync');
console.log('Noi dung doc dong bo:');
console.log(data1);
console.time('readFile');
fs.readFile(filePath, 'utf8', (err, data2) => {
    console.timeEnd('readFile');
    if (err) {
        console.log('Loi doc file:', err);
        return;
    }
    console.log('Noi dung doc bat dong bo:');
    console.log(data2);
});
