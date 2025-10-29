// We want to change the text of all the <li> elements so that they end with
// an exclamation mark.
// How do we do that with a for..of loop? 🤔

let liElms = document.querySelectorAll("li");
for (let elem of liElms) {
  elem.textContent = `${elem.textContent}!!!`;
}

// We want to change the style of all <p> elements so that they are in small caps.
// (Tip: you can do this with the proper font-variant CSS value.)
// How do we do that with a forEach loop and inline styles? 🤔

document.querySelectorAll("p").forEach((elem) => {
  elem.style.fontVariant = "small-caps";
});

// We want to change the style of all <div> elements so that they now have
// the .bordered class.
// How do we do that with a for..of loop? 🤔
