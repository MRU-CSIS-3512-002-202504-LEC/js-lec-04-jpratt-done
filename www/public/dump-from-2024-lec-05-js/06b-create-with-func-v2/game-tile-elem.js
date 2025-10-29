function gameTileElement(game) {
  let divElem = document.createElement("div");
  divElem.classList.add("game-tile");

  let h2Elem = document.createElement("h2");
  h2Elem.dataset.bggId = game.bggId;
  h2Elem.textContent = game.name;

  // Here's the img element from the slides.
  let imgElem = document.createElement("img");
  imgElem.src = game.imgPath;
  imgElem.alt = game.name;

  divElem.append(h2Elem, imgElem);

  return divElem;
}

export { gameTileElement };
