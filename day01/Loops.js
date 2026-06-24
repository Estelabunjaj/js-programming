//for loop      
for (let i = 0; i < 5; i++) {
    console.log("Hello Bofa"); // Output: 0, 1, 2, 3, 4
}
console.log("------------------------------");
//while loop
for (let i = 1; i <= 0; i++) {
    console.log(i);
    if(i==5){
        break; // exits the loop when i is equal to 5
    }
    
}
console.log("------------------------------");
for(let i =1; i <= 10; i++){
    if(i==2 || i==7 || i==9){

     continue; // skips the current iteration when i is even
    }

    console.log(i); // Output: 1, 3, 4, 5, 6, 8, 9, 10
}
console.log("------------------------------");
for(let i = "as"; i <= "estela"; i++){
    if(i=="e"|| i=="s" || i=="t" || i=="l" || i=="a"){
        
     continue;
    }

    console.log(i); // Output: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
}