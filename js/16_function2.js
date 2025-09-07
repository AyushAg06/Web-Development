// rest or spread in functions 
function addcartvalue(...num1){
    console.log(num1);
}
addcartvalue(100,200,300,400);

// object declaration in function 
const user={
    name:"Ayush",
    Price:100
};
function printdetail(anyobject){
    console.log(`username:-${anyobject.name} and Price:-${anyobject.Price}`);    
}
printdetail(user);

// or Another way 

function printdetail1(anyobject){
    console.log(`username:-${anyobject.name} and Price:-${anyobject.Price}`);    
}
printdetail1({
    name:"Ayush",
    Price:200
})

// Arrays declaration in Function 
const arr1=[100,200,300,400]
function myarray(getarray){
    console.log(getarray[0]);
}
myarray(arr1);
myarray([9,8,7,6,5]);