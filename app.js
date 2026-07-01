let units = prompt("Enter Units")
let bill = 0 

if(units >= 0 && units <= 100){
    bill = units * 10
}
 else if (units >= 101 && units <= 200){
    bill = units * 15
 }
else if (units >= 201 && units <= 300){
    bill = units * 20
}
else {
    bill = units * 25
}

console.log("Total Bill =" +bill)






