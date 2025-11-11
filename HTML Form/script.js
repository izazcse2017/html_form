document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("msg").textContent = "✅ Form submitted successfully!";
});
