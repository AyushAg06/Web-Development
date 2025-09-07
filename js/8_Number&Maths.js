// -------------------------------Number---------------------------------------------- 
const score=234;
console.log(score);
const balance=new Number(500);
console.log(balance);
console.log(balance.toFixed(2));
const balance1=123.8966;
console.log(balance1.toPrecision(4));
console.log(balance1.toPrecision(3));
const hundred=1000000;
console.log(hundred.toLocaleString());
console.log(hundred.toLocaleString("en-UN"));

//---------------------------------Maths---------------------------------------------

console.log(Math);
console.log(Math.abs(-4));
console.log(Math.min(2,3,4,5));
console.log(Math.max(2,4,6,8));
console.log(Math.floor(4.5));
console.log(Math.ceil(4.3));
console.log(Math.round(4.5));
console.log(Math.random());
console.log(Math.random());

// Calculate the random values ranging between 10 to 20
const min=10;
const max=20;
console.log(Math.floor(Math.random()*(max-min+1)+min));



