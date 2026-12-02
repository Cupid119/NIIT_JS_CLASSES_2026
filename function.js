// function greet(){
//     alert("Hello World")
//     console.log("Hello World");
// }

// greet()

// function with parameters
function greeting(name){
    if (score >= 56){

    }
    alert(`Helo ${name}`);
    console.log(`Hello ${name}`);
}
greeting("Juwon")

// function addTwoNumbers(x,y){
//     console.log(x + y)
// }
// addTwoNumbers(10 , 20)
// addTwoNumbers(9 , 50)
// addTwoNumbers(23 , 24)

// function MulTwoNumbers(x,y){
//     console.log(x * y)
// }
// MulTwoNumbers(15 , 3)

// function ModTwoNumbers(x,y){
//     console.log(x % y)
// }
// ModTwoNumbers(15 , 3)

// function SubTwoNumbers(x,y){
//     console.log(x - y)
// }
// SubTwoNumbers(15 , 3)

// function DivTwoNumbers(x,y){
//     console.log(x / y)
// }
// DivTwoNumbers(15 , 3)

//arrow functions
// const arrFunc = (name, course) => {
//     console.log(`My name is ${name} and i am taking ${course}`);
// };
// arrFunc("Ceire" , "JavaScript")

const getGrade = (name , score)=>{
    if(score >= 70){
        console.log(`Hello ${name} , With your score of ${score} , your grade is A`);
    } else if(score>= 60){
        console.log(`Hello ${name} , With your score of ${score} , your grade is B`);
    } else if(score>= 50){
        console.log(`Hello ${name} , With your score of ${score} , your grade is C`);
    } else {
        console.log(`Hello ${name} , Pleaes retake the exams`);
    }
};
getGrade("Ceire" , "90");
getGrade("Quint" , "63");
getGrade("Cion" , "30");