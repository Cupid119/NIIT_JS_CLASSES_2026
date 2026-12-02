// Age return
let age = 19
console.log(`I am ${age} years old`)

// Even or not
function isEven(x){
    if(x % 2 === 0){
        console.log("True");
    } else {
        console.log("False");
    }
}

isEven(7)
isEven(64)

// change background colour
const colorBtn = document.querySelector("#colorBtn");
const colors = ["lightblue", "lightgreen", "lightyellow", "pink", "white"];
let i = 0;

colorBtn.addEventListener("click", () => {
  i = (i + 1) % colors.length;
  document.body.style.backgroundColor = colors[i];
});

// greet the user by name
const input  = document.querySelector("#nameInput");
const output = document.querySelector("#output");

document.querySelector("#hiBtn").addEventListener("click", () => {
  output.textContent = `Hello, ${input.value}!`;
});

//  dark mode 
document.querySelector("#darkBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});