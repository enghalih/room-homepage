# Frontend Mentor - Room homepage solution

This is a solution to the [Room homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/room-homepage-BtdBY_ENq).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Navigate the slider using either their mouse/trackpad or keyboard

### Screenshot

![](./image.png)

### Links

[Live Site URL](https://enghalih.github.io/room-homepage)

## My process

### Built with

- Semantic HTML5 markup
- SCSS/Sass (Custom Mixins and Variables)
- CSS Grid (for complex asymmetric layouts)
- Mobile-first workflow
- Vanilla JavaScript (Data-driven approach)
- VS Code Snippets for rapid development

### What I learned

This project pushed me to improve my efficiency. I focused on writing clean code quickly by utilizing VS Code snippets and maintaining a strict SCSS structure.

I also implemented a data-driven slider where all content (images and text) is stored as an array of objects in JavaScript. This makes the code much more maintainable than hardcoding every slide in HTML.

```js
const slides = [
  {
    imageDesktop: "./images/desktop-image-hero-1.jpg",
    image: "./images/mobile-image-hero-1.jpg",
    alt: "White chairs and a wooden table with a bonsai tree",
    title: "Discover innovative ways to decorate",
    description: `We provide unmatched quality...`,
    link: "#",
  },
  // Other datas
]

function next() {
  currentSlide += 1;
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }
  updateSlide(currentSlide);
}
```

Ensuring full keyboard accessibility was another priority. I implemented event listeners to allow users to navigate the slider using arrow keys.

```js
document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    next();
  }
  if (event.key === "ArrowLeft") {
    prev();
  }
});
```

### Continued development

I want to explore more advanced state management in Vanilla JS to handle UI updates even more cleanly. Additionally, I plan to continue refining my AI-assisted workflow to balance speed with deep understanding.

### AI Collaboration

For this project, I used the **Windsurf AI IDE**. To ensure the AI understood my coding style, I configured specific prompts in an `AGENTS.md` file, providing details about my custom SCSS variables and mixins. This allowed the AI to generate code that was perfectly consistent with my existing architecture.

## Author

- Frontend Mentor - [@enghalih](https://www.frontendmentor.io/profile/enghalih)
- Github - [@enghalih](https://github.com/enghalih)
- Linkedin - [Wenning Ghalih](https://www.linkedin.com/in/enghalih/)
