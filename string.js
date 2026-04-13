//length of a string
//.length is a proterty which returns the number of charaters in the string


let stringText = "This a class on string method"
console.log(stringText.length)

//types of function
// user defined and in bult function
// usr defined function are created by the user
// inbult function are function created by javascript
// method are inbult fuction from javascript while proterties are not

let capitalLetter = stringText.toUpperCase()// user defined function: are created by the user
let smallLetter = stringText.toLowerCase()
console.log(capitalLetter)
console.log(smallLetter)


// trin start and trim end
let str = "    Hi, how are you am very fine    "
let trimmedStr = str.trim()
let frontTrimmedStr = str.trimStart()
let endTrimmedStr = str.trimEnd()
console.log(trimmedStr)
console.log(frontTrimmedStr)
console.log(endTrimmedStr)


// camel cursing singupName it has capital letters in the string
// snake cursing Davies_string snake cursing has underscores

let signUp = "  Davies"
let sigingName = "Davies"
if(signUp.trim()===sigingName){
    console.log("Welcome back davies")
}
else{
    console.log("invalid log in info")
}


// indexof and includes 
// these methods helps you search inside a string to find wether something existis there
// indexOf it turns number
let user_email = "Davies123@gmail.com"
let email_index = user_email.indexOf("134")
let email_indexx = user_email.indexOf("com")
console.log(email_index)
console.log(email_indexx)

//includes it returns boolean true or false
let email_contains_at = user_email.includes("@")
console.log(email_contains_at)


//startswith and endwith

let userName = "techCrush Davies 6"
let starts = userName.startsWith("Davies") // it returtsn a boolean
let end = userName.endsWith("6")// returns bolearn
console.log(starts)
console.log(end)


