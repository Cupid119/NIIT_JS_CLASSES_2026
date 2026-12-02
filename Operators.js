/*
Operators;
1. Arithmathic Operators: +, -, /, %, *   (return type is numbers)
2. Comparision Operator: >, <, >=, <=, ==(compares two different things), ===(compares both the value and datatypes), !==   (return types are boolean)
3. Logical Operators: &&(and, both must be the same, i.e; true), ||(or, one must be true), !(the opposite, i.e; !true = false, !false = true)   (Returns boolean)
4. Assignment Operators: +=, -=, *=, %=, /=, =     (returns either numbers or boolean depending on the situation)
*/

let x =20
let y = 20
//Comparision Operators
console.log(x < y)
console.log(x <= y)
console.log(x > y)
console.log(x >= y)
console.log(x == y)
console.log(x === y)
console.log(x !== y)

//Logical Operators
let age = true
let hasID = false
let ticket = false
console.log(age && hasID)
console.log(age || hasID)
console.log(!age)
console.log(!hasID)
console.log(!ticket)