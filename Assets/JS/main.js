// Loader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const content = document.querySelector(".content");

  preloader.style.display = "none";
  content.style.display = "block";
});

// Scroll card
const slider = document.querySelector(".cards");
const prevBtn = document.querySelector(".btn.croll");
const nextBtn = document.querySelector(".btn.next");

prevBtn.addEventListener("click", () => {
  slider.scrollBy({ left: -260, behavior: "smooth" });
});

nextBtn.addEventListener("click", () => {
  slider.scrollBy({ left: 260, behavior: "smooth" });
});

// Scroll Suggest
const suggest = document.querySelector(".suggest-cards");
const prevBtns = document.querySelector(".btns.croll");
const nextBtns = document.querySelector(".btns.next");

prevBtns.addEventListener("click", () => {
  suggest.scrollBy({ left: -340, behavior: "smooth" });
});

nextBtns.addEventListener("click", () => {
  suggest.scrollBy({ left: 340, behavior: "smooth" });
});



// Hamburger Menu Toggle
const hamburger = document.createElement('div');
hamburger.className = 'hamburger';
hamburger.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
`;

// Thêm hamburger vào navbar
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');
navbar.appendChild(hamburger);

// Toggle menu
hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Đóng menu khi click ra ngoài
document.addEventListener('click', function(event) {
    if (!navbar.contains(event.target)) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Xử lý preloader
window.addEventListener('load', function() {
    setTimeout(function() {
        document.getElementById('preloader').style.display = 'none';
        document.querySelector('.content').style.display = 'block';
    }, 1000);
});

// Xử lý slider navigation
document.querySelector('.btn.next').addEventListener('click', function() {
    document.querySelector('.cards').scrollBy({ left: 300, behavior: 'smooth' });
});

document.querySelector('.btn.croll').addEventListener('click', function() {
    document.querySelector('.cards').scrollBy({ left: -300, behavior: 'smooth' });
});

document.querySelector('.btns.next').addEventListener('click', function() {
    document.querySelector('.suggest-cards').scrollBy({ left: 300, behavior: 'smooth' });
});

document.querySelector('.btns.croll').addEventListener('click', function() {
    document.querySelector('.suggest-cards').scrollBy({ left: -300, behavior: 'smooth' });
});