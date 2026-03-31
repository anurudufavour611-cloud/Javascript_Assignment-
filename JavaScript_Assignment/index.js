// 1. Declare variables using const, let, and var
const myName = "Adam";     // string
let myAge = 30;             // number
var isStudent = true;       // boolean

console.log("Name:", myName);
console.log("Age:", myAge);
console.log("Is Student:", isStudent);


// 2. Demonstrate block scope using let
{
    let blockVariable = "I exist only inside this block";
    console.log("Inside block:", blockVariable); // accessible here
}



// 3. Template literal with interpolation
const name = "John Smith";
const age = 40;

//const intro = Hello, my name is ${name} and I am ${age} years old.;
console.log(intro);


// 4. Using typeof on different values
console.log("Type of null:", typeof null);
console.log("Type of undefined:", typeof undefined);
console.log("Type of NaN:", typeof NaN);
console.log("Type of string:", typeof "Hello");
console.log("Type of number:", typeof 100);


// 5. Arithmetic operations
let num1 = 10;
let num2 = 3;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);
console.log("Modulus:", num1 % num2);