function currentDayOfWeek() {
  let today = new Date();
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(today);
}

// Let's add the dow to the text to the #current-day <span>.
// How do we do that? 🤔

let spanElem = document.querySelector("#current-day");
spanElem.textContent = currentDayOfWeek();