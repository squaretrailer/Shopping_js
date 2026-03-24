// Varibles for bookprice and T-shirts
const bookPrice = 15;
const tshirtPrice = 13;

//Variables for bookquantity and tshirtquantity
const booksQuantity = 2;
const tshirtQuantity = 5;

//Variables for taxrate
const taxRate = 0.08;

//Shipping fee
const shippingFee = 5;

//Calculation 
const booksSubtotal = bookPrice * booksQuantity;
const tshirtSubtotal = tshirtPrice * tshirtQuantity;
const subTotal = booksSubtotal + tshirtSubtotal;

//Calculate tax
const taxAmount = subTotal * taxRate;
const totalCost = subTotal + taxAmount + shippingFee;

// display all
console.log(totalCost);

// trial
let favoriteNumber = 10;
if (favoriteNumber >= 10) {
favoriteNumber = favoriteNumber + 10;
}
console.log(favoriteNumber);

//Voting
let age = 16;

if (age >= 18) {

  console.log("You are eligible to vote");

} else {

  console.log("You are not eligible to vote");

}

//Else If StateMent
let grade = 60;

if (grade >= 90) {

  console.log("Excellent!");

} else if (grade >= 80) {

  console.log("Very good!");

} else if (grade >= 70) {

  console.log("Good job!");

} else {

  console.log("You need to study more.");

}