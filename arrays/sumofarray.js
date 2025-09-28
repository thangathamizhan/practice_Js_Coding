// function sum(arr){

//     let total =0;

//     for(let i=0;i<arr.length;i++){

//         total +=arr[i]


//     }
//     return total
// }

// const array =[1,2,3,4,5,6,7,8,9]
// console.log(sum(array))


function sum(arr){

 let total =arr.reduce((prev,curr)=>prev+curr,0)
return total

}

const array =[1,2,3,4,5,6,7,8,9]
console.log(sum(array))