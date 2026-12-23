// 1. The four color names (same names as the CSS classes)
const colors = ["red", "blue", "green", "dark"];

// 2. Elements from index.html
const palette = document.querySelector("#palette");
const current = document.querySelector("#current");

// 3. Change the page color, write its name and save it
const changeColor = (newColor) => {
  // Remove every color first, so body has only one color class
  for (let i = 0; i < colors.length; i++) {
    document.body.classList.remove(colors[i]);
  }

  document.body.classList.add(newColor);
  current.textContent = "Current color: " + newColor;
  localStorage.setItem("pageColor", newColor);
};

// 4. Create one button for every color
for (let i = 0; i < colors.length; i++) {
  const button = document.createElement("button");
  button.textContent = colors[i];
  button.classList.add(colors[i]);

  button.addEventListener("click", () => {
    changeColor(colors[i]);
  });

  palette.append(button);
}

// 5. After a reload, bring back the saved color (if there is one)
const savedColor = localStorage.getItem("pageColor");

if (savedColor !== null) {
  changeColor(savedColor);
}
