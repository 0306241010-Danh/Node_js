const args = process.argv.slice(2);
if (args.length < 2) {
    console.log('Cách sử dụng: node greet.js "An" 2005');
    process.exit(1);
}
const name = args[0];
const birthYear = Number(args[1]);
const currentYear = new Date().getFullYear();
const age = currentYear - birthYear;
console.log(`Xin chào ${name}, bạn ${age} tuổi.`);