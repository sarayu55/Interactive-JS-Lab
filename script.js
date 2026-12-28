// ===== VARIABLES =====
var canteenName = "Campus Canteen"; // var - function/global scoped
let cartCount = 0;                  // let - block scoped, can change
const GST_RATE = 5;                 // const - cannot reassign
const DISCOUNT_RATE = 10;
let cart = []; // {id,name,price,qty}
let customerName = "Guest";
let billChart = null; // Chart.js instance

// Menu Data
const menu = [
  {id:1, name:"Veg Fried Rice", price:80, emoji:"🍚"},
  {id:2, name:"Chicken Biryani", price:150, emoji:"🍗"},
  {id:3, name:"Masala Dosa", price:60, emoji:"🥞"},
  {id:4, name:"Sandwich", price:50, emoji:"🥪"},
  {id:5, name:"Fresh Juice", price:40, emoji:"🧃"},
];

// ===== LIBRARY HELPER: Animate.css =====
function animateElement(el, animationName) {
  if (!el || typeof el.classList === "undefined") return;
  const fullClass = `animate__${animationName}`;
  el.classList.remove("animate__animated", fullClass);
  void el.offsetWidth; // reflow trigger
  el.classList.add("animate__animated", fullClass);
  el.addEventListener("animationend", () => {
    el.classList.remove("animate__animated", fullClass);
  }, { once: true });
}

// ===== LIBRARY HELPER: Chart.js =====
function initOrUpdateChart(total, gst, discount, finalBill) {
  const canvas = document.getElementById("billChart");
  if (!canvas || typeof Chart === "undefined") return;

  const labels = cart.length
    ? [...cart.map(item => item.name), "GST (5%)", "Discount", "Final Bill"]
    : ["Total", "GST (5%)", "Discount", "Final Bill"];

  const values = cart.length
    ? [
        ...cart.map(item => calculateTotal(item.price, item.qty)),
        Number(gst.toFixed(2)),
        Number(discount.toFixed(2)),
        Number(finalBill.toFixed(2))
      ]
    : [total, Number(gst.toFixed(2)), Number(discount.toFixed(2)), Number(finalBill.toFixed(2))];

  if (!billChart) {
    billChart = new Chart(canvas.getContext("2d"), {
      type: "bar",
      data: {
        labels,
        datasets: [{
          label: "Amount (₹)",
          data: values,
          backgroundColor: "#0284c7",
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  } else {
    billChart.data.labels = labels;
    billChart.data.datasets[0].data = values;
    billChart.update();
  }
}

// ===== IIFE - Runs on load =====
(function(){
  console.log("Canteen Application Initialized (Extension)");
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
  const outEl = document.getElementById("scopeOutput");
  outEl.innerHTML = output;
  animateElement(outEl, "fadeIn");
  console.log("Scope Explored", canteenName, GST_RATE);
}

// ===== MODULE 2: FUNCTIONS =====
function calculateTotal(price, quantity){
  return price * quantity;
}
const calculateGST = function(amount){
  return (amount * GST_RATE) / 100;
};
const calculateDiscount = (amount) => amount > 200 ? (amount * DISCOUNT_RATE)/100 : 0;
function welcome(){
  console.log("Welcome to RGUKT Canteen");
  return "Welcome to RGUKT Canteen";
}
function addToCartDemo(item, quantity){
  return `${quantity} x ${item} added`;
}
function testFunctions(){
  let r1 = calculateTotal(100,2);
  let r2 = calculateGST(200);
  let r3 = calculateDiscount(300);
  let r4 = welcome();
  let r5 = addToCartDemo("Biryani",2);
  const outEl = document.getElementById("functionOutput");
  outEl.innerHTML =
    `Declaration calculateTotal(100,2)= ₹${r1}<br>
     Expression GST on 200 = ₹${r2}<br>
     Arrow Discount on 300 = ₹${r3}<br>
     No-Param: ${r4}<br>With-Param: ${r5}`;
  animateElement(outEl, "pulse");
  console.log(r1,r2,r3,r4,r5);
}

// ===== MODULE 3 & 4: EVENTS =====
function showMessage(){
  const msgEl = document.getElementById("inlineMsg");
  msgEl.innerText = "Hello! Inline onclick worked 🎉";
  animateElement(msgEl, "bounceIn");
}
function testMouseEvents(){
  if (typeof Swal !== "undefined") {
    Swal.fire({
      icon: "info",
      title: "Mouse Events",
      text: "Try Click, Double-Click, MouseOver, and MouseOut on the yellow box!"
    });
  } else {
    alert("Mouse Events: Click, Double-Click, MouseOver, MouseOut - Try on yellow box!");
  }
}

document.addEventListener("DOMContentLoaded", function(){
  console.log("Page is ready - DOMContentLoaded");
  displayMenu(menu);
  updateCart();

  // Mouse Events
  const box = document.getElementById("mouseBox");
  box.addEventListener("mouseover", ()=> document.getElementById("mouseOutput").innerText = "Mouse Over: Entered box");
  box.addEventListener("mouseout", ()=> document.getElementById("mouseOutput").innerText = "Mouse Out: Left box");
  box.addEventListener("click", ()=> {
    document.getElementById("mouseOutput").innerText = "Click Event Fired!";
    animateElement(box, "rubberBand");
  });
  box.addEventListener("dblclick", ()=> document.getElementById("mouseOutput").innerText = "Double Click Event Fired!");

  // Keyboard Events
  document.getElementById("keyInput").addEventListener("keydown", (e)=>{
    document.getElementById("keyOutput").innerText = "Key pressed: " + e.key;
    console.log("KeyDown:", e.key);
  });

  // Form Events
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
    const orderMsg = document.getElementById("orderMsg");
    orderMsg.innerText = `Cart updated! Total items: ${e.detail.count}`;
    animateElement(orderMsg, "flash");
  });
});

window.addEventListener("load", ()=> console.log("Window Loaded"));
window.addEventListener("resize", ()=> console.log("Window Resized"));
window.addEventListener("scroll", ()=>{
  document.getElementById("backTop").style.display = window.scrollY > 300 ? "block" : "none";
});

// Event Triggers
function autoTrigger(){
  document.getElementById("triggerBtn").click();
  document.getElementById("triggerOutput").innerText += " | Auto click() Triggered!";
}
function fireCustomEvent(){
  let event = new CustomEvent("cartUpdated", {detail:{count: cartCount}});
  document.dispatchEvent(event);
  document.getElementById("triggerOutput").innerText = "Custom Event 'cartUpdated' Fired! Check Console.";
}

// ===== MODULE 5: POPUPS (SweetAlert2 with native fallback) =====
function showAlert(){
  if (typeof Swal !== "undefined") {
    Swal.fire({ icon: "success", title: "Order Alert", text: "Order Placed Successfully! 🎉" });
  } else {
    alert("Order Placed Successfully! 🎉");
  }
}

async function confirmOrderDemo(){
  let ok = false;
  if (typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "Confirm Order?",
      text: "Do you want to place this order?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, confirm"
    });
    ok = res.isConfirmed;
  } else {
    ok = confirm("Do you want to place this order?");
  }
  document.getElementById("popupOutput").innerText = ok ? "Confirmed ✅" : "Cancelled ❌";
}

async function askCustomerName(){
  let name = null;
  if (typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "Enter your name",
      input: "text",
      inputValue: "Ramya",
      showCancelButton: true
    });
    name = res.isConfirmed ? res.value : null;
  } else {
    name = prompt("Enter your name:", "Ramya");
  }
  if(name){
    customerName = name;
    document.getElementById("customerNameDisplay").innerText = name;
    document.getElementById("popupOutput").innerText = "Hello, " + name;
  }
}

// ===== MINI APP: MENU & CART =====
function displayMenu(items){
  document.getElementById("menuContainer").innerHTML = items.map(item => `
    <div class="card animate__animated animate__fadeIn">
      <div style="font-size:40px">${item.emoji}</div>
      <h3>${item.name}</h3><p>₹${item.price}</p>
      <button onclick="addToCart(${item.id}, this)">Add to Cart</button>
    </div>`).join("");
}

function addToCart(id, btnEl){
  let item = menu.find(i => i.id === id);
  let found = cart.find(i => i.id === id);
  if(found) found.qty++;
  else cart.push({...item, qty:1});
  cartCount++;
  if (btnEl) animateElement(btnEl.closest(".card"), "pulse");
  updateCart();
  document.dispatchEvent(new CustomEvent("cartUpdated", {detail:{count: cartCount}}));
}

function changeQty(id, delta){
  let item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(i => i.id !== id);
  cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  updateCart();
}

function removeItem(id){
  cart = cart.filter(i => i.id !== id);
  cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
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
  initOrUpdateChart(total, gst, discount, final);
}

async function placeOrder(){
  if(cart.length === 0){
    if (typeof Swal !== "undefined") Swal.fire("Cart is empty", "Add items first.", "warning");
    else alert("Cart is empty! Add items first.");
    return;
  }
  const finalBillText = document.getElementById("finalBill").innerText;
  let confirmed = false;

  if (typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "Confirm your order?",
      text: `Total: ₹${finalBillText}`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Place Order"
    });
    confirmed = res.isConfirmed;
  } else {
    confirmed = confirm("Confirm your order? Total: ₹" + finalBillText);
  }
  if(!confirmed) return;

  let name = customerName;
  if (typeof Swal !== "undefined") {
    const nameRes = await Swal.fire({
      title: "Enter your name for order",
      input: "text",
      inputValue: customerName,
      showCancelButton: true
    });
    if (!nameRes.isConfirmed || !nameRes.value) return;
    name = nameRes.value;
  } else {
    name = prompt("Enter your name for order:", customerName);
    if(!name) return;
  }

  customerName = name;
  document.getElementById("customerNameDisplay").innerText = name;
  if (typeof Swal !== "undefined") {
    await Swal.fire("Thank you!", `${name}, Order Placed Successfully! Final Bill: ₹${finalBillText}`, "success");
  } else {
    alert(`Thank you ${name}! Order Placed Successfully! Final Bill: ₹${finalBillText}`);
  }
  const orderMsg = document.getElementById("orderMsg");
  orderMsg.innerText = `Order placed for ${name} ✅`;
  animateElement(orderMsg, "tada");
  cart = []; cartCount = 0; updateCart();
}