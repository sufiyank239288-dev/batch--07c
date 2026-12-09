
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile Navigation
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Add to Cart Demo
let cart = [];

document.querySelectorAll(".add-cart").forEach((button, index) => {

    button.addEventListener("click", () => {

        const product = button.closest(".product-card");
        const name = product.querySelector("h3").textContent;
        const price = product.querySelector(".product-details p").textContent;

        cart.push({ name, price });

        button.textContent = "ADDED ✓";

        setTimeout(() => {
            button.textContent = "ADD TO CART +";
        }, 1500);

        console.log("Your Cart:", cart);

        alert(name + " added to your cart!");
    });

});

// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Thank you for contacting HYPE! We will contact you soon.");

    contactForm.reset();

});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".category-card, .product-card, .service-content, .about, .contact"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});
