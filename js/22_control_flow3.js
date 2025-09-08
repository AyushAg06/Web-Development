// conditional check 
const user="";
if(user){
    console.log('Successfull');
}
else{
    console.log('Not Successfull');
}
const user1=[];
if(user1){
    console.log('Successfull');
}
else{
    console.log('Not Successfull');
}

// nullish operator 
let val1,val2,val3;
val1=5??10;
val2=null??8;
val3=undefined??12;
console.log(val1);
console.log(val2);
console.log(val3);

// turnary Operators
const score=80;
(score<=80)?console.log("Good"):console.log("very good");
