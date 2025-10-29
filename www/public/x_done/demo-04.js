// We want to change the text of all the <li> elements so that they end with
// an exclamation mark.
// How do we do that with a for..of loop? 🤔

// We want to change the style of all <p> elements so that they are in small caps.
// (Tip: you can do this with the proper font-variant CSS value.)
// How do we do that with a forEach loop and inline styles? 🤔

// We want to change the style of all <div> elements so that they now have
// the .bordered class.
// How do we do that with a for..of loop? 🤔

let liElems = document.querySelectorAll("li");
for (let elem of liElems) {
  elem.textContent = `${elem.textContent}!`;
}

let pElems = document.querySelectorAll("p");
pElems.forEach((elem) => {
  elem.style.fontVariant = "small-caps";
});

let divElems = document.querySelectorAll("div");
for (let elem of divElems) {
  elem.classList.add("bordered");
}
