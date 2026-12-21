// ===== VARIABLES =====
var canteenName = "Campus Canteen"; // var - function/global scoped
let cartCount = 0;                  // let - block scoped, can change
const GST_RATE = 5;                 // const - cannot reassign
const DISCOUNT_RATE = 10;
let cart = []; // {id,name,price,qty}
let customerName = "Guest";

// Menu Data
const menu = [
  {id:1, name:"Veg Fried Rice", price:80, emoji:"🍚"},
  {id:2, name:"Chicken Biryani", price:150, emoji:"🍗"},
  {id:3, name:"Masala Dosa", price:60, emoji:"🥞"},
  {id:4, name:"Sandwich", price:50, emoji:"🥪"},
  {id:5, name:"Fresh Juice", price:40, emoji:"🧃"},
];

// ===== IIFE - Runs on load =====
(function(){
  console.log("Canteen Application Initialized");
})();

// ===== MODULE 1: SCOPE =====
var globalVar = "I am Global (var)";
function exploreScope(){
  var functionVar = "I am Function Scoped (var)";
  let output = `Canteen: ${canteenName} | GST: ${GST_RATE}%<br>`;
  output += `Global var: ${globalVar}<br>Function var: ${functionVar}<br>`;
  if(true){
    let blockLet = "I am Block Scoped (let)";
    const blockConst = "I am Block Scoped (const)";
    output += `Inside Block: ${blockLet} | ${blockConst}<br>`;
    console.log(blockLet, blockConst);
  }
  // console.log(blockLet); // Error - block scoped, uncomment to see error
  document.getElementById("scopeOutput").innerHTML = output;
  console.log("Scope Explored", canteenName, GST_RATE);
}

// ===== MODULE 2: FUNCTIONS =====
// A. Function Declaration
function calculateTotal(price, quantity){
  return price * quantity;
}
// B. Function Expression - GST
const calculateGST = function(amount){
  return (amount * GST_RATE) / 100;
};
// C. Arrow Function - Discount
const calculateDiscount = (amount) => amount > 200 ? (amount * DISCOUNT_RATE)/100 : 0;
// D. Function without Parameters
function welcome(){
  console.log("Welcome to RGUKT Canteen");
  return "Welcome to RGUKT Canteen";
}
// E. Function with Parameters + Return
function addToCartDemo(item, quantity){
  return `${quantity} x ${item} added`;
}
function testFunctions(){
  let r1 = calculateTotal(100,2);
  let r2 = calculateGST(200);
  let r3 = calculateDiscount(300);
  let r4 = welcome();
  let r5 = addToCartDemo("Biryani",2);
  document.getElementById("functionOutput").innerHTML =
    `Declaration calculateTotal(100,2)= ₹${r1}<br>
     Expression GST on 200 = ₹${r2}<br>
     Arrow Discount on 300 = ₹${r3}<br>
     No-Param: ${r4}<br>With-Param: ${r5}`;
  console.log(r1,r2,r3,r4,r5);
}

// ===== MODULE 3 & 4: EVENTS =====
function showMessage(){ // Inline Event
  document.getElementById("inlineMsg").innerText = "Hello! Inline onclick worked 🎉";
}
function testMouseEvents(){
  alert("Mouse Events: Click, Double-Click, MouseOver, MouseOut - Try on yellow box!");
}
document.addEventListener("DOMContentLoaded", function(){
  console.log("Page is ready - DOMContentLoaded");
  displayMenu(menu);
  updateCart();

  // Mouse Events
  const box = document.getElementById("mouseBox");
  box.addEventListener("mouseover", ()=> document.getElementById("mouseOutput").innerText = "Mouse Over: Entered box");
  box.addEventListener("mouseout", ()=> document.getElementById("mouseOutput").innerText = "Mouse Out: Left box");
  box.addEventListener("click", ()=> document.getElementById("mouseOutput").innerText = "Click Event Fired!");
  box.addEventListener("dblclick", ()=> document.getElementById("mouseOutput").innerText = "Double Click Event Fired!");

  // Keyboard Events
  document.getElementById("keyInput").addEventListener("keydown", (e)=>{
    document.getElementById("keyOutput").innerText = "Key pressed: " + e.key;
    console.log("KeyDown:", e.key);
  });

  // Form Events - focus, blur, submit
  const nameInput = document.getElementById("nameInput");
  nameInput.addEventListener("focus", ()=> document.getElementById("formOutput").innerText = "Focus: Typing name...");
  nameInput.addEventListener("blur", ()=> document.getElementById("formOutput").innerText = "Blur: Left name field");
  document.getElementById("orderForm").addEventListener("submit", (e)=>{
    e.preventDefault();
    document.getElementById("formOutput").innerText = "Form Submitted! Name: " + nameInput.value;
  });

  // Search - input event
  document.getElementById("searchInput").addEventListener("input", function(){
    let q = this.value.toLowerCase();
    let filtered = menu.filter(item => item.name.toLowerCase().includes(q));
    displayMenu(filtered);
  });

  // Quantity - change event
  document.getElementById("quantity").addEventListener("change", function(){
    console.log("Quantity changed to:", this.value);
  });

  // addEventListener
  document.getElementById("triggerBtn").addEventListener("click", ()=>{
    document.getElementById("triggerOutput").innerText = "addEventListener Click Worked!";
  });

  // DOM Property
  document.getElementById("domPropBtn").onclick = function(){
    document.getElementById("triggerOutput").innerText = "DOM Property onclick Worked!";
  };

  // Custom Event - Cart Update
  document.addEventListener("cartUpdated", (e)=>{
    console.log("Custom Event: Cart Updated", e.detail);
    document.getElementById("orderMsg").innerText = `Cart updated! Total items: ${e.detail.count}`;
  });
});

window.addEventListener("load", ()=> console.log("Window Loaded"));
window.addEventListener("resize", ()=> console.log("Window Resized"));
window.addEventListener("scroll", ()=>{
  document.getElementById("backTop").style.display = window.scrollY > 300 ? "block" : "none";
});

// Event Triggers
function autoTrigger(){
  // Programmatically trigger click()
  document.getElementById("triggerBtn").click();
  document.getElementById("triggerOutput").innerText += " | Auto click() Triggered!";
}
function fireCustomEvent(){
  let event = new CustomEvent("cartUpdated", {detail:{count: cartCount}});
  document.dispatchEvent(event);
  document.getElementById("triggerOutput").innerText = "Custom Event 'cartUpdated' Fired! Check Console.";
}

// ===== MODULE 5: POPUPS =====
function showAlert(){ alert("Order Placed Successfully! 🎉"); }
function confirmOrderDemo(){
  let ok = confirm("Do you want to place this order?");
  document.getElementById("popupOutput").innerText = ok ? "Confirmed ✅" : "Cancelled ❌";
}
function askCustomerName(){
  let name = prompt("Enter your name:", "Ramya");
  if(name){
    customerName = name;
    document.getElementById("customerNameDisplay").innerText = name;
    document.getElementById("popupOutput").innerText = "Hello, " + name;
  }
}

// ===== MINI APP: MENU & CART =====
function displayMenu(items){
  document.getElementById("menuContainer").innerHTML = items.map(item => `
    <div class="card">
      <div style="font-size:40px">${item.emoji}</div>
      <h3>${item.name}</h3><p>₹${item.price}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    </div>`).join("");
}
function addToCart(id){
  let item = menu.find(i => i.id === id);
  let found = cart.find(i => i.id === id);
  if(found) found.qty++;
  else cart.push({...item, qty:1});
  cartCount++;
  updateCart();
  // Fire Custom Event
  document.dispatchEvent(new CustomEvent("cartUpdated", {detail:{count: cartCount}}));
}
function changeQty(id, delta){
  let item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}
function removeItem(id){
  cart = cart.filter(i => i.id !== id);
  updateCart();
}
function updateCart(){
  let body = document.getElementById("cartBody");
  body.innerHTML = cart.map(item => `
    <tr>
      <td>${item.name}</td><td>₹${item.price}</td>
      <td><button onclick="changeQty(${item.id},-1)">-</button> ${item.qty} <button onclick="changeQty(${item.id},1)">+</button></td>
      <td>₹${calculateTotal(item.price, item.qty)}</td>
      <td><button onclick="removeItem(${item.id})">Remove</button></td>
    </tr>`).join("");
  document.getElementById("emptyCart").style.display = cart.length ? "none" : "block";
  let total = cart.reduce((sum,i)=> sum + calculateTotal(i.price,i.qty),0);
  let gst = calculateGST(total);
  let discount = calculateDiscount(total);
  let final = total + gst - discount;
  document.getElementById("total").innerText = total;
  document.getElementById("gst").innerText = gst.toFixed(2);
  document.getElementById("discount").innerText = discount.toFixed(2);
  document.getElementById("finalBill").innerText = final.toFixed(2);
}
function placeOrder(){
  if(cart.length === 0){ alert("Cart is empty! Add items first."); return; }
  if(!confirm("Confirm your order? Total: ₹" + document.getElementById("finalBill").innerText)) return;
  let name = prompt("Enter your name for order:", customerName);
  if(!name) return;
  customerName = name;
  document.getElementById("customerNameDisplay").innerText = name;
  alert(`Thank you ${name}! Order Placed Successfully! Final Bill: ₹${document.getElementById("finalBill").innerText}`);
  document.getElementById("orderMsg").innerText = `Order placed for ${name} ✅`;
  cart = []; cartCount = 0; updateCart();
}