
var themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light mode";
  } else {
    themeBtn.textContent = "Dark mode";
  }
};

var form = document.getElementById("contactForm");
var result = document.getElementById("result");

form.onsubmit = function (event) {
  event.preventDefault(); 

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  if (name == "" || email == "" || message == "") {
    result.textContent = "Please fill in all the boxes.";
  } else {
    result.textContent = "Thank you, " + name + "! Your message is sent.";
    form.reset();
  }
};

document.getElementById("year").textContent = new Date().getFullYear();