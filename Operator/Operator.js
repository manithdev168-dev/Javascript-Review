// There are 6 main groups javascript operator

// Arithmetic operators (5)
// (+ - * %)
const A = 10;
const B = 5;
const c = A +B;
console.log(c)

// Assignment operators(5)
// (= += -= *= /=)

let capital = 100;
capital += 500;
capital -= 500;
capital *= 500;
capital %=500;
console.log(capital)

// Comparison operator (5)
// ( > < >= <= === !==)
let Number = 10;
let Number2 = 20;

if(Number > Number2){
    console.log("Hi")
} else{
    console.log("Hello")
}

// Compare value only
console.log(4 === 4)  
// Compare value and type
console.log(4 == "4")
console.log( Number != Number2)


// Logical Operators(3)
// (&& || ! )

let age = 25;
const ID = true;
let year = 2025

console.log(age > 18 && ID === true)
console.log(age < 18 || year === 2024)
console.log(year != age)

// Incremnet/Decrement
// (++ --)

let plusnumber = 100;
plusnumber++;
plusnumber--;
console.log(plusnumber)