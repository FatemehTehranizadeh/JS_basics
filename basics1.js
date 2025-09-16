// console.log will print anything, It performs like print in python
// Also if you write two forward slashes, you can write comments
console.log("hello world!!");

// It's a comment

/*
I can write comments in several lines
this line
this line
and this line too
also this line
*/

/*
Variables in JS
Variables can hold values with any type of data
It's not necessary to mention the type of data in JS 
We use keyword "var" to store variables
Also keywords "let" and "constant" 
Difference between these 3 keywords: 
*/

var a = 4;
let b = "Hello";
var c = 3.4;
let required = true;
let nullvalue = null;
let undefinedvalue = 
console.log(a);

//We use "typeof" method to see the data type
console.log(typeof(b))
console.log(typeof(a))
console.log(typeof(c))
console.log(typeof(required))
console.log(typeof(undefinedvalue))
console.log(typeof(nullvalue))

// Summing up and assigning
var c = a + c;
console.log(c)

// We can't redeclare variable with let keyword but it's 
// possible using var but we can reassign with let keyword
// Differences between declare and assign: declare means define
//  a variable and assign means change the value of variable after
//  declaring it
// You can reassign a "let" but you can't do it with a "const"

// not operator - It just applies to boolean varibales and reverse them
console.log(!required)