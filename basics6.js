//Objetcs in Java Script
//Object is collection of properties

let person = {
    firstName: "Tim",
    lastName: "Joe",
    age: 24,
    fullName: function()
    {
        return (this.firstName + " " + this.lastName)
    }
    // fullName: ()=> this.firstName + " " + this.lastName
}

// console.log(person.firstName)
// console.log(person['firstName'])
// console.log(person['age'])

person['firstName'] = "Tim Dane"
// console.log(person['firstName'])

person.gender = "male"
// console.log(person["gender"])
// console.log(person)

//Deleting a property
delete person.gender
// console.log(person)

//Checking the existence of a property: using "in" keyword
// console.log('gender' in person)
// console.log('age' in person)

//Printing the values of all the properties of an object
// for (let key in person)
// {
//     console.log(person[key])
// }

console.log(person.fullName())
