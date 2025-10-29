function gameTileElement(gameName, bggId, imgPath) {
  let divElem = document.createElement("div");
  divElem.classList.add("game-tile");

  let h2Elem = document.createElement("h2");
  h2Elem.dataset.bggId = bggId;
  h2Elem.textContent = gameName;

  // Here's the img element from the slides.
  let imgElem = document.createElement("img");
  imgElem.src = imgPath;
  imgElem.alt = gameName;

  divElem.append(h2Elem, imgElem);

  return divElem;
}

export { gameTileElement };
