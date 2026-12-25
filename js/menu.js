/*
Shows menu's left and right navigator button based on necessity.
*/

const menu = document.querySelector("header .section-2 nav ul")
const leftBtn = document.querySelector("header .section-2 nav .left");
const rightBtn = document.querySelector("header .section-2 nav .right");

function updateArrows() {

    // Left arrow
    leftBtn.classList.toggle("hidden", menu.scrollLeft <= 0);

    // Right arrow
    rightBtn.classList.toggle(
        "hidden",
        menu.scrollLeft + menu.clientWidth >= menu.scrollWidth - 1
    );
}

// Scroll menu
function scrollMenu(amount) {
    menu.scrollBy({
        left: amount,
        behavior: "smooth"
    });
}

// Update when scrolling
menu.addEventListener("scroll", updateArrows);

// Update when page loads
window.addEventListener("load", updateArrows);

// Update when window resizes
window.addEventListener("resize", updateArrows);