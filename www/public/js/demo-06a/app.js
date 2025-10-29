// How could we create a tag like this? <p>This <span>works!</span></p>
// Add it after the h1.

let pElem = document.createElement("p");
pElem.textContent = "This ";
let spanElem = document.createElement("span");
spanElem.textContent = "works!";

pElem.append(spanElem);

// Try it two different ways:
// - with append

document.querySelector("div").prepend(pElem);

// - with insertAdjacentElement

// document.querySelector("h1").insertAdjacentElement("afterend", pElem);
