const input1 = document.querySelector("#nameInput");
const input2 = document.querySelector("#emailInput");
const input3 = document.querySelector("#phoneInput");
const input4 = document.querySelector("#passInput");
const hiBtn = document.querySelector("#hiBtn");
const output1 = document.querySelector("#nameOutput");
const output2 = document.querySelector("#emailOutput");
const output3 = document.querySelector("#phoneOutput");
const output4 = document.querySelector("#passOutput");

document.querySelector("#hiBtn").addEventListener("click", () => {
    output1.textContent = `Your Name;  ${input1.value}!`;
    output2.textContent = `Your Email is ;  ${input2.value}!`;
    output3.textContent = `Your Phone Number is;  ${input3.value}!`;
    output4.textContent = `Your Password is;  ${input4.value}!`;
});