const myarray1=[2,4,6,8,10];
const myarray2=new Array(2,4,6,8,10);
console.log(myarray1[2]);
myarray1.push(12);
console.log(myarray1);
console.log(myarray1.length);
myarray1.pop();
console.log(myarray1);

myarray1.unshift(0);
console.log(myarray1);
myarray1.shift();
console.log(myarray1);

console.log(myarray1.includes(4));
console.log(myarray1.indexOf(2));


const newar1=myarray1.join();//converts array to string
console.log(newar1);

const newar2=myarray1.slice(0,2);//slice does not modifies the original array
console.log(newar2);
console.log(myarray1);

const newar3=myarray1.splice(0,2);//splice modifies the original array
console.log(newar3);
console.log(myarray1);







