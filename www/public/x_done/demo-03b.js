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
// How do we do that if we want to add a css class? 🤔

let dowClassName = dowToday.toLowerCase();

document.querySelector("h1").classList.add(dowClassName);
