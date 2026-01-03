/* 
   NAVBAR – STICKY & SCROLL */
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("sticky", window.scrollY > 50);
});

/* Smooth Scroll */
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId.startsWith("#")) {
      e.preventDefault();
      document.querySelector(targetId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

/* 
   PRODUCT IMAGE CAROUSEL
 */
const images = [
  "assets/Products/Perfume-P1.png",
  "assets/Products/Perfume-L1.jpg",
  "assets/Products/Perfume-L2.jpg",
  "assets/Products/Perfume-L3.jpg",
  "assets/Products/Perfume-L4.jpg",
  "assets/Products/Perfume-L5.jpg",
  "assets/Products/Perfume-L6.jpg",
  "assets/Products/Perfume-L7.jpg",
  "assets/Products/Perfume-L8.jpg",
];

let currentIndex = 0;
const mainImage = document.getElementById("mainImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const thumbs = document.querySelectorAll(".thumb");

function updateImage(index) {
  mainImage.src = images[index];
  thumbs.forEach((t) => t.classList.remove("active"));
  thumbs[index]?.classList.add("active");
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage(currentIndex);
});

thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    currentIndex = index;
    updateImage(currentIndex);
  });
});

/* 
   ACCORDION – COLLECTION
 */
const accordions = document.querySelectorAll(".accordion");

accordions.forEach((acc) => {
  const header = acc.querySelector(".accordion-header");
  const icon = acc.querySelector(".icon");

  header.addEventListener("click", () => {
    accordions.forEach((a) => {
      if (a !== acc) {
        a.classList.remove("active");
        a.querySelector(".icon").textContent = "+";
      }
    });

    acc.classList.toggle("active");
    icon.textContent = acc.classList.contains("active") ? "−" : "+";
  });
});

/*
   SHOP NOW BUTTON SCROLL
 */
document.querySelectorAll(".shop-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("Shop")?.scrollIntoView({
      behavior: "smooth",
    });
  });
});
/*
   MOBILE NAV TOGGLE – FIXED
*/
const hamburger = document.getElementById("hamburger");
const nav = document.querySelector(".nav");
const links = document.querySelectorAll(".nav-links a");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  nav.classList.toggle("active");
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    hamburger.classList.remove("active");
  });
});
