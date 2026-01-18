
// 1. Scroll Shadow Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.navbar');
    header.style.boxShadow = window.scrollY > 10 ? '0 2px 10px rgba(0,0,0,0.1)' : 'none';
});

// 2. Search Box Ticker Animation
const list = document.getElementById('placeholder-list');
const searchInput = document.getElementById('main-search');
let currentIndex = 0;
const totalItems = 5;

setInterval(() => {
    currentIndex = (currentIndex + 1) % totalItems;
    list.style.transition = currentIndex === 0 ? 'none' : 'all 0.5s ease-in-out';
    list.style.transform = `translateY(-${currentIndex * 20}px)`;
}, 2500);

searchInput.addEventListener('input', (e) => {
    list.style.opacity = e.target.value.length > 0 ? '0' : '1';
});

// 3. Login and Dropdown Logic
const loginModal = document.getElementById('modalOverlay');

function openModal() { loginModal.style.display = 'flex'; }
function closeModal() { loginModal.style.display = 'none'; }

function showOtpStep() {
    const num = document.getElementById('mobileInput').value;
    if(num.length === 10) {
        document.getElementById('display-num').innerText = num;
        document.getElementById('step-mobile').style.display = 'none';
        document.getElementById('step-otp').style.display = 'block';
    } else {
        alert("Enter 10 digit number");
    }
}

function handleLogin() {
    const num = document.getElementById('mobileInput').value;
    const authSection = document.getElementById('auth-section');

    if (num.length === 10) {
        // Change "Login" to "Account" text with the Dropdown HTML
        authSection.innerHTML = `
            <div class="account-text" id="accountTrigger">Account <i class="ri-arrow-down-s-line"></i></div>
            <div class="profile-popup" id="accountPopup">
                <div class="avatar-circle"><i class="ri-user-smile-line"></i></div>
                <h3 style="font-size:16px; margin-bottom:5px;">My Account</h3>
                <div class="profile-info">
                    <div class="info-item">
                        <span class="info-label">Mobile</span>
                        <span class="info-value">+91 ${num}</span>
                    </div>
                </div>
                <button class="logout-btn" onclick="logout()">Logout</button>
            </div>
        `;

        const trigger = document.getElementById('accountTrigger');
        const popup = document.getElementById('accountPopup');

        // Toggle dropdown on click
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            popup.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            popup.classList.remove('active');
        });

        closeModal();
    }
}

function logout() {
    window.location.reload();
}

// OTP Input auto-focus
document.querySelectorAll('.otp-input').forEach((input, i, arr) => {
    input.addEventListener('keyup', (e) => {
        if (e.target.value.length === 1 && i < arr.length - 1) arr[i+1].focus();
    });
});
let cart={};
const cartBtn=document.getElementById("cartBtn");
const cartCount=document.getElementById("cartCount");
const cartModal=document.getElementById("cartModal");
const cartItems=document.getElementById("cartItems");
const cartTotal=document.getElementById("cartTotal");
const addressModal=document.getElementById("addressModal");
const paymentModal=document.getElementById("paymentModal");
const payAmount=document.getElementById("payAmount");
const thankYou=document.getElementById("thankYou");

document.addEventListener("click",e=>{
if(e.target.classList.contains("add-btn")){
const p=e.target.closest(".product");
const name=p.dataset.name;
cart[name]={price:Number(p.dataset.price),qty:1,img:p.dataset.img};
p.querySelector(".qty").innerText=1;
e.target.style.display="none";
p.querySelector(".qty-control").style.display="flex";
updateCart();
}
if(e.target.classList.contains("plus")){
const p=e.target.closest(".product");
const name=p.dataset.name;
cart[name].qty++;
p.querySelector(".qty").innerText=cart[name].qty;
updateCart();
}
if(e.target.classList.contains("minus")){
const p=e.target.closest(".product");
const name=p.dataset.name;
if(cart[name].qty>1){cart[name].qty--;p.querySelector(".qty").innerText=cart[name].qty;}
else{delete cart[name];p.querySelector(".qty-control").style.display="none";p.querySelector(".add-btn").style.display="block";}
updateCart();
}
});

function updateCart(){
let totalQty=0,totalPrice=0,html="";
for(let k in cart){
totalQty+=cart[k].qty;
totalPrice+=cart[k].qty*cart[k].price;
html+=`<div class="cart-item"><img src="${cart[k].img}"><div><b>${k}</b><br>Qty ${cart[k].qty} × ₹${cart[k].price}</div></div>`;
}
cartCount.innerText=totalQty;
cartTotal.innerText=totalPrice;
payAmount.innerText=totalPrice;
cartItems.innerHTML=html || "<p>Cart empty</p>";
}

cartBtn.onclick=()=>cartModal.style.display="flex";
document.getElementById("proceedBtn").onclick=()=>{cartModal.style.display="none";addressModal.style.display="flex";};
document.getElementById("payBtn").onclick=()=>{
addressModal.style.display="none";
paymentModal.style.display="flex";
};
document.getElementById("okBtn").onclick=()=>{
// Show thank you message
thankYou.style.display="block";

// Prepare PDF Bill
const billItemsEl=document.getElementById("billItems");
billItemsEl.innerHTML="";
let subTotal=0;
for(let k in cart){
let amt=cart[k].qty*cart[k].price;
subTotal+=amt;
billItemsEl.innerHTML+=`<tr><td>${k}</td><td>${cart[k].qty}</td><td>${cart[k].price}</td><td>${amt}</td></tr>`;
}
document.getElementById("billSubTotal").innerText=subTotal;
let gst=Math.round(subTotal*0.18);
document.getElementById("billGST").innerText=gst;
document.getElementById("billTotal").innerText=subTotal+gst;
document.getElementById("billAddress").innerText=
document.getElementById("addr").value+", "+
document.getElementById("landmark").value+", "+
document.getElementById("city").value+" - "+document.getElementById("pin").value;

// Generate PDF
html2pdf().from(document.getElementById("billTemplate")).save("Blinkit_Bill.pdf");

// Clear cart after payment
cart={};
updateCart();
setTimeout(()=>{paymentModal.style.display="none";thankYou.style.display="none";},5000);
};

