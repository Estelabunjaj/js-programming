let score = 50;

if (score >= 60) {
    console.log("You passed the exam");
} else {
    console.log("You failed the exam");
}
console.log("------------------------------");
let number = 1000;
if(number> 0){
    console.log("The number is positive");
} else if (number < 0){
    console.log("The number is negative");
} else {//othrwise, if the number is not greater than 0 and not less than 0, it must be equal to 0
    console.log("The number is zero");
}
console.log("------------------------------");
//nested if statements: an if statement inside another if statement
score = 100;
if(score >= 0 && score <= 100){
if(score >= 60){
    console.log("You passed the exam");
} else {
    console.log("You failed the exam");
}
} else {
    console.log("Invalid score");
}
