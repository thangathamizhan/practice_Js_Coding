function rotateK(arr,k){
k =k%arr.length


function reversed(start,end){

    while(start<end){

      [arr[start],arr[end]]=[arr[end],arr[start]]
       start++
       end--
    }

   

}
 reversed(0,arr.length-1)
    reversed(0,k-1)
    reversed(k,arr.length-1)

return arr
}

 const arr1 = [1, 2, 3, 4, 5, 6, 7]


console.log(rotateK(arr1,3))