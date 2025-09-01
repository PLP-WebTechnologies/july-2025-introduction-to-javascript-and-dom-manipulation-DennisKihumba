// 🎯 Part 1: JavaScript Basics — Variables, Conditionals
let age = prompt("Enter your age:");
if (age >= 18) {
  console.log("You're an adult.");
  document.getElementById("result").textContent = "Welcome, adult!";
} else {
  console.log("You're a minor.");
  document.getElementById("result").textContent = "Sorry, you're too young.";
}

// ❤️ Part 2: Functions — Reusability
function calculateTotal(price, quantity) {
  return price * quantity;
}

function formatName(name) {
  return name.trim().toUpperCase();
}

function updateGreeting() {
  let name = document.getElementById("nameInput").value;
  let formatted = formatName(name);
  document.getElementById("greeting").textContent = `Hello, ${formatted}!`;
}

// 🔁 Part 3: Loops — Repetition
let items = ["Shoes", "Bags", "Hats"];
items.forEach((item, index) => {
  console.log(`${index + 1}. ${item}`);
});

for (let i = 5; i >= 1; i--) {
  console.log("Countdown:", i);
}

// 🌐 Part 4: DOM Manipulation
document.getElementById("toggleBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
