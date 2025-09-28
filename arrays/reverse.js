function reverseArray(arr){
 if(!Array.isArray(arr)) {
    throw new Error("input must be a array")
 }

let left =0
let right =arr.length-1


while(left<right){

 let temp =arr[left]

 arr[left]=arr[right]
 arr[right] =temp

   left++
   right--
}

return arr

}
const array =[1,2,3,4,5,6,7]
const name="hello world"

console.log(reverseArray(name))