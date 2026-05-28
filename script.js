let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push(name);
  total += price;
  document.getElementById('total').innerText = total;
}

function sendWhatsApp() {
  let msg = "Order: " + cart.join(", ") + " | Total: LKR " + total;
  window.open("https://wa.me/94770000000?text=" + encodeURIComponent(msg));
}

// Image Slider
let slides = ["images/slide1.jpg", "images/slide2.jpg"];
let i = 0;

setInterval(() => {
  i = (i + 1) % slides.length;
  let s = document.getElementById("slide");
  if (s) s.src = slides[i];
}, 3000);