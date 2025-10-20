document.body.style.background = "#fff";

var colors = ["green", "red", "blue"];
var selectedColor = "green";

var colorGreen = document.getElementById("color-green");
var colorRed = document.getElementById("color-red");
var colorBlue = document.getElementById("color-blue");
var resetBtn = document.getElementById("reset-btn");

function highlightColor(selected) {
  colorGreen.style.border =
    selected === "green" ? "3px solid black" : "1px solid #888";
  colorRed.style.border =
    selected === "red" ? "3px solid black" : "1px solid #888";
  colorBlue.style.border =
    selected === "blue" ? "3px solid black" : "1px solid #888";
}

colorGreen.onclick = function () {
  selectedColor = "green";
  highlightColor("green");
};
colorRed.onclick = function () {
  selectedColor = "red";
  highlightColor("red");
};
colorBlue.onclick = function () {
  selectedColor = "blue";
  highlightColor("blue");
};
highlightColor(selectedColor);

function shrinkCircle(circle, radius) {
  var shrinkInterval = setInterval(function () {
    radius -= 2;
    if (radius <= 0) {
      clearInterval(shrinkInterval);
      if (circle.parentNode) {
        circle.parentNode.removeChild(circle); // ES5-safe removal
      }
    } else {
      circle.style.width = radius * 2 + "px";
      circle.style.height = radius * 2 + "px";

      var left =
        parseInt(circle.style.left, 10) +
        (parseInt(circle.style.width, 10) - radius * 2) / 2;
      var top =
        parseInt(circle.style.top, 10) +
        (parseInt(circle.style.height, 10) - radius * 2) / 2;

      circle.style.left = left + "px";
      circle.style.top = top + "px";
    }
  }, 20);
}

document.body.onclick = function (event) {
  var controls = document.getElementById("controls");
  var target = event.target;
  while (target) {
    if (target === controls) return;
    target = target.parentNode;
  }

  var radius = Math.floor(Math.random() * (200 - 10 + 1)) + 10;

  var circle = document.createElement("div");
  circle.className = "circle";
  circle.style.position = "absolute";
  circle.style.left = event.clientX - radius + "px";
  circle.style.top = event.clientY - radius + "px";
  circle.style.width = radius * 2 + "px";
  circle.style.height = radius * 2 + "px";
  circle.style.background = selectedColor;
  circle.style.borderRadius = "50%";
  circle.style.pointerEvents = "none";

  document.body.appendChild(circle);

  shrinkCircle(circle, radius);
};

resetBtn.onclick = function () {
  var circles = document.querySelectorAll(".circle");
  for (var i = 0; i < circles.length; i++) {
    circles[i].parentNode.removeChild(circles[i]);
  }

  selectedColor = "green";
  highlightColor("green");
};
