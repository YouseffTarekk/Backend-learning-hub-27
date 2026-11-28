/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */
/*

 * The Pizza Delivery Tragedy:
 * Ahmed ordered a pepperoni pizza and waited 60 long minutes while starving.
 * After calculating the 100-pound bill, Khaled finally made Ahmed his first delivery stop.
 */
// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";




// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel = 10; // Number
let isPizzaHot = true; // Boolean
const deliveryAddress = "123K Pyramids Gardens"; // String
console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);
console.log(typeof deliveryAddress);





// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
const orderTotal = "85";
const TotalWithTip = Number(orderTotal)+15;
const FinalTotal = TotalWithTip + true;
console.log(FinalTotal);




// ==========================================
// 4️⃣ Basic Operators
// ==========================================
const totalBill = 85+15;
const minutesWaiting = 45+15;
console.log(minutesWaiting%2===0);




// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
console.log(2+3*4-1);
//Guess: 13
console.log((2+3)*(4-1));
//Guess: 15



// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if (isPizzaHot&& hungerLevel>7){
    console.log("OPEN THE DOOR AND SPRINT")
}
else if (hungerLevel>=5 && hungerLevel<=7){
    console.log("Walk, you have dignity")
}
else {
    console.log("Order sushi next time");
}
// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
// Expression: Produces a Value
console.log(hungerLevel > 5);

// Statement: Performs an Action
if (hungerLevel > 5){
    console.log("I really need this pizza!")
}
// Difference: An Expression produces a value, while a statement performs an action and does not produce a value on its own.


// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));



// ==========================================
// 9️⃣ Template Literals
// ==========================================
console.log(`${studentName} ordered a ${pizzaFlavor} pizza for ${totalBill} pounds and waited ${minutesWaiting} minutes.`);



// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
const toppings = ["Extra cheese","Olives","Mushroom"];
const order = {customer:studentName,flavor:pizzaFlavor,isDelivered:false}
order.isDelivered = true;
console.log(order);


// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
// Calculates the total pizza bill by adding the price and the tip
function calculateTotal(price,tip){
    return price + tip
}
console.log(calculateTotal(85,15))
const calculateTotalArrow= (price,tip) => price + tip;
console.log(calculateTotalArrow(85,15))

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
const stops = ["Ahmed","Sara","Mona","Tarek"];
for(let i=0; i<stops.length;i++){
    console.log(`Delivering to ${stops[i]}...`);
    if(stops[i]==="Ahmed"){
        break;
    }
}



// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

// I put both comments in their place


// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
