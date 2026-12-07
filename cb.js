// function doHomework(subject, whendone) {
//     console.log(`Doing ${subject} homework....`);
//     whendone();                 //call it back
// }

// function celebrate() {
//     console.log("Done! Time to play.");
// }

// doHomework("maths", celebrate);         //no () on celebrate

// //Or write the callback right there:
// doHomework("English", () => console.log("Yay!"));

// function calculate(a, b, operation) {
//     return operation(a, b);
// }

// calculate(5, 3, (x, y) => x + y);  //8
// calculate(5, 3, (x, y) => x * y);  //15
// calculate(5, 3, (x, y) => x - y);  //2

// console.log(calculate(5, 3, (x, y) => x + y))
// console.log(calculate(5, 3, (x, y) => x * y))
// console.log(calculate(5, 3, (x, y) => x - y))

// function appendName(name, append){
//     return append(name)
// }

// console.log(appendName("Esther", () => "NIIT IKD " + "Esther"))
// console.log(appendName("Titi", () => "NIIT IKJ " + "Titi"))
// console.log(appendName("Ceire", () => "NIIT AJAH " + "Ceire"))



// function calculate(a, b, c, operation) {
//     return operation(a, b, c);
// }

// calculate(5, 3, 2, (x, y, z) => x + y - z);
// calculate(5, 3, 2, (x, y, z) => x / y * z);
// calculate(5, 3, 2, (x, y, z) => x * y % z);

// console.log(calculate(5, 3, 2, (x, y, z) => x + y - z))
// console.log(calculate(5, 3, 2, (x, y, z) => x / y * z))
// console.log(calculate(5, 3, 2, (x, y, z) => x * y % z))


//Higher order array methods
const products = [
    {name: "Rice", price: 45000, inStock: true},
    {name: "Beans", price: 12000, inStock: false},
    {name: "Garri", price: 3000, inStock: true},
    {name: "Yam", price: 6500, inStock: true},
]

products.forEach(p => {
    console.log(p.name)
})

products.forEach((p, i) => {
    console.log(`${i + 1}. ${p.name}`)
})

products.forEach(p => {
    console.log(p.name)
})

products.forEach(p => {
    console.log(p.inStock === true)
})



// let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// arrOfNums.forEach(num =>{
//     console.log(`2 times ${num} = ${num * 2}`)
// })


// // Map Methods
// const getAllNamesOfProducts = products.map(p => p.name)
// const getAllPricesOfProducts = products.map(p => {
//     return p.price
// })
// console.log(getAllNamesOfProducts)
// console.log(getAllPricesOfProducts)

// const multiply = arrOfNums.map(num => num * 2)
// console.log(multiply)


// const names = ["Esther", "Blessing", "Steph", "Ceire"]
// const appendName = names.map(names => `NIIT_IKD_${names}`)
// console.log(appendName)

// const Places = [
//     {City: "Lagos", Population: 230000},
//     {City: "Abuja", Population: 100000},
//     {City: "Abk", Population: 50000},
//     {City: "Ibadan", Population: 12000}
// ]

// const cities = Places.map(places => places.City)
// console.log(cities)
// const getPopulation = Places.map(places => places.Population)
// console.log(getPopulation)
// const appendCity = Places.map(places => `Nigeria_${places.City}`)
// console.log(appendCity)


// // filter methods
// const inStockProducts = products.filter(p => p.inStock === true)
// console.log(inStockProducts)

// const populatedCities = Places.filter((el)=>{
//     return el.Population >= 100000
// })
// console.log(populatedCities)

// const cheap = products.filter(p=> p.price < 10000);
// const available = products.filter(p=> p.inStock);
// const results = products.filter(p=> p.name.toLowerCase().includes(p.name.toLowerCase()))

// console.log(cheap)
// console.log(available)
// console.log(results)

// // Find and findIndex: locating products in the array
// // find() returns the first product that matches the condition (or undefined).
// const foundProduct = products.find(p => p.name === "Garri")
// console.log("Product found:", foundProduct)

// // findIndex() returns the index of the first matching product (or -1 if not found).
// const productIndex = products.findIndex(p => p.name === "Garri")
// console.log("Index of Garri:", productIndex)

// console.log("Hi Git")

// Some method
const someProducts = products.some(p => !p.inStock)
console.log(someProducts)

// every method
const everyProducts = products.every(p => p.price > 0)
console.log(everyProducts)

// reduce method
const total =  products.reduce (
    (sum, p) => sum + p.price,
    0
);
console.log(total)

// sort method
[10, 9, 1].sort()
[10, 9, 1].sort((a, b) => a - b)
[10, 9, 1].sort((a, b) => b - a)
const byPrice = [...products].sort((a, b) => a.price - b.price);
["Yam", "Beans", "Rice"].sort()


// chaining methods together
const inStockNames = products
    .filter(p => p.inStock)
    .map(p => p.name)
    .join(", ");

const inStockTotal = products
    .filter((p) => p.inStock)
    .reduce((sum, p) => sum + p.price, 0);

console.log("inStockNames" + inStockNames);
console.log("inStockTotal" + inStockTotal);

