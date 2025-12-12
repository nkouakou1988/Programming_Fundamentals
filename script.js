// Ask for customer name
var name = prompt("Enter customer name:");

// Ask for purchase amount
var purchaseAmount = Number(prompt("Enter the total amount spent today:"));

// Ask if loyal customer
var loyal = prompt("Is the customer a loyal customer? (yes/no)");

// Decide discount percent
var discountRate = 0;
if (purchaseAmount >= 200) {
    if (loyal === "yes") {
        discountRate = 0.30;  // 30%
    } else {
        discountRate = 0.10;  // 10%
    }
} else {
    if (loyal === "yes") {
        discountRate = 0.20;  // 20%
    } else {
        discountRate = 0.00;  // 0%
    }
}

// Show only the discount percent
var discountPercentText = (discountRate * 100) + "% discount";
document.getElementById("result").innerHTML = discountPercentText;
