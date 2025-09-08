let a=20;
let b=40;
if(true){
    const a=30;
    console.log("inner:-",a);// local scope
}
console.log(a); //global scope

// nested scope 
function one(){
    const username="Ayush";
    function two()
    {
        const user1="Harsh";
        console.log(username);
    }
    // console.log(user1); error
    two();
}
one();

// 2nd Example 
if(true){
    const name="Ayush";
    if(name=="Ayush")
    {
        const id=21;
        console.log(`Name:-${name}, Id:-${id}`);
    }
    // console.log(id);
}
// console.log(name);


