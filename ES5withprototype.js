function CircleApp() {
  this.selectedColor = "green";
  this.colorGreen = document.getElementById("color-green");
  this.colorRed = document.getElementById("color-red");
  this.colorBlue = document.getElementById("color-blue");
  this.resetBtn = document.getElementById("reset-btn");
  this.controls = document.getElementById("controls");

  this.init();
}

CircleApp.prototype.highlightColor = function (selected) {
  this.colorGreen.style.border =
    selected === "green" ? "3px solid black" : "1px solid #888";
  this.colorRed.style.border =
    selected === "red" ? "3px solid black" : "1px solid #888";
  this.colorBlue.style.border =
    selected === "blue" ? "3px solid black" : "1px solid #888";
};

CircleApp.prototype.bindEvents = function () {
  var self = this;

  this.colorGreen.onclick = function () {
    self.selectedColor = "green";
    self.highlightColor("green");
  };

  this.colorRed.onclick = function () {
    self.selectedColor = "red";
    self.highlightColor("red");
  };

  this.colorBlue.onclick = function () {
    self.selectedColor = "blue";
    self.highlightColor("blue");
  };

  document.body.onclick = function (event) {
    var target = event.target;
    while (target) {
      if (target === self.controls) return;
      target = target.parentNode;
    }
    self.createCircle(event);
  };

  this.resetBtn.onclick = function () {
    var circles = document.querySelectorAll(".circle");
    for (var i = 0; i < circles.length; i++) {
      circles[i].parentNode.removeChild(circles[i]);
    }
    self.selectedColor = "green";
    self.highlightColor("green");
  };
};

CircleApp.prototype.createCircle = function (event) {
  var radius = Math.floor(Math.random() * (200 - 10 + 1)) + 10;

  var circle = document.createElement("div");
  circle.className = "circle";
  circle.style.position = "absolute";
  circle.style.left = event.clientX - radius + "px";
  circle.style.top = event.clientY - radius + "px";
  circle.style.width = radius * 2 + "px";
  circle.style.height = radius * 2 + "px";
  circle.style.background = this.selectedColor;
  circle.style.borderRadius = "50%";
  circle.style.pointerEvents = "none";

  document.body.appendChild(circle);

  this.shrinkCircle(circle, radius);
};

CircleApp.prototype.shrinkCircle = function (circle, radius) {
  var shrinkInterval = setInterval(function () {
    radius -= 2;
    if (radius <= 0) {
      clearInterval(shrinkInterval);
      if (circle.parentNode) {
        circle.parentNode.removeChild(circle);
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
};

CircleApp.prototype.init = function () {
  this.highlightColor(this.selectedColor);
  this.bindEvents();
};

new CircleApp();