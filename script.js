// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", false);
  }
});

// Interactive feature: show / hide additional info
const toggleBtn = document.getElementById("toggleInfo");
const moreInfo = document.getElementById("moreInfo");
toggleBtn.addEventListener("click", () => {
  const show = moreInfo.hidden;
  moreInfo.hidden = !show;
  toggleBtn.textContent = show ? "Read Less" : "Read More";
  toggleBtn.setAttribute("aria-expanded", show);
});

// Contact form validation
const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");

function setError(id, msg) {
  const input = document.getElementById(id);
  document.getElementById(id + "Error").textContent = msg;
  input.classList.toggle("invalid", Boolean(msg));
  return !msg;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  success.hidden = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const okName = setError("name", name.length < 2 ? "Please enter your name (at least 2 characters)." : "");
  const okEmail = setError("email", !email ? "Email is required." : !emailPattern.test(email) ? "Please enter a valid email address." : "");
  const okMsg = setError("message", message.length < 10 ? "Message must be at least 10 characters." : "");

  if (okName && okEmail && okMsg) {
    success.textContent = "Thank you, " + name + "! Your message has been submitted successfully.";
    success.hidden = false;
    form.reset();
  }
});
