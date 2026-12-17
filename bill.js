// Restaurant Bill Generator
const billText = "122";
const bill = Number(billText);
const friends = 4;
const wallet = 50;

const remainder = bill % friends;
const share = (bill - remainder) / friends;
const isEven = friends % 2 === 0;
const isEnough = wallet >= share && bill > 0;
const numberTest = Number("test");

console.log(`თითიო იხდის ${share} ლარს, დარჩენილი თანხა არის ${remainder} ლარი.`);
console.log(`ლუწია მეგობრების რაოდენობა? ${isEven}`);
console.log(`სამარისია თანხა? ${isEnough}`);
console.log(numberTest);//numberTest-მა დაბეჭდა NaN რადგან მისი მნიშვნელობა არის ტექსტი და არა რიცხვი