// home.js - runs on the Home page only
// Feature 5: details pop-up for the dish and restaurant cards

const dialog = document.getElementById("details-dialog");
const dialogImage = document.getElementById("dialog-image");
const dialogMeta = document.getElementById("dialog-meta");
const dialogTitle = document.getElementById("dialog-title");
const dialogText = document.getElementById("dialog-text");
const dialogLink = document.getElementById("dialog-link");
const closeButton = document.getElementById("dialog-close");

// Every "Explore food" and "Discover more" link on the cards
const cardLinks = document.querySelectorAll(".card-link");

cardLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    // Open the pop-up instead of going to another page
    event.preventDefault();

    // Read the details from the card that was clicked
    const card = link.closest(".card");
    const image = card.querySelector("img");
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    dialogTitle.textContent = card.querySelector("h3").textContent;
    dialogText.textContent = card.querySelector("p").textContent;
    dialogMeta.textContent = card.dataset.meta;

    // The button inside the pop-up goes to the Explore page for this card
    dialogLink.href = link.href;
    dialogLink.textContent = "See on Explore page";

    dialog.showModal();
  });
});

// Close with the X button
closeButton.addEventListener("click", function () {
  dialog.close();
});

// Close when the dark area outside the pop-up is clicked
dialog.addEventListener("click", function (event) {
  if (event.target === dialog) {
    dialog.close();
  }
});
// The Escape key closes the pop-up automatically (built into the dialog element)
