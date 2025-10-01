function reverseArray(arr){
 if(!Array.isArray(arr)) {
    throw new Error("input must be a array")
 }

let left =0
let right =arr.length-1


while(left<right){

[arr[left],arr[right] ]=[arr[right],arr[left]]

   left++
   right--
}

return arr

}
const array =[1,2,3,4,5,6,7]

console.log(reverseArray(array))