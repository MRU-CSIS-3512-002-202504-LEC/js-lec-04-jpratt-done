/* eslint-disable unicorn/no-empty-file */

// We want to remove the image.
// How do we do that? 🤔

document.querySelector("img").remove();

// We want to remove all the <li> elements, but still leave the <ol> intact.
// How do we do that? Try it two ways. 🤔

// document.querySelector("ol").replaceChildren();

document.querySelector("ol").textContent = "";
