// Question 1
const str = "Nigeria is awersome"
let start = str.substring(0 , 7)
let end = str.slice(-8)
let middle = str.slice(8 , -8)
console.log (start)
console.log(end)
console.log(middle)

//Question 2
const names = "John, Jane, Doe"
let split = names.split(",")
let join = split.join("/")
const path = "/user/home/docs"
let paths = path.split("/")
let idex = path.indexOf("home")
let slice = path.split("home")
console.log (split)
console.log(join)
console.log(paths)
console.log (idex)
console.log(slice)

// Question 3
const email = "user@example.com"
let user = email.split("@example.com")
let endwith = email.endsWith(".com")
let replace = email.replace("@", "AT")
console.log(user)
console.log(endwith)
console.log(replace)


// task
const number = [1, 2, 3, 4, 5]
let doubleNumber = number.map((print)=>{
    return print * 2
})
console.log(doubleNumber)


// question 2
const scores = [250, 300, 350, 400, 100, 160]
let greaterScores = scores.filter((score)=>{
    return score >=300
})

console.log(greaterScores)
const mapped = scores.map((score)=>{
    return score >= 300
})
console.log(mapped)
//question 3
const sum = [2000, 3000, 400, 100, 600]
let sumTotal = sum.reduce(( accumalator, currentTotal)=>{
    return accumalator + currentTotal
}, 0)
console.log(sumTotal)

// question 4
const colors = ["blue", "yellow", "red"]
colors.push("green")

console.log("colors")
