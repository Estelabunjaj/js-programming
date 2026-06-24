//an object is an instance of a class, it is a collection of properties and methods that represent a real-world entity.
// an object is a collection of key-value pairs, where the keys are strings and the values can be any data type, including other objects and functions.
// an object can be created using the object literal syntax, which is a comma-separated list of key-value pairs enclosed in curly braces {}.
//each object has its own memory, and the properties and methods of an object are accessed using the dot notation or the bracket notation.
//objects are used to represent real-world entities and to 
// organize data in a structured way. They are also used to 
// create reusable code and to implement object-oriented 
// programming concepts such as encapsulation, inheritance,
//  and polymorphism.
//the cosntructor function is a special function that is used to 
// create and initialize objects. It is called when an object 
// is created using the new keyword. The constructor function 
// can take parameters that are used to initialize the properties
//  of the object. The this keyword is used inside the constructor
//  function to refer to the current object being created.
//the prototype is an object that is associated with every 
// function and object in JavaScript. It is used to add properties
//  and methods to objects and functions. When a property or 
// method is accessed on an object, JavaScript first looks for it 
// on the object itself, and if it is not found, it looks for it 
// on the object's prototype. This allows for inheritance and 
// code reuse in JavaScript.
//the this keyword refers to the current object that is executing
//  the code. It can be used to access properties and methods of 
// the current object. The value of this depends on how the 
// function is called. In a regular function, this refers to the 
// global object (window in browsers), while in a method, this
//  refers to the object that owns the method.
//the new keyword is used to create a new instance of an object. 
// It creates a new object and sets the this keyword to refer to 
// that object. The constructor function is called with the new 
// keyword to initialize the properties of the new object. 
// The new keyword also sets up the prototype chain for the new 
// ]object, allowing it to inherit properties and methods from
//  its constructor function's prototype.
//methods are called through an ibject, and they can
//  access the properties of that object using the this keyword.

//let dog1 = new Dog("Buddy", "Golden Retriever", 3);
//once the object is created you can assign to the variable and call the
//  method on that object
//console.log(dog1.bark()); // Output: Woof! My name is Buddy and I am a
//  Golden Retriever.
//Class   is a collection of objects that share common properties and methods.
//Class can exists without any objects, but an object cannot exist without a class. 
// It is a blueprint for creating objects. A class defines the properties and 
// methods that an object can have, and it can be used to create multiple instances o
// f that object with different values for those properties. In JavaScript, classes
//  are implemented using constructor functions and prototypes, but the class syntax
//  was introduced in ES6 to provide a more familiar and concise way to define classes.
//In JavaScript, a class is defined using the class keyword, followed
//  by the name of the class and a block      
//------------------
//object is a instance of class, it is a collection of properties and methods
//  that represent a real-world entity.             
//  each object ha sits own memory,cant exists without. aclass       
//we create the object to be able t store the data and to be able to call the
//  methods on that object. 
/* Inheritance    is supported with java script but others not 100 % supported
      child inherits qualities from parents
       super to call a parent class constractor
     single inheritance, multievel, multiple, hierarchial 
    Parent class --> child class
    parents class--> chld class--> granndchild class
    parent class 1 and parents class 2---> child class not recomened
    parent class-->child class1
    ---->child class 2   
    Errors in javascript all errors are runtime erros
expections are handled using try-catch block
try{
code that may throw an error}
catch{
code to handle error}
finslly{
code that always run
}
 how to manyally through keyword using through keyword

 Compile: converts the source code to binary during the compile time vs interpreter
converts the  source code to binary during runtime
