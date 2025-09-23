// Map()
// const arr=[1,2,3,4,5]
// const num=arr.map((val)=>{
//     return val+10;
// });
// console.log(num);

// Chaining 
const arr=[1,2,3,4,5];
const num=arr.map((val)=>{ return val*10;})
             .map((val)=>{ return val+1;})
             .filter((val)=>{ return val>=30;});
console.log(num);

