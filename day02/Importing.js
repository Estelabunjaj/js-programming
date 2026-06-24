//const utility=require("./utility.js");//always use relative path to import local files
//let result = utility.square(5);
//console.log("Square of 5:", result);
//let result2 = utility.cube(3);      
//console.log("Cube of 3:", result2);
//let result3 = utility.calculate(10, 5, "+");
//console.log("10 + 5 =", result3);*/

const{calculate, square, cube}=require("./utility.js");//IMPORTING
 let result = calculate(10, 5, "*");
 console.log( result);

 result = square(4);
 console.log("Square of 4:", result);

 result = cube(8);
    console.log( "Cube of 8:", result);