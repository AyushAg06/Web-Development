// concatenation
const arr1=[2,4,6];
const arr2=[8,10,12];
const arr3=arr1.concat(arr2)
console.log(arr3);

// Spread an Array 
const arr4=[...arr1,...arr2];
console.log(arr4);

// flatten an array 
const arr5=[1,2,3,[4,5,6],7,[8,[9,10]]];
const arr6=arr5.flat(Infinity);
console.log(arr6);

// check for array 
console.log(Array.isArray("Ayush","Harsh"));

// convert to array 
console.log(Array.from("Ayush"));

// convert multiple variables to array 
const a=100;
const b=200;
const c=300;
console.log(Array.of(a,b,c));
