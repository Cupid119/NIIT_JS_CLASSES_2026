// Q1 Even or Odd Number
function checkNumber(x){
    if(x % 2 === 0){
        console.log("The number " + x + " is an Even Number");
    } else {
        console.log("The number " + x + " is an Odd Number");
    }
}

checkNumber(2)
checkNumber(5)
checkNumber(9)

// Q2 Positive, Negative or Zero
function checkValue(x){
    if(x < 0){
        console.log("The value " + x + " is Negative")
    } else if(x === 0){
        console.log("The value " + x + " is Zero")
    } else {
        console.log("The value " + x + " is Positive")
    }
}

checkValue(0)
checkValue(-8)
checkValue(9)

// Q3 Age Eligibility Checker 
function checkEligibility(x){
    if(x >= 18){
        console.log("You are eligible to vote")
    } else {
        console.log("You are not eligible to vote")
    }

}

checkEligibility(17)
checkEligibility(33)
checkEligibility(87)

// Q4 Simple Calculator
function calculate(x, y, operator){
    if(operator === "+"){
        console.log(x+y);
    } else if(operator === "-"){
        console.log(x-y);
    } else if(operator === "*"){
        console.log(x*y);
    } else if(operator === "/"){
        if(y === 0){
            console.log("You can't divide by Zero Dum ahh");
        } else {
            console.log(x/y);
        }
    } else {
        console.log("Invalid Operator");
    }
}

calculate(10, 5, "+")
calculate(10, 5, "-")
calculate(10, 5, "*")
calculate(10, 5, "/")
calculate(10, 0, "/")


// Q5 Discount Calculator
function calculateDiscount(x) {
    if(x > 50000){
        console.log("With 10% Discount, your price is ₦"+(x-(x*0.1)));
    } else if(x <= 50000 && x >= 20000){
        console.log("With 5% Discount, your price is ₦"+(x-(x*0.05)))
    } else{
        console.log("No Discount, your price is ₦"+x)
    } 
}

calculateDiscount(15000)
calculateDiscount(700000)
calculateDiscount(35000)

// Q6 Employee Bonus Calculator 
function calculateBonus(x, y) {
    if( x > 100000 && y >= 5){
        console.log("You are eligible to 20% Bonus, Your salary with the Bonus is ₦" + x +" + ₦" + x*0.2)
    } else if( x > 100000 || y >= 5){
        console.log("You are eligible to 10% Bonus, Your salary with the Bonus is ₦" + x +" + ₦" + x*0.1)
    } else{
        console.log("No Bonus, Your salary is ₦" + x)
    }
}

calculateBonus(400000, 7)
calculateBonus(200000, 2)
calculateBonus(90000, 2)

// Q7 ATM Withdrawal System
function withdrawMoney(balance, amount){
    if(amount > balance) {
        console.log("Insufficient funds");
    } else if(amount <= 0){
        console.log("Invalid withdrawal amount");
    } else if (amount > 100000){
        console.log("Withdrawal limit exceeded");
    } else {
        console.log("Withdrawal successful, your balance is ₦" +(balance - amount));
    }
}

withdrawMoney(400000, 200000)
withdrawMoney(37900, 0)
withdrawMoney(984000, 6000)
withdrawMoney(98000, 576700)