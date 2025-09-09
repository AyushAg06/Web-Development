// const arr=[1,2,3,4,5];
// for (const val of arr) {
//     console.log(val);
// }

// const greet="Hello";
// for (const val of greet) {
//     console.log(val);
// }


// maps 
const map=new Map();
map.set('Js','JavaScript');
map.set('py','Python');
map.set('rb','Ruby');
for (const val of map) {
    console.log(val);
}

for (const [key,val] of map) {
    console.log(key,':-',val);
}

