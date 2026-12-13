// explore.js - runs on the Explore Food page
// Feature 2: live search
// Feature 3: category tabs
// Feature 4: cuisine and location filters

const searchBox = document.getElementById("search");
const clearButton = document.getElementById("clear-search");
const tabs = document.querySelectorAll(".tab");
const checkboxes = document.querySelectorAll(".filters input[type='checkbox']");
const cards = document.querySelectorAll(".food-card");
const resultCount = document.getElementById("result-count");
const noResults = document.getElementById("no-results");

// The category chosen with the tabs ("all" shows everything)
let selectedCategory = "all";

// Returns the values of the ticked checkboxes with the given name, e.g. ["seafood", "meat"]
function getChecked(name) {
  const values = [];
  checkboxes.forEach(function (box) {
    if (box.name === name && box.checked) {
      values.push(box.value);
    }
  });
  return values;
}

// Checks every card and shows only the ones that match all the choices
function filterCards() {
  const searchText = searchBox.value.trim().toLowerCase();
  const cuisines = getChecked("cuisine");
  const locations = getChecked("location");
  let visible = 0;

  cards.forEach(function (card) {
    // 1. Search: the text must appear in the card (dish name, restaurant, location, description)
    const matchesSearch = card.textContent.toLowerCase().includes(searchText);

    // 2. Tab: the card's category must match, unless "all" is selected
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;

    // 3. Cuisine: if none are ticked, everything passes; otherwise at least one must match
    const cardCuisines = card.dataset.cuisine.split(" ");
    const matchesCuisine = cuisines.length === 0 || cuisines.some(function (c) {
      return cardCuisines.includes(c);
    });

    // 4. Location: same idea as cuisine
    const matchesLocation = locations.length === 0 || locations.includes(card.dataset.location);

    // Show the card only if it passes all four checks
    const show = matchesSearch && matchesCategory && matchesCuisine && matchesLocation;
    card.hidden = !show;
    if (show) {
      visible++;
    }
  });

  // Update the result message and the "no results" message
  resultCount.textContent = visible === 1 ? "1 dish found" : visible + " dishes found";
  noResults.hidden = visible !== 0;
}

// Filter while the user types
searchBox.addEventListener("input", filterCards);

// Clear button: empties the search box and shows everything again
clearButton.addEventListener("click", function () {
  searchBox.value = "";
  filterCards();
  searchBox.focus();
});

// Tabs: highlight the clicked tab and filter by its category
tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    tabs.forEach(function (t) {
      t.classList.remove("active");
      t.setAttribute("aria-pressed", false);
    });
    tab.classList.add("active");
    tab.setAttribute("aria-pressed", true);
    selectedCategory = tab.dataset.category;
    filterCards();
  });
});

// Checkboxes: filter whenever one is ticked or unticked
checkboxes.forEach(function (box) {
  box.addEventListener("change", filterCards);
});

// If the page was opened from a "View details" link (explore.html?search=Jollof%20Rice),
// put that word in the search box so only the matching dish or restaurant shows
const urlSearch = new URLSearchParams(window.location.search).get("search");
if (urlSearch) {
  searchBox.value = urlSearch;
}

// Show the starting count when the page loads
filterCards();
