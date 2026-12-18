// Get the buttons and navigation from the HTML page
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

// Feature 1: Show or hide the navigation menu on small screens
if (menuButton) {
  menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");
  });
}


// Feature 3: Search games and filter them by category
const searchBox = document.getElementById("gameSearch");
const filterButtons = document.querySelectorAll(".filter-button");
const gameCards = document.querySelectorAll(".game-card");
const noGamesMessage = document.getElementById("noGames");

let selectedCategory = "all";

function showGames() {
  let numberOfGames = 0;

  gameCards.forEach(function(card) {
    const gameName = card.getAttribute("data-name");
    const gameCategory = card.getAttribute("data-category");
    let searchText = "";

    if (searchBox) {
      searchText = searchBox.value.toLowerCase();
    }

    const matchesName = gameName.includes(searchText);
    const matchesCategory = selectedCategory === "all" ||
                            selectedCategory === gameCategory;

    if (matchesName && matchesCategory) {
      card.style.display = "block";
      numberOfGames++;
    } else {
      card.style.display = "none";
    }
  });

  if (noGamesMessage) {
    noGamesMessage.hidden = numberOfGames !== 0;
  }
}

// Search when the user types
if (searchBox) {
  searchBox.addEventListener("input", showGames);
}

// Filter when a category button is clicked
filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    selectedCategory = button.getAttribute("data-category");

    filterButtons.forEach(function(otherButton) {
      otherButton.classList.remove("active");
    });

    button.classList.add("active");
    showGames();
  });
});

// Feature 4: Check the details entered in the join form
const joinForm = document.getElementById("joinForm");

if (joinForm) {
  joinForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message");

    if (name === "" || email === "") {
      message.textContent = "Please enter your name and email.";
      message.style.color = "red";
    } else if (!email.includes("@") || !email.includes(".")) {
      message.textContent = "Please enter a valid email address.";
      message.style.color = "red";
    } else {
      message.textContent = "Thank you for joining, " + name + "!";
      message.style.color = "green";
      joinForm.reset();
    }
  });
}