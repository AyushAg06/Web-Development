// filter function 
const arr=[1,2,3,4,5,6];
const num1=arr.filter((val)=>{
    return val>=4;
})
console.log(num1);

const books=[
    {
        type:"book1",
        shelf:1,
        year:1999
    },
    {
        type:"book2",
        shelf:2,
        year:2000
    },
    {
        type:"book3",
        shelf:1,
        year:2001
    }
];
const userbooks=books.filter((val)=>{
    return val.shelf===1 && val.year===2001;
})
console.log(userbooks);
