// this keywords 
const user={
    name:"Ayush",
    id:21,
    msg:function(){
        console.log(`${this.name},Welcome Home`);
    }
}
user.msg();
user.name="Harsh";
user.msg();

// Arrow Keywords 
const display=(num1,num2)=>{
    return num1+num2;
}
console.log(display(3,5));

// or 
const display1=(num1,num2)=>(num1+num2);
console.log(display1(4,5));

// passing Object in arrow function 
const display2=()=>({name:"ayush",age:21})
console.log(display2());


