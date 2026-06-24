// Create an array of strings and add 10 employee names to it
let employees = [
    "Kashima",
    "Estela",
    "Bunjaj",
    "John",
    "Xavier",
    "Jane",
    "Jack",
    "Jill",
    "Bob",
    "Alice"
];
//print the array to console
console.log(employees);
//set the first employee name to muhtar and last employee name to kuzzat
employees[0] = "Muhtar";
employees[employees.length - 1] = "Kuzzat";
console.log(employees);
//print the first and last employee names to console
console.log("First employee: " + employees[0]);
console.log("Last employee: " + employees[employees.length - 1]);       
console.log("-------------------");
//DISPLAY ALL the elements in the array reversed order
for (let i = employees.length - 1; i >= 0; i--) {
    console.log(employees[i]);
}

console.log("-------------------");
let numbers = [1, 2, 3, 4, 200,300,5];
// write the code to find the maximum and minimum number
// in the array, don't use any built-in sort functions
let maxNumber = numbers[0];
let minNumber = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > maxNumber) {
        maxNumber = numbers[i];
    }
    if (numbers[i] < minNumber) {        minNumber = numbers[i];    }
}
console.log("Numbers:", numbers);
console.log("Max number:", maxNumber);
console.log("Min number:", minNumber);

    console.log("----------------------------");

for (let i = 0; i < numbers.length - 1; i++) {
    for (let j = 0; j < numbers.length - 1 - i; j++) {
        if (numbers[j] > numbers[j + 1]) {
            // Swap numbers[j] and numbers[j + 1]
            let temp = numbers[j];
            numbers[j] = numbers[j + 1];
            numbers[j + 1] = temp;
        }
    }
}
// Print the sorted array after the sorting is complete
console.log("Sorted numbers:", numbers);