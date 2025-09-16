//Strings and its methods
// let day = "tuesday "
// console.log(day.length)
// console.log(day.slice(2,-1))
// console.log(day[1]) //u

// //Splitting tuesday to tue and day
// let splitDay = day.split("s")
// console.log(splitDay)

// //Trimming the space of the end
// let trimmedDay = splitDay[1].trim()
// console.log(trimmedDay)


// //Converting strins to integers
// let date = "23"
// let nextDate = "27"
// let diff = parseInt(nextDate) - parseInt(date)
// console.log(diff)
// console.log(diff.toString())

// //Concatenating two strings
// let newQuote = day + "is Funday"
// console.log(newQuote)

// //indexOf => The index of a character
// console.log(newQuote.indexOf("day"))
// console.log(newQuote.indexOf("day",5))

//Write a programm to tell the occurences of a word
let occurence = 0
let newQuote = "Tuesday is Funday fjhdayjlm"
let temp = newQuote.indexOf('day')

console.log(newQuote.split(" "))

while (temp!=-1)
{
    occurence += 1
    temp = newQuote.indexOf('day',temp+1)
}

console.log(occurence)


//Classes
//First we should export the class
//Then we use require here

import Person from './basics7.js';

const person1 = new Person('Alice', "Brown");
console.log(person1.fullName())
// person3 = new PersonClass("Edward","Chris")
// console.log(person3.fullName())
