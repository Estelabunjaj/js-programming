
class Person{//parent class
    constructor(name, age){
        this.name= name;
        this.age= age;
    }
    eat(){//common method
        console.log(`${this.name} is eating.`);
    }
}
class Student extends Person{
    constructor(name, age, grade){
        super( name,age );
        this.grade= grade;


    }
    study(){
        console.log(`${this.name} is studying.`);
        }
    }
class Teacher extends Person{
   constructor(name, age,salary) {

   super(name, age);
    this.salary= salary;
}
teach(){
    console.log(`${this.name} is teaching.`)
}
//attributesv: name, age,salary
//methods: study(), eat();

}
let student= new Student("Markedi", 31,"BD");
console.log(student);
student.study();
student.eat();