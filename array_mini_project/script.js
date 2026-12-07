const products = [ 
  { name: "Rice",  price: 45000 }, 
  { name: "Beans", price: 12000 }, 
  { name: "Garri", price: 8000 }, 
  { name: "Yam",   price: 6500 } 
]; 
const search = document.querySelector("#search"); 
const list = document.querySelector("#list"); 
const total = document.querySelector("#total");

function render() {
  const term = search.value.toLowerCase();
  const shown = products.filter(p =>
    p.name.toLowerCase().includes(term));
  list.innerHTML = shown
    .map(p => `<li>${p.name}: ₦${p.price.toLocaleString()}</li>`)
    .join("");
  const sum = shown.reduce((acc, p) => acc + p.price, 0);
  total.textContent = `Total: ₦${sum.toLocaleString()}`; 
} 
search.addEventListener("input", render); 
render();  