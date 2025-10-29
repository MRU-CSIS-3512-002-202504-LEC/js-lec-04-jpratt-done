const DOW_COLOUR_DICTIONARY = {
  Monday: "#f6114a",
  Tuesday: "#0aa0bf",
  Wednesday: "#f36e98",
  Thursday: "#78b177",
  Friday: "#9862a2",
  Saturday: "#f05006",
  Sunday: "#25998f",
};

function currentDayOfWeek() {
  let today = new Date();
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(today);
}

// First, change the span text like in demo-01.

let dowToday = currentDayOfWeek();

let targetSpanElem = document.querySelector("span");
targetSpanElem.textContent = dowToday;

// We want to change the background colour of the <h1> so that it is the colour
// from DOW_COLOUR_DICTIONARY associated with the current day of the week.
// How do we do that using inline styles? 🤔
// ⚠️ We can't dot notation to grab the colour out of the dictionary! Why not?

let targetH1Elem = document.querySelector("h1");
let colour = DOW_COLOUR_DICTIONARY[dowToday];
targetH1Elem.style.background = colour;
