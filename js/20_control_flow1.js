// if-else statement 
// const bal=1000;
// if(bal<500){
//     console.log("less than 500");
// }
// else if(bal<700)
// {
//     console.log("less thsn 700");
// }
// else{
//     console.log("more than 900");
// }

const loggedin=true;
const debitcard=true;
if(loggedin && debitcard)
{
    console.log(`Allowed to buy`);
}
if(loggedin || debitcard)
{
    console.log(`not allowed to buy`);
}