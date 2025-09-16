// //Loops and conditions
// const flag = true

// if(!flag)
// {
//     console.log("Condition satisfied!")
// }
// else
// {
//     console.log(flag)
//     console.log("Condition not satisfied!")
// }

// // While loop will goes on until the condition is true
// let i = 0;
// while(i>10)
// {
// i++
// console.log(i)
// }

// // In while loop, if the condition was true it will be run
// // In do-while loop, a round will be run either the condition is true or not

// do
// {
// i++
// } 
// while (i>10);
// console.log(i)

// for (let k=0;k<=10;k++)
// {
//     console.log(k)
// }


// //fromcharcode converts ASCII code to character like "65" to "A"
// //charCodeAt converts the character of index to ASCII
// for (let k="A";k<="D";k=String.fromCharCode(k.charCodeAt(0)+1))
//     {
//         console.log(k.charCodeAt(0))
//         console.log(k)
//     }

// Use for loop when you know how many times you want to repeat the loop
// Use while loop when you don't know how many times you want to repeat
 
//from 1 to 10, give me common multiple values of 2 and 5
let n = 0
for (let k = 1;k<=100;k++)
{
    if (k%2==0 && k%5==0)
    {
        n++
        console.log(k)
        if (n==3)
            break
    }
}

// Another for loop for solution

// let array1 = []
// let array2 = []
// let longerarray = []
// let shorterarray = []
// let final = []

// for (let k = 1;k<=100; k++)
//     {
//         if (k%2==0)
//         {
//             array1.push(k)
//         }
//         if (k%5==0)
//         {
//             array2.push(k)
//         }
//         if (array1.length>array2.length)
//         {
//             longerarray= array1
//             shorterarray = array2
//         }
//         else
//         {
//             longerarray = array2
//             shorterarray = array1
//         }
        
//     }

// for (let i = 0; i < longerarray.length ; i++)
//     {
//         for (let j = 0; j < shorterarray.length; j++)
//         {
//             if (longerarray[i] === shorterarray[j])
//                 {
//                     final.push(longerarray[i])
//                 }

//         }

//     }    

// console.log(final)
