import Person from "./basics7.js"
class Pet extends Person

{

    get location()
    {
        return "BlueCross"
    }
    constructor(firstName,lastName)
    {
        //call parent class constructor
        super(firstName,lastName)
    }

}
let pet =new Pet("sam","san")
console.log(pet.fullName())