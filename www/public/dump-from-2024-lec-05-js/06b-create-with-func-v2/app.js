import { gameTileElement } from "./game-tile-elem.js";

let game = {
  bggId: "35677",
  name: "Le Havre",
  imgPath: "./img/le-havre-small.jpg",
};

// Passing in an object has its benefits.
// For example, we can't mess up the order of arguments.
// Also, the function call is more expressive - we're creating a game tile for a GAME.
document.querySelector("h1").append(gameTileElement(game));
