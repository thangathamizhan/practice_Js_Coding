function sorted(arr){
   let ascending = true;
   let decending =true;
   if(arr.length==1)return "sorted"
   if(arr.length==0)return null

    for(let i=0;i<arr.length-1;i++){
        if(arr[i]>arr[i+1]){
            ascending=false
        }else if(arr[i]<arr[i+1]){
            decending =false;
        }
    }

return ascending || decending
}


const array =[9,8,7,6,5,4,3,2] 
console.log(sorted(array))