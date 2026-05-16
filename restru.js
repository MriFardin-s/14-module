const age = 90;
const price = 500 ;
if (age < 12){
    console.log('you can eat free')
}

else if (age >= 60){
    // 50% dis
    const discount = price * 50 /100 ;
    const payAmount = price - discount;
    console.log(payAmount);
}
 
else {
    (age >= 50)
    console.log(price);
}
