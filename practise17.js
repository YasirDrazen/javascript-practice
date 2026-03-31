//17. String Comparison by Observation
//Create two variables:
//one with the value 30
//one with the value "30"
//Then use typeof to inspect both and print a comment explaining the difference between them.
//Do the same with:
//true
//"true"


let value1 =30;
let value2 = "30";

console.log(typeof value1); // number
console.log(typeof value2); // string
let value3 = true;
let value4 = "true";

console.log(typeof value3); // boolean
console.log(typeof value4); // string

// The difference between a number and a string is that a number can be used in mathematical operations, 
// while a string cannot.
// The difference between a boolean and a string is that a boolean has only two possible values (true or
//false), while a string can have any sequence of characters.
