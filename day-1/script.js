console.log("Welcome to Online Shopping platform");
const storeName = "VK Products";
var customerName = "Ajay Kumar";
const taxRate = 18;
let isPremiumCustomer = true;

console.log("Store Name : " + storeName);
console.log("CustomerName : " + customerName);
console.log("taXRate : " + taxRate);
//----------------------------------------------------
// stage-2
const laptop = {
  name: "hp",
  price: 40000,
  quantity: 2,
  availability: true,
};
const mouse = {
  name: "mouse",
  price: 1000,
  quantity: 4,
  availability: true,
};
const keyboard = {
  name: "Keyboard",
  price: 2500,
  quantity: 3,
  availability: true,
};

const cart = [laptop, mouse, keyboard];

console.log("cart : " + cart);
console.log("Laptop : " + laptop);
console.log("Mouse : " + laptop);
console.log("Keyboard : " + keyboard);

let subTotal = 0;

for (product of cart) {
  console.log(product.price, product.quantity);

  subTotal += product.price * product.quantity;

  // console.log("SUbTotal : " + subTotal);
}
console.log("subTOtal : " + subTotal);
//--------------------------------------------------------------

// stage 3

const discountRate = 10;

let discount = 0;
if (isPremiumCustomer && subTotal >= 50000) {
  discount += (subTotal * discountRate) / 100;
} else {
  discount = 0;
}
console.log("DIscount : " + discount);

//stage-4

let taxableAmounbt = subTotal - discount;

console.log("taxableAmount : " + taxableAmounbt);

let tax = (taxableAmounbt * taxRate) / 100;
console.log("Tax : " + tax);

// stage -5

let finalAmount = taxableAmounbt + tax;

const discountMessage = discount > 0 ? "Discount Applied..! " : "No Discount";

console.log("FinalAmount : " + finalAmount);
console.log("Discount Message : " + discountMessage);
// stage 7 function scope

function subTotalCart(cart) {
  let total = 0;

  for (item of cart) {
    total += item.price * item.quantity;
  }
  return total;
}

console.log(" SubTotal : ", subTotalCart(cart));
console.log("Order is being processed...");
setTimeout(function () {
  console.log("Order confirmed successfully..");
}, 2000);
console.log("THank you for shopping with us..!");

