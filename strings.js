// let textstring = " Hello World "
// //methods
// /*toUpperCase
//  *toLowerCase 
//  trim
// */

// let caps = textstring.toUpperCase()
// let lows = textstring.toLowerCase()
// let fullen = textstring.length
// let trimmed = textstring.trim()
// let trimmendLen = trimmed.length
// let trimmedLen = trimmed.length
// let searchStr = textstring.includes("Hello")
// console.log(searchStr)
// console.log(caps)
// console.log(lows)
// console.log(fullen)
// console.log(trimmed)
// console.log(trimmedLen)

// // let firstName = "Razaq"
// // let lastName = "Jack"
// // const fullName = firstName + lastName
// // let sentence =  `Her first name is ${firstName} and her last name is ${lastName}`
// // console.log(fullName)
// // console.log(sentence)

// let firstName = "Joe"
// let lastName = "Biden"
// const fullName = firstName + lastName
// let course = "JavaScript"
// let tutorName = "Esther"
// let sentence = `My name is ${firstName} and i just started taking ${course}, i am being taught by ${tutorName}`
// console.log(fullName)
// console.log(sentence)

// let signUpPassword = "Esther1234 "
// let savedPassword = signUpPassword.trim()
// let signInPassword = "Esther1234 "
// if(savedPassword === signInPassword){
//     console.log("Success")
// } else {
//     console.log("Failed")
// }

// const s = "I love JavaScript"
// console.log(s.includes("love"))
// console.log(s.startsWith("I"))
// console.log(s.endsWith("Script"))
// console.log(s.indexOf("love"))
// console.log(s.lastIndexOf("a"))


// let fulName = "CeireNasiaStellar"
// let firstName = fulName.slice(0,5)
// let lastName = fulName.slice(-7)
// let middleAndLastName = fulName.slice(5)

// console.log(firstName)
// console.log(lastName)
// console.log(middleAndLastName)

// let article = "Esther is a woman , Esther loves reading , Esther can teach"
// let replacing = article.replace("Esther" , "She")
// let replacingAll = article.replaceAll("Esther" , "She")
// let cutstring = article.slice(0, 20)
// let replaceSome = article.replaceAll("Esther" , "She")
// console.log(replacing)
// console.log(replacingAll)
// console.log(replaceSome)

// let christmasCheer = "ho"
// let repeatCheer = christmasCheer.repeat(3)
// console.log(repeatCheer)

// Split, join concat
// const myFullName = "Esther , Uzoma , Ogbu"
// let commaSplit = myFullName.split(",")
// let spaceSplit = myFullName.split(" ")
// let dashSplit = myFullName.split("-")

// console.log(commaSplit)
// console.log(spaceSplit)
// console.log(dashSplit)

// let newString = "She is a nice girl but she can be mean sometimes"
// let splitString = newString.split(" ")
// let joinString = splitString.join("-")
// console.log(splitString)
// console.log(joinString)

// let panlidromeWord = "madam"
// let reverseString = panlidromeWord.split("").reverse().join("")

// if(panlidromeWord === reverseString){
//     console.log("This is a panlindrome word")
// } else {
//     console.log("This is not a panlindrome word")
// }

// console.log(reverseString)


function isPalindrome(word) {
  let reversed = word.split("").reverse().join("");

  if (word === reversed) {
    console.log("This is a palindrome word");
  } else {
    console.log("This is not a palindrome word");
  }

  console.log(reversed);
}

isPalindrome("ceire");
isPalindrome("madam");


console.log("Hi Git")