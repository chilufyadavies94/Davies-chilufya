//slice
let str = "Coding is fun"
let word = str.slice(0,5)

//challenge
const colors ="red, green, blue, yellow"
const comma = colors.split(",")
console.log(comma)
const joined = comma.join("-")
console.log(joined)


//challenge
const url = "/api/v1/users";
const slash = url.split("/")
const v1Index = slash[2]
console.log(slash)
console.log(v1Index)

//challenge 4 extract only davies

const matricNumber = " KPPS- Davies- 2026"
const splitMatric = matricNumber.split("-")
console.log(splitMatric[2])