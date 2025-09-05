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

    if (choice === "1"){
        console.log("Hello");
    } else if (choice === "2"){
        console.log("Factorial");
    }else if (choice === "3"){
    console.log ("Exit")
    }else{
        console.log("Invalid choice. Please try again!");
    }

    }

        
)


