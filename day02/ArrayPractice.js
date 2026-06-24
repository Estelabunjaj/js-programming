let elements = ["Java", 1,2,3,false, true, "Python"];
console.log(elements);

console.log("------------------");
let students= ["John", "Jane", "Jack", "Jill"];
console.log(students[1]);
for(let i =0;i<=students.length-1; i++){
    console.log(students[i]);
}
console.log("------------------");

for(let student of students){
    console.log(student);
}
console.log("------------------");
let employees=["Kashima", "Estela", "Bunjaj", "John", "Jane"];
employees.push("Jack"); // adds an element to the end of the array
console.log(employees);
employees.unshift("Jill"); // adds an element to the beginning of the array
console.log(employees);
employees.pop();// removes the last element of the array
console.log(employees);
employees.shift();
console.log(employees);
employees.shift();
console.log(employees);
