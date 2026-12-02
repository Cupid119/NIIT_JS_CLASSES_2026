/*
1. Primitive Data types can not be changed but can be manipulated. E.g; Strings, numbers, boolean, undefined, null
2. Non Primitive; Array, Objects

*/
// let textStr = "Hello World";
// let num = 3.142;
// let num2 = 2;
// let isFemale = true;
// let mt = null;
// let x;

// console.log(typeof(textStr));
// console.log(typeof(num));
// console.log(typeof(num2));
// console.log(typeof(isFemale));
// console.log(typeof(mt));
// console.log(typeof(x));


// Strings methods
// length, uppercase, lowercase, includes, trim
let newString = " this is a text string in JS "
let amount = newString.length
let caps = newString.toLocaleUpperCase()
let lowerCase = newString.toLocaleLowerCase()
let trimmed = newString.trim()
let checkStr = newString.includes("JS")

console.log(newString)
console.log(amount)
console.log(caps)
console.log(lowerCase)
console.log(trimmed)
console.log(checkStr)