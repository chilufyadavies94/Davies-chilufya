//syntax error
// reference error means using a variable that is not declared
// type error


// error hundling
//1. try and catch
try {
    //code that might fail goes here
    let result = 10/0;
    console.log(result);
    undefinedFunction();// this will cause an error
} catch (error){
    // this runs only if something goes wrong
    console.log("An error occured: " + error.name, error.massage);

}
console.log("The program continues here. ");


try{
let age = 25
console.log(age.length())
}catch(error){
console.log("an error occured: " + error.message);
}

//inside the catch 
function loadUserdata(userid){
    console.log("Starting to load data.....");
    try {
        if (!userid.startWith(BAD)){
            throw new Error("user ID must start with bad");
        }
        console.log("data loaded for user" + userid);
    }catch(error){
        console.log("failed" + error.message)

    }finally{
        console.log("loading complete. closing connection")
    }
}



