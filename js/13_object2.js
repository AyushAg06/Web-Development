// singleton
const insta=new Object();
insta.id="AyushAg";
insta.name="Ayush";
insta.no="8967825186";
console.log(insta);

// object inside another object 
const name={
    id:"Ayush",
    fullname:{
        userfullname:{
            firstname:"Ayush",
            lastname:"Agarwala"
        }
    }
};
console.log(name.fullname);
console.log(name.fullname.userfullname.firstname);

// combine two objects 
const obj1={1:"a",2:"b"};
const obj2={3:"c",4:"d"};
const obj3=Object.assign({},obj1,obj2);
console.log(obj3);

const obj4={...obj1,...obj2};
console.log(obj4);

// print all keys and values 
console.log(Object.keys(insta));
console.log(Object.values(insta));
console.log(insta.hasOwnProperty("id"));





