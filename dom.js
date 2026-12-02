alert("Hiiii")
console.log("Hiiiiiiiiiii");

const title = document.getElementById("title");
title.textContent = "Welcome"; //changes the text from Hello world to Welcome
title.style.color = "royalblue"; //changes the color of the text to royalblue
title.style.backgroundColor = "white"; //gives the text a white background
title.classList.add("big"); //adds a class to the tag already possesing an id
title.classList.remove("big"); //does the opposite of add and removes the class
title.classList.toggle("hidden"); //restricts the tag its there but not active
title.innerHTML = "<b>Bold</b> welcome"; //adding bold effect to the text welcome



// const note = document.querySelector(".note"); 
// const notes = document.querySelectorAll(".note"); 


const btn = document.querySelector("#btn"); 
btn.style.color = "Beige";
btn.style.backgroundColor = "DarkSlateGray";
btn.style.borderRadius = "15px";
btn.style.width = "140px";
btn.style.height = "50px";
btn.style.fontSize = "18px";
btn.style.fontWeight = "bold";
btn.addEventListener("click", function() {
    alert("You clicked the button");   
});

/* for P tags, do these things;
 1. give color of red
 2. give background color pink
*/
const note1 = document.querySelector(".note1");
note1.style.color = "red";
note1.style.backgroundColor = "pink";

const note2 = document.querySelector(".note2");
note2.style.color = "crimson";
note2.style.backgroundColor = "lightblue";