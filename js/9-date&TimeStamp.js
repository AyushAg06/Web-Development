let mydate=new Date();
console.log(mydate);
console.log(mydate.toString());
console.log(mydate.toLocaleString());
console.log(mydate.toJSON())

let mydate1=new Date(2025,1,23);
console.log(mydate1.toDateString());
let mydate2=new Date(2025,1,23,12,32);
console.log(mydate2.toLocaleString());

let mydate3=new Date("2025-01-23")
console.log(mydate3.toLocaleString());
let mydate4=new Date("12-08-2025")
console.log(mydate4.toLocaleString());

let mydate5=Date.now();
console.log(mydate5);
console.log(mydate4.getTime());

// convert millisec to sec 
console.log(Math.floor(mydate4.getTime()/1000));

let mydate6=new Date();
console.log(mydate6.getTime());
console.log(mydate6.getDay());
console.log(mydate6.getMonth());
console.log(mydate6.getFullYear());





