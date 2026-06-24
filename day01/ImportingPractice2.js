
const{calculate, square, cube}= require("../day02/utility.js");
// Important importing  smth from  another directory we need to 
// use ../ to go back to the parent directory and then
//  specify the path to the file we want to import from. 
// otherwise we will get an error saying module not found.
//when is the same directory we can use ./ to specify 
// the current directory and then the file name like the one under day 02.
console.log(calculate(10, 5, "*"));
console.log(square(4));
console.log(cube(8));   