// We want to log out the colour in the data attribute of the first <p>.
// How do we do that? 🤔

let pElem = document.querySelector("p");
let pColour = pElem.dataset.colour;
console.log(pColour);

// We want to change the colour in the data attribute of the first <p> to red.
// How do we do that? 🤔
// If we then open the page source for the page, what value will data-colour have?
pElem.dataset.colour = "red";

// We want to add a new data attribute called 'model-number' w/ a value of TL-241 to the <h1>.
// How do we do that? 🤔
// ⚠️ There's a gotcha here! What is it? (Hint: dashes. And square brackets won't help!)

document.querySelector("h1").dataset['model-number'] = "TL-241";

console.log("demo-02");
