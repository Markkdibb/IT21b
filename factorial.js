const readline=require ("readline");

const rl  = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

console.log("----------------");
console.log(" Factorial Application");
console.log(" Exit application");
console.log("----------------");

rl.question( "Enter your choice (1-3): " ,choice=>{
    console.log(choice);
})


