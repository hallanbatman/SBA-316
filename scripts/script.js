// Caching elements (getElementById)
const nicknameForm = document.getElementById("nicknameForm");
const nicknameInput = document.getElementById("nicknameInput");
const greeting = document.getElementById("greeting");
const colorForm = document.getElementById("colorForm");
const colorInput = document.getElementById("colorInput");
const colorError = document.getElementById("colorError");
const colorList = document.getElementById("colorList");

// Cache querySelector
const pageTitle = document.querySelector("h1");

// Rainbow sequence
const rainbowColors = ["Red", "Orange", "Yellow", "Green", "Blue", "Indigo", "Violet"];

// Store guessed colors
let guessedColors = [];
//console.log(guessedColors);

// Nickname 
nicknameForm.addEventListener("submit", function (e) {
  e.preventDefault();

  greeting.textContent = `Hello, ${nicknameInput.value}! Start guessing the rainbow colors below.`;
  colorForm.style.display = "block";

  // BOM: alert + innerWidth
  alert("Welcome to the Rainbow Game!");
  console.log(`Nickname: ${nicknameInput.value}`);
  nicknameInput.value = "";
});

// Color submission 
colorForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let guessedColor = colorInput.value.trim();

  // Case-insensitive?
  guessedColor = guessedColor.charAt(0).toUpperCase() + guessedColor.slice(1).toLowerCase();

  // Clear messages on new input
  colorError.textContent = "";

  // Log every attempt (correct or incorrect)
  console.log(`User guessed: ${guessedColor}`);

  // Validate against rainbow
  if (!rainbowColors.includes(guessedColor)) {
    colorError.textContent = `Invalid input: "${guessedColor}" is not in the rainbow!`;
    colorInput.value = "";
    return;
  }

  // Duplicates?
  if (guessedColors.includes(guessedColor)) {
    colorError.textContent = `${guessedColor} has already been added.`;
    colorInput.value = "";
    return;
  }

  // Save to guessed colors
  guessedColors.push(guessedColor);

  // Create DocumentFragment
  const fragment = document.createDocumentFragment();

  // Create list item
  const li = document.createElement("li");
  li.textContent = guessedColor + " ";
  li.setAttribute("title", "Click X to remove this color"); // SBA attribute change

  // Highlight based on correctness of position
  const expectedColor = rainbowColors[guessedColors.length - 1];
  if (guessedColor === expectedColor) {
    li.style.backgroundColor = "#d4f8d4"; // light green
  } else {
    li.style.backgroundColor = "#f8d4d4"; // light red
  }

  // Add color box
  const colorBox = document.createElement("div");
  colorBox.classList.add("color-box");
  colorBox.style.backgroundColor = guessedColor.toLowerCase();
  li.appendChild(colorBox);

  // Remove button
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "X";
  removeBtn.classList.add("remove-btn");
  removeBtn.addEventListener("click", function () {
    guessedColors = guessedColors.filter(color => color !== guessedColor);
    li.parentNode.removeChild(li);
  });
  li.appendChild(removeBtn);

  fragment.appendChild(li);
  colorList.appendChild(fragment);

  // Check win condition
  if (guessedColors.length === rainbowColors.length && guessedColors.every((val, idx) => val === rainbowColors[idx])) {
    const winMessage = document.createElement("h3");
    winMessage.textContent = "You Win!";
    winMessage.style.color = "green";
    colorList.appendChild(winMessage);
    console.log(`Won the game!`);
  }

  colorInput.value = "";
});

// Iterating over collection example
setTimeout(() => {
  const allLis = document.querySelectorAll("li");
  allLis.forEach((li) => {
    console.log("List item found:", li.textContent);
  });
}, 5000);