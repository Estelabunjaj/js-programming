//Arithmetic opeators

console.log(10 + 5); // Addition
console.log(10 - 5); // Subtraction
console.log(10 * 5); // Multiplication
console.log(10 / 5); // Division
console.log(10 % 3); // Modulus (remainder)
console.log(10 ** 2); // Exponentiation (10 raised to the power of 2)

console.log("------------------------------");

//Assignment operators
let x ;
console.log(x); // Output: undefined
x = 10; // Assignment operator
console.log(x); // Output: 10

x += 5; // Equivalent to x = x + 5
console.log(x); // Output: 15
x -= 3; // Equivalent to x = x - 3
console.log(x); // Output: 12
x *= 2; // Equivalent to x = x * 2
console.log(x); // Output: 24
x /= 4; // Equivalent to x = x / 4
console.log(x); // Output: 6
x %= 5; // Equivalent to x = x % 5
console.log(x); // Output: 1
console.log("------------------------------");

//Comparison operators
console.log(10 > 5); // Greater than
console.log(10 < 5); // Less than
console.log(10 >= 5); // Greater than or equal to
console.log(10 <= 5); // Less than or equal to
console.log(10 == 10); // Equal to (loose equality)
console.log(10 === 10); // Equal to (strict equality)//ignores the data types
console.log(10 != 5); // Not equal to (loose inequality)
console.log(10 !== 5); // Not equal to (strict inequality)  
console.log(100 != "100"); // Output: true (strict inequality, different data types are not equal
console.log(100 !== "100"); // Output: true (strict inequality, different data types are not equal  
console.log("------------------------------");

//Logical operators
console.log(true && true); // Logical AND//both conditions must be true for the result to be true
console.log(true && false); // Logical AND
console.log(false && false); // Logical AND
console.log(true || false); // Logical OR //at least one condition must be true for the result to be true
console.log(false || true); // Logical OR
console.log(false || false); // Logical OR
console.log(!true); // Logical NOT//negates the value, if the value is true it will return false, and if the value is false it will return true
console.log(!false); // Logical NOT