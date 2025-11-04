// Book a class (no backend yet)
function bookClass(className) {
  alert("✅ You booked the " + className + " class!");
}

// Handle membership form
document.getElementById("memberForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const type = document.getElementById("membershipType").value;
  alert(`🎉 Thank you, ${name}! You selected the ${type} membership.`);
  this.reset();
});

// Handle login form
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  alert(`Welcome back, ${email}!`);
  this.reset();
});
