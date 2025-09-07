function details(){
    console.log("Dinesh");
}
console.log(details());

// parameterized functions
function addnumbers(num1,num2){
    console.log(num1+num2);
}
console.log(addnumbers(3,5));

// return function 
function addnumbers1(num1,num2){
    return num1+num2;
}
const result=addnumbers1(3,4);
console.log(result);

function loginmsg(username){
    if(!username){
        console.log("please enter user name");
        return;
    }
    return `${username}, Last logged in!`
}
console.log(loginmsg());
console.log(loginmsg("Ayush"));

// default parameter
function loginmsg1(username="Rajesh"){
    if(!username){
        console.log("please enter user name");
        return;
    }
    return `${username}, Last logged in!`
}
console.log(loginmsg1());
console.log(loginmsg1("Agarwal"));
