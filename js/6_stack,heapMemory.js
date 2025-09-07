// Stack Memory works only for primitive data Types
let myId=1121;
let myId2=myId;
myId2=2341;
console.log(myId);
console.log(myId2);

// Heap Memory works only for Non-Primitives Data Types
let myMail={
    email:"user@gmail.com"
}
let myMail2=myMail;
myMail2.email="ayush@gmail.com";
console.log(myMail);
console.log(myMail2);

