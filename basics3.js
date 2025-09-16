// //Arrays
// //Array is a collection of elements
// var marks = Array(6);
// var marks = new Array(20,40,35,12,37)

// //Shorter way to defien array
// var marks = [18,49,50,63,37,100]
// console.log(marks[0])

// //Assigning a specific element in array
// marks[2] = 13
// console.log(marks)

// //The length of array
// console.log(marks.length)

// //Adding an element
// marks.push(5)
// console.log(marks)
// console.log(marks.length)

// //Removing an element
// marks.pop()
// console.log(marks)
// console.log(marks.length)

// //Adding an element to the begining of array
// marks.unshift(5)
// console.log(marks)

// //Returning the index of any element
// console.log(marks.indexOf(49))

// //Including of any element or not
// console.log(marks.includes(100))

// //Creating a sub-array from main array
// console.log(marks)
// sub_marks = marks.slice(1,4)
// console.log(sub_marks)

// //Print all of the elements
// for (let i = 0;i<marks.length; i++)
// {
//     console.log(marks[i])
// }

// //ُSumming up all of the elements
// var sum = 0
// for (let i = 0;i<marks.length; i++)
//     {
//         sum += marks[i]
//     }

// console.log(sum)

// //Reduce: reduce method can be used to perform operation on all the elements
// let total = marks.reduce((sum1,mark)=>sum1+mark,0)
// console.log(total)


// const getMax = (a,b) => Math.max(a,b)
// let maximum = marks.reduce(getMax)
// console.log(maximum)

// const subtraction = (a,b) => a - b
// let subtraction_marks = marks.reduce(subtraction)
// console.log(subtraction_marks)

marks = [18,49,50,63,37,100,5]
//Filter method: It will filters all values which are matched 
// with the condition and push them to a new array
const evennumbers = (a,b) => {if(b%2===0) {a.push(b)} return a};
var scores = [12,13,14,16]
let evennumbersbyfilter = scores.filter(score=>score%2==0)
let evennumbersbycallbackFn = scores.reduce(evennumbers,[])
// console.log(evennumbersbyfilter)
// console.log(evennumbersbycallbackFn)

/*
When to use reduce or filter? if you want to iterate and update values
to do something on them like adding, use reduce.
If you want to filter values based on some conditions, use filter.
*/

//Map: Modifies each value of array to a new one
//Mapping one value to another one

//Multiplying all even numbers with 3
// var evennumbersmultiplyingby3 = evennumbersbyfilter.map(score=>score*3)
// console.log(evennumbersmultiplyingby3)

// //Multiplying all even numbers with 3 and sum them
// const adding = (a,b) => a+b;
// const multiplyingby3 = (a,b) => {a.push((b*3)); return a;}
// var scoresmultiplyingby3 = evennumbersbyfilter.reduce(multiplyingby3,[])
// var scoresmultiplyingby3andsum1 = scoresmultiplyingby3.reduce(adding)
// var scoresmultiplyingby3andsum2 = evennumbersmultiplyingby3.reduce(adding)


// console.log(scoresmultiplyingby3andsum1)
// console.log(scoresmultiplyingby3andsum2)

// let sumvalue = scores.filter(a=>a%2==0).map(a=>a*3).reduce((a,b)=>a+b,0)
// console.log(sumvalue)

//Sorting string arrays - sort() method can only use for strings
let fruits = ["Banana", "Mango", "Pomegranate" , "Apple"]
// console.log(fruits.sort())

//Sorting number arrays - We should write a custom logic

// var scores1 = [12,13,19,16,14,003]
// // console.log(scores1.sort()) //It fails

// const sort_numbers = (a,b)=>a-b
// sorted_scores1 = scores1.sort(sort_numbers) //Bubble sort logic
// console.log(sorted_scores1)

//Reverse order
console.log(fruits.reverse())
