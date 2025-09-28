
 // with built in set method
// function removeDup(arr){

//  return new Set([...arr])


// }
// const array =[1,1,2,3,4,5,9,5,6,6,7,8,9]


// console.log(removeDup(array));



// using loop method


// function removeDup(arr){
// let count=0

// for(let i=0;i<arr.length;i++){

//     if( arr[i]===arr[i+1]){
//         continue
//     }else{
//         arr[count]=arr[i]
//         count++
//     }
// }
//   return arr.slice(0,count)
// }
// const sortedArr1 = [1, 1, 2, 2, 3, 4, 5, 5, 6, 7, 7, 8, 9, 9];


// console.log(removeDup(sortedArr1));


//using extra new array 


function removeDup(arr){

let unique =[]


for(let value of arr){

if(unique.indexOf(value)=== -1){

    unique.push(value)
}


}

return unique


}
const testArray = [
  "apple",
  "banana",
  "apple",
  "orange",
  "banana",
  "grape",
  "kiwi",
  "grape"
];

console.log(removeDup(testArray))