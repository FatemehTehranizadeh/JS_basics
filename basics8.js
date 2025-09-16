/*Inheritence:
A class can inherit the properties and 
methods of another class.
The class which inherits is known as subclass (derived class, child class)
The class which its properties are inherited is known as
superclass (Parent class)
*/

/*We want to create a class for properties of a pet
As a pet has firstName and lastName and fullName,
We can use the class person
*/

import Person from "./basics7.js";
class Pet extends Person
{
    constructor(firstName,lastName)
    {
        //You should call parent class's constructor first
        super(firstName,lastName) 
    }

    get location()
    {
        return "BlueCross"
    }

    
}

let pet1 = new Pet("Tim","Brown")
pet1.fullName()
console.log(pet1['location'])
console.log(pet1.fullName())


