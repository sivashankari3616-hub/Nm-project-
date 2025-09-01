const form = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {

  e.preventDefault();

  formMessage.textContent = "✅ Thank you! Siva Shankari will get back to you soon.";

  formMessage.style.display = "block";

  form.reset();

});