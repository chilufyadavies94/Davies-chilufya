//slice and substring both slice and substring cut out a piece of a string
let name = "My name is Davies"
let slicedString =  name.slice(0, 8)
let substring = name.substring(0, 11)
console.log(slicedString)
console.log(substring)

let slice = "My name is Davies"
let slicedStringg =  slice.slice(-5)
let substringg = slice.substring(-5)
console.log(slicedStringg)
console.log(substringg)

// replace and replaceall
let text = "Davies is a techie. Davies lives coding and Davies loves teaching"
let replaceText = text.replace("Davies", "He")// it takes in paremeter so the first is what you want to be replaced
let replaceAll = text.replaceAll("Davies", "He")
console.log(replaceText)
console.log(replaceAll)


// task
let msg = "    Hello World!"
let trimm = msg.trim()
let trimEnd = msg.trimEnd()
let trisStart = msg.trimStart()
let toLowerCase = msg.toLowerCase()
let toUpperCase = msg.toUpperCase()
let trim = msg.startsWith("Hello")
let endsWith = msg.endsWith("world")
let ttrim = msg.replace("world", "Nigeria")
let trrim = msg.replaceAll("L", "1")
let triiim = msg.slice(3 , 8)

//split 
// it breaks a string into an array of smaller strings by cutting the separator you give it.

const sentence = " Languages: Javascript, pythonm java, c++"
let splitsentence = sentence.split(",") // it returns datarype of array
console.log(splitsentence)
let splitsentencee = sentence.split("") // it returns datarype of array
console.log(splitsentencee)
let splitsentenceee = sentence.split(" ") // it returns datarype of array
console.log(splitsentenceee)


let example = "she is a girl, she is eating, she is jumping"
let hi =  example.split(",")
let hii = example.split("")
console.log(hi, hii)