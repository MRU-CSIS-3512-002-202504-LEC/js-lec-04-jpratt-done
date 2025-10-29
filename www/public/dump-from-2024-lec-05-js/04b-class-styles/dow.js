function currentDayOfWeek() {
  let today = new Date();
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(today);
}

export { currentDayOfWeek };
