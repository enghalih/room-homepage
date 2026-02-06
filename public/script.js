const navToggle = document.getElementById("nav-toggle");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");

const slides = [
  {
    imageDesktop: "./images/desktop-image-hero-1.jpg",
    image: "./images/mobile-image-hero-1.jpg",
    alt: "White chairs and a wooden table with a bonsai tree",
    title: "Discover innovative ways to decorate",
    description: `We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.`,
    link: "#",
  },
  {
    imageDesktop: "./images/desktop-image-hero-2.jpg",
    image: "./images/mobile-image-hero-2.jpg",
    alt: "Many yellow and white chairs",
    title: "We are available all across the globe",
    description: `With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.`,
    link: "#",
  },
  {
    imageDesktop: "./images/desktop-image-hero-3.jpg",
    image: "./images/mobile-image-hero-3.jpg",
    alt: "black chair and background",
    title: "Manufactured with the best materials",
    description: `Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.`,
    link: "#",
  },
];

let currentSlide = 0;

nextButton?.addEventListener("click", next);
prevButton?.addEventListener("click", prev);

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    next()
  }
  if (event.key === "ArrowLeft") {
    prev()
  }
});

function next() {
  currentSlide += 1;
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }
  updateSlide(currentSlide);
}

function prev() {
  currentSlide -= 1;
  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }
  updateSlide(currentSlide);
}

navToggle?.addEventListener("click", (e) => {
  navToggle.setAttribute(
    "aria-expanded",
    navToggle.getAttribute("aria-expanded") === "false" ? "true" : "false",
  );
});

function updateSlide() {
  const hero = document.getElementById("hero-slide");

  if (window.matchMedia("(min-width: 48rem)").matches) {
    hero.querySelector(".hero__img").src = slides[currentSlide].imageDesktop;
  } else {
    hero.querySelector(".hero__img").src = slides[currentSlide].image;
  }
  hero.querySelector(".hero__img").alt = slides[currentSlide].alt;
  hero.querySelector(".hero__title").textContent = slides[currentSlide].title;
  hero.querySelector(".hero__description").textContent =
    slides[currentSlide].description;
  hero.querySelector(".hero__cta").href = slides[currentSlide].link;
}

updateSlide();
