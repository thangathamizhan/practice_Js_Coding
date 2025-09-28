function secondMax(arr){
let max=- Infinity;
let secondMax =-Infinity;


for(let i=0; i<arr.length;i++){

    if(arr[i]>max){
        secondMax=max
        max =arr[i]
    }else if(arr[i]<max && arr[i]>secondMax){

        secondMax =arr[i]
    }

}

return secondMax===-Infinity?null:secondMax;



}
const numbers =[3,3,3]

console.log(secondMax(numbers))