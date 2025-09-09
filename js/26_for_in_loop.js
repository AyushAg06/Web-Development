// for in loop in object 
const obj={
    name:"Ayush",
    age:21,
    gender:"M"
};
for (const key in obj) {
    console.log(`key:-${key} and value:-${obj[key]}`);
}

// for in loop in Array 
const arr=[10,20,30,40,50];
for (const key in arr) {
    console.log(arr[key]);
}

// Iterating an array using array functios
const arr1=['py','js','java','ruby'];
arr1.forEach((val)=>{
    console.log(val);
})
arr1.forEach((val,index,arr1)=>{
    console.log(val,index,arr1);
})

