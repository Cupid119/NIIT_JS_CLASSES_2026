let myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

// Q1
console.log(myNumbers[0]);
console.log(myNumbers[8]);

// Q2
console.log(myNumbers.push(55));
console.log(myNumbers);

// Q3
console.log(myNumbers.shift());
console.log(myNumbers);

// Q4
console.log(myNumbers.unshift(5));
console.log(myNumbers);

// Q5
let list = myNumbers.forEach(num => {
    console.log(num * 3);
})

// Q6
let multipleOf2 = myNumbers.map(num => num * 2);
console.log(multipleOf2);

// Q7
let greaterThan25 = myNumbers.filter(num => num > 25);
console.log(greaterThan25);

// Q8
let findGreaterThan30 = myNumbers.find(num => num > 30);
console.log(findGreaterThan30);

// Q9
let findIndexGreaterThan30 = myNumbers.findIndex(num => num > 30);
console.log(findIndexGreaterThan30);

// Q10
let myNumbersLength = myNumbers.length
console.log(myNumbers);
console.log(myNumbersLength);