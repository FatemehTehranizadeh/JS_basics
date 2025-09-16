//Classes in JS
// You can define methods as getter functions


export default class Person
{
     age = 24
     //Defining properties using getter methods
     get location()
     {
        return "Canada"
     }

     //Constructor is a method which executes 
     // automatically when you create an object of the class
     constructor(firstName, lastName)
     {
        this.firstName = firstName
        this.lastName = lastName
     }
     fullName()
     {
        return this.firstName + " " + this.lastName
     }
     /*The difference between getter method and ordinary method is
     getter method is condsidered as a property and 
     ordinary method should be called with ()
     */
}

//Creating an object for a class
let person1 = new Person('Tim','Joseph')
console.log(person1.fullName())
let person2 = new Person("Chris","Jones")
console.log(person2.fullName())
// console.log(person['location'])

/*Accessing a class from another file
We go to file basics5.js
How to make the class available from other files?
by adding this line when we define the class: module.exports = class <CLASS>
*/

