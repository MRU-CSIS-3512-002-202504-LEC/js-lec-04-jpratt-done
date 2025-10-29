// We create the outer div element. This is the element we'll be appending
// after the h1.
let divElem = document.createElement("div");
// How do we add the game-tile class to this divElem? 🤔
divElem.classList.add("game-tile");

// Here's the h2 - our div's first child.
let h2Elem = document.createElement("h2");
// How do we add the bgg-id 35677 and text "Le Havre" to this h2? 🤔
h2Elem.dataset.bggId = "35677";
h2Elem.textContent = "Le Havre";

// Here's the img element from the slides - our div's second child.
let imgElem = document.createElement("img");
imgElem.setAttribute("src", "/images/le-havre-small.jpg");
// Alternatively, imgElem.src = "/images/le-havre-small.jpg";
imgElem.alt = "Le Havre";
// Alternatively, imgElem.setAttribute("alt", "Le Havre");

// We append the h2 and img to the parent div. Order matters!
divElem.append(h2Elem);
divElem.append(imgElem);
// Could we do this with just one append? 🤔 That's NOTE a rhetorical question.

// Finally, we want to append our div after the h1. How? 🤔
document.querySelector("h1").append(divElem);
