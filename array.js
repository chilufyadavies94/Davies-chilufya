let item1 = "Milk"
let item2 = "Milo"
let item3 = "Rice"
let items = ["Milk, Milo, Rice", 1, 2, 3, true]

console.log(items[0])// index 0 means it will pick the first name of item
console.log(items.length)// it will return the number of characters

// array methods // assignment for types of array method
// the different higher arrays methods and 
// method 1 forEach 
let fruits = ["apple", "banana", "orange", "grape", "mango"]
let names = ["Faith", "Davies", "Divine", ]
fruits.forEach(function(fruit){
    console.log("I love you" + fruit)
})

names.forEach(function(name){
    console.log("i eat" + name)
})


// method 2 map method
let scores = [ 90, 80, 60, 50]
let newScores = scores.map(score => score + 5)// => arrow funtion and name function it uses return 
console.log(newScores)

let scoress = [ 90, 80, 60, 50]
let newScoress = scoress.map(x =>{
    console.log("i love adding marks")
    return x + 5})// => arrow funtion and name function it uses return 
console.log(newScoress)

let students = [ "Davies", "Faith", "Divine"]
let nameTag = students.map(function(name){
    return "Tech_Crush" + name
})
console.log(nameTag)


//Filter
let jambScore = [23, 30, 50, 60, 38, 80, 98]
let passed = jambScore.filter(function(score) {
    return score >= 80
})
console.log(passed)

let ages = [ 5,6,7,18,19,20]
let adults = ages.filter(function(age){
return age>=18
})
console.log(adults)


// find method
const studentNames = ["Faith", "Davies", "Faith", "Chilufya" ]
const found = studentNames.find((name)=>{
    return name === "Faith"
})
console.log(found)


// reduce method compresses values into one array
// reduce it uses two paramentors 
let carPrices = [1500, 800, 2200, 450, 1000]
let total = carPrices.reduce(function(accumulator, currentPrice){
    return accumulator + currentPrice;// operator can change to * + - /
}, 0); // accumulator, currenty value, 
console.log(total)
// arrow function

/*let grandTotal = cartPrices.reduce((acc, Price)=>{
    return acc + Price;
}, 0)*/

// normal array methods
// push it add items to the end of array,
//  pop it removed last element of any array, 
// shift removes the first elements from an array
// unshift adds first elements of an array
let colors = ["red", "blue", "green"]
colors.push("yello")
let lastcolor = colors.pop();
console.log(colors)
console.log(lastcolor)

let firstColor = colors.shift();
console.log(lastcolor)
console.log(firstColor)

let newLength = colors.unshift("red")

console.log(colors)
console.log(newLength)
// the return type for push and unshift is th new length of the array after the operator
// pop and shift return the removed elements from the array
console.log("davies")