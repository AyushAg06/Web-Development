const user={
    name:"Ayush",
    email:"ayush@gmail.com",
    age:21,
    location:"Chandigarh",
    loginstatus:false,
    lastlogin:["Mon","Sat"]
};
console.log(user.email);
console.log(user["email"]);

// use symbol in objects
const mysym=Symbol("mysym");
const user1={
    [mysym]:"mykey1",
    email:"user@gmail.com"
};
console.log(user1[mysym]);

// change the values 
user.email="Radha@gmail.com";
console.log(user["email"]);

// freeze a Object 
Object.freeze(user1);
user1.email="radha@gmail.com";
console.log(user1);

// create a function with the Object 
user.greeting1=function()
{
    console.log("How are You");
}
console.log(user.greeting1());
user.greeting2=function()
{
    console.log(`How are you, ${this.name}`);
}
console.log(user.greeting2());




