let studentName = "Estela Bunjaj";
let studentAge = 25;
let isFullTimeStudent = true;

//typeof operator is used to determine 
// the data type of a variable or value. It returns a string indicating 
// the type of the operand.

console.log(typeof studentName); // Output: string
if(true){

    let a = 100;//var a = 100; //var is function-scoped, while let is block-scoped
}
//console.log(a); // Output: ReferenceError: a is not defined
console.log("------------------------------");
var x = 300;
var x = 500; // re-declaration and re-assignment is allowed with var
console.log(x); // Output: 500
//let we will use a lot to declare local variables and var we will use to declare global variables.
//const is used to declare constants, which are variables that cannot be reassigned after they have been initialized.
let pi= 3.14; // pi is a constant, its value cannot be changed          
console.log("-------------------");

constMAXIMUM_LIMIT= 1000; // MAXIMUM_LIMIT is a constant, its value cannot be changed
console.log(MAXIMUM_LIMIT); // Output: 1000