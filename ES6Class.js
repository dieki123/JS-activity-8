document.body.style.background = "#fff";

const colors = ["green", "red", "blue"];
let selectedColor = "green";

const colorGreen = document.getElementById("color-green");
const colorRed = document.getElementById("color-red");
const colorBlue = document.getElementById("color-blue");
const resetBtn = document.getElementById("reset-btn");

const highlightColor = (selected) => {
  colorGreen.style.border =
    selected === "green" ? "3px solid black" : "1px solid #888";
  colorRed.style.border =
    selected === "red" ? "3px solid black" : "1px solid #888";
  colorBlue.style.border =
    selected === "blue" ? "3px solid black" : "1px solid #888";
};

colorGreen.onclick = () => {
  selectedColor = "green";
  highlightColor("green");
};
colorRed.onclick = () => {
  selectedColor = "red";
  highlightColor("red");
};
colorBlue.onclick = () => {
  selectedColor = "blue";
  highlightColor("blue");
};
highlightColor(selectedColor);

const shrinkCircle = (circle, radius) => {
  const shrinkInterval = setInterval(() => {
    radius -= 2;
    if (radius <= 0) {
      clearInterval(shrinkInterval);
      circle.remove();
    } else {
      circle.style.width = `${radius * 2}px`;
      circle.style.height = `${radius * 2}px`;

      const left =
        parseInt(circle.style.left, 10) +
        (parseInt(circle.style.width, 10) - radius * 2) / 2;
      const top =
        parseInt(circle.style.top, 10) +
        (parseInt(circle.style.height, 10) - radius * 2) / 2;

      circle.style.left = `${left}px`;
      circle.style.top = `${top}px`;
    }
  }, 20);
};

document.body.onclick = (event) => {
  const controls = document.getElementById("controls");
  let target = event.target;
  while (target) {
    if (target === controls) return;
    target = target.parentNode;
  }

  const radius = Math.floor(Math.random() * (200 - 10 + 1)) + 10;

  const circle = document.createElement("div");
  circle.classList.add("circle");
  circle.style.position = "absolute";
  circle.style.left = `${event.clientX - radius}px`;
  circle.style.top = `${event.clientY - radius}px`;
  circle.style.width = `${radius * 2}px`;
  circle.style.height = `${radius * 2}px`;
  circle.style.background = selectedColor;
  circle.style.borderRadius = "50%";
  circle.style.pointerEvents = "none";

  document.body.appendChild(circle);

  shrinkCircle(circle, radius);
};

resetBtn.onclick = () => {
  document.querySelectorAll(".circle").forEach((circle) => circle.remove());

  selectedColor = "green";
  highlightColor("green");
};