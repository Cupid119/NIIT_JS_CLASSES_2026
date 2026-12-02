const userName = "Ceire"
const password = "1234"

if (userName === "Ceire" && password === "1234"){
    console.log("Login Successful");
} else if (userName === "Ceire" && password !== "1234"){
    console.log("Invalid Password");
} else if (userName !== "Ceire" && password === "1234"){
    console.log("Invalid Username");
} else {
    console.log("Login Failed!");
}


const Pin = "1999";

if (Pin === "1999") {
    console.log("Entry Accepted");
} else {
    console.log("Invalid Pin");
}   