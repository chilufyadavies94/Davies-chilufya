//functions
//function functionName(paramenter){ code that runs the function/ code to be executed}
// example without parameter
function greet (){
    console.log("welcome back, Davies")
}

greet()

//example with parameter
/// parementer is the expected value e.g name (name can be considered to be a blank variable)
// argument is the value e.g Davies which is the axpected value

function fareWell(name){
    console.log("see you again" + name)
}

fareWell("Davies")



let x = 5
let y = 10
console.log(x+y)


//static function
function add(){
    let a = 5
    let b = 10
return a + b
}
console.log(add())

//Dynamic function
function addition(a , b){
 return a + b
}
console.log(addition(3, 4))



function isAdult(age){
return age <=18
}
    


console.log(isAdult(20))
console.log(isAdult(18))
console.log(isAdult(12))