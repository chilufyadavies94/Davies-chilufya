//Question one
const numbers = [2, 4, 6, 8, 10]
let multiply = numbers.forEach(function(multiply){
    console.log( 2* multiply)
})

//Question two
const names = ["Esther", "John", "Ada", "Mike"]
let greet = names.forEach(function(greet){
    console.log("Hello " + greet,"!")
})

//Question three
const squaredNumber = [1, 2, 3, 4, 5]
let squared = squaredNumber.map(function(sqt){
    console.log("Squared Numbers " + sqt * 2 )
   // return sqt * 2
})
//console.log(squared)



//Question four
const discountPrices = [100, 200, 300]
let discount = discountPrices.map((dic)=>{
    console.log("off 10% " + dic * 0.1)
})


//Question five
const pcQuntity = [5,12,8,20,3];
let greaterNumber = pcQuntity.filter(function(quantity){
    return quantity > 10
})
console.log(greaterNumber)

//Question 6
const ages = [15,22,17,30,18];
let ageandAbove = ages.filter(function(aboveage){
    return aboveage >=18
})
console.log(ageandAbove)

//Question 5

const randomNumbers = [10,15,20,25,30]
let random = randomNumbers.filter(function(rando){
    return rando >=20


})
//let map = random.map(function(x){
 //   console.log("x" * 2)
//})

console.log(random)
