




/*Attributes and Methods of a class are called members of the class.*/
/* Attributes:
-employeeName
- Salary
/*Methods:
- work()
- takeBreak()
- attendMeeting()*/

class Employee {
    constructor(employeeName,employeeSalary) {
        this.employeeName= employeeName;
        this.employeeSalary= employeeSalary;


    }
    work(){
        console.log(`${this.employeeName} is working.`);

    }
}
let employee1=new Employee("John",110.000);
let employee2= new Employee("estela", 50000);

console.log(employee1.employeeName);
console.log(employee1.employeeSalary);
console.log(employee1);
console.log(employee2);
console.log("-------------------------------------");
/*create. aclass named item with the following requirements
Attributes:
names, price, quality
Methods:
consructor: define and initialize the attributes
calcPrice: calculate the total price of the item

*/
class Item{
    constructor(name, price,quantity){
this.name= name;
this.price= price;
this.quantity=quantity;
    }



calcPrice(){
    return this.price * this.quantity;
}
}
 let item1= new Item("Laptop",1000, 3);
 console.log(item1);
 console.log("TotalPrice:" + item1.calcPrice());

