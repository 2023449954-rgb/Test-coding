let cart = [];

/* ===== CART ===== */
function addToCart(name, price){
  cart.push({ name, price });
  updateCartCount();
}

function updateCartCount(){
  document.getElementById("cart-count").innerText = cart.length || "";
}

function openCart(){
  document.getElementById("cart-popup").style.display = "flex";

  let list = document.getElementById("cart-items");
  list.innerHTML = "";

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";

    let text = document.createElement("span");
    text.innerText = item.name + " - RM " + String(item.price).padStart(3,"0");

    let removeBtn = document.createElement("button");
    removeBtn.innerText = "×";
    removeBtn.style.background = "#E94560";
    removeBtn.style.color = "white";
    removeBtn.style.border = "none";
    removeBtn.style.borderRadius = "50%";
    removeBtn.style.width = "22px";
    removeBtn.style.height = "22px";
    removeBtn.style.cursor = "pointer";
    removeBtn.onclick = () => removeItem(index);

    li.appendChild(text);
    li.appendChild(removeBtn);
    list.appendChild(li);
  });

  document.getElementById("total-items").innerText = cart.length;

  // Show payment options if cart has items
  if(cart.length > 0){
    if(!document.getElementById("payment-options")){
      let payDiv = document.createElement("div");
      payDiv.id = "payment-options";
      payDiv.style.textAlign = "center";
      payDiv.style.marginTop = "15px";

      payDiv.innerHTML = `
        <h4 style="color:#1A1A2E; margin-bottom:10px;">Choose Payment Method</h4>

        <!-- QR Payment -->
        <div id="qr-payment" style="margin-bottom:10px;">
          <canvas id="qr-canvas" width="160" height="160" style="border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1); margin-bottom:10px;"></canvas>
          <button onclick="fakePayment()" style="background:#E94560; color:white; border:none; padding:8px 18px; cursor:pointer; border-radius:20px; font-weight:bold; margin-bottom:5px;">Pay via QR</button>
        </div>

        <!-- Bank Payment -->
        <button onclick="bankPayment()" style="background:#1A1A2E; color:white; border:none; padding:8px 18px; cursor:pointer; border-radius:20px; font-weight:bold; margin-bottom:5px;">Pay via Bank Transfer</button>

        <!-- Card Payment -->
        <button onclick="cardPayment()" style="background:#E15E30; color:white; border:none; padding:8px 18px; cursor:pointer; border-radius:20px; font-weight:bold;">Pay via Card</button>
      `;

      document.querySelector(".cart-box").appendChild(payDiv);
    }
    document.getElementById("payment-options").style.display = "block";
    generateQR();
  } else {
    if(document.getElementById("payment-options")){
      document.getElementById("payment-options").style.display = "none";
    }
  }
}

// Remove specific item
function removeItem(index){
  cart.splice(index, 1);
  updateCartCount();
  openCart(); // refresh cart list
}

function closeCart(){
  document.getElementById("cart-popup").style.display = "none";
}

/* ===== PAYMENTS ===== */
function fakePayment(){
  alert("QR Payment Successful!");
  cart = [];
  updateCartCount();
  closeCart();
}

function bankPayment(){
  alert("Bank Transfer Selected! Follow the instructions to pay.");
  cart = [];
  updateCartCount();
  closeCart();
}

function cardPayment(){
  alert("Card Payment Successful!");
  cart = [];
  updateCartCount();
  closeCart();
}

/* ===== QR GENERATOR (FAKE) ===== */
function generateQR(){
  let canvas = document.getElementById("qr-canvas");
  let ctx = canvas.getContext("2d");

  ctx.clearRect(0,0,160,160);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0,0,160,160);

  ctx.fillStyle = "#000";
  let size = 10;

  for(let y = 0; y < 16; y++){
    for(let x = 0; x < 16; x++){
      if(Math.random() > 0.5){
        ctx.fillRect(x * size, y * size, size, size);
      }
    }
  }
}

/* ===== LOGIN ===== */
function openAuth(){
  document.getElementById("auth-popup").style.display = "flex";
  document.getElementById("auth-popup").dataset.mode = "login";
}

function closeAuth(){
  document.getElementById("auth-popup").style.display = "none";
}

function switchAuth(){
  let popup = document.getElementById("auth-popup");
  popup.dataset.mode = popup.dataset.mode === "login" ? "create" : "login";
}

function login(){
  let user = document.getElementById("auth-username").value;
  if(!user) return alert("Enter username");
  localStorage.setItem("loggedUser", user);
  updateUserUI();
  closeAuth();
}

/* ===== USER ===== */
function updateUserUI(){
  let user = localStorage.getItem("loggedUser");
  if(user){
    document.getElementById("login-link").style.display = "none";
    document.getElementById("user-avatar").style.display = "flex";
    document.getElementById("avatar-letter").innerText =
      user.charAt(0).toUpperCase();
  }
}

function logout(){
  localStorage.removeItem("loggedUser");
  location.reload();
}

/* ===== INIT ===== */
window.onload = function(){
  updateUserUI();
  updateCartCount();
};

