//Functions
//A block of code

function add (a,b)
{
    return a + b
}

// console.log(add (1,3))

//Anonymous function => don't have name => function expressions
let sumOfIntegers = function(c,d)
{
    return c+d
}

let sumOfNumbers = (c,d) => c+d
console.log(sumOfNumbers(2,3))

/* Understing var, let and const
var: global level  - functionl: it means if you declare a variable using var 
in a function, it can be used in the function only. 
var is in the fucntion scope, not block scope

let: global level orrrr block level

const: same as let
*/

// var greet = "Evening"
// {
//     var greet = "Afternoon"
// }
// console.log(greet)

// let greet = "Evening"
// {
//     let greet = "Afternoon"
//     console.log(greet)
// }
// console.log(greet)

const greet = "Evening"
{
    let greet = "Afternoon"
}
console.log(greet)