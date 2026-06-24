let school="Cydeo";
console.log(school); // Output: Cydeo
console.log(typeof school); // Output: string
console.log(school.length); // Output: 5
console.log(school.toUpperCase()); // Output: CYDEO
console.log(school.toLowerCase()); // Output: cydeo
console.log(school.charAt(0)); // Output: C
console.log(school.charAt(4));
console.log("------------------");
for(let i = 0; i < school.length; i++){
    console.log(school[i]); // Output: C, y, d, e, o
}
//how to compare 2 strings in JavaScript
let expectedResult = "JavaScript";
let actualResult = "JAVASCRIPT";
console.log(expectedResult === actualResult); // Output: false (case-sensitive comparison)
console.log(expectedResult.toLowerCase() === actualResult.toLowerCase());
 // Output: true (case-insensitive comparison) 
 //replace method is used to replace a specified value with
 //  another value in a string. It returns a new string with the replaced value.
 //console.log("-----------";
 let str= "I love JavaScript";
 str = str.replace("JavaScript", "Python"); // Output: I love Python
 console.log(str); 
 // Output: I love Python (the original string is not modified)
let email= "estelabunjaj@bofa.com";
let domain = email.substring(0, email.indexOf("@")+1); // Output: estelabunjaj
console.log(domain);
console.log("------------------");
let schoolName = "Cydeo School";
let newSchoolName= schoolName.substring(schoolName.indexOf("5 "), schoolName.indexOf("l ")-1); // Output: School
console.log(newSchoolName);

console.log("------------------");
let employeeName = "John Doe";
let employeeSalary = 50000;
console.log(`My name is ${employeeName} and my salary is ${employeeSalary}`);