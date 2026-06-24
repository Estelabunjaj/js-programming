
function  greetings(){
    console.log("Hello World");
    console.log("Welcome to JavaScript Playwright");

}
greetings(); // Output: Hello World, Welcome to JavaScript Playwright
greetings();
console.log("------------------");
function displayName(personName= "John"){
    console.log(`The name of the person is ${personName}` );

}
displayName(); 
displayName("Jane");
console.log("------------------");
  function addNumbers(num1, num2){
    return num1 + num2;

}
let result1 = addNumbers(5, 10);
console.log(result1);
let x = addNumbers(20, 30,40);
console.log(x); // Output: 50 (the third argument is ignored)


console.log("------------------");
//if we want all 3 arguments to be added, we can use the rest parameter syntax
function addNumbers(num1, num2, num3 = 0){
    return num1 + num2 + num3;

}
let result = addNumbers(5, 10);
console.log(result);
let y = addNumbers(20, 30,40);
console.log(y); // Output: 90 (all three arguments are added)
