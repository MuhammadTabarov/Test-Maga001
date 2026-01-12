// Менюи мобилӣ
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}

// Соли худкор
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

// Формаи фикру мулоҳиза
function sendFeedback() {
  alert("Ташаккур! Фикри шумо қабул шуд.");
}
function checkTest() {
  let score = 0;

  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');

  if (q1) score += Number(q1.value);
  if (q2) score += Number(q2.value);
  if (q3) score += Number(q3.value);

  document.getElementById("result").innerText =
    "Натиҷа: " + score + " аз 3";
}
const q4 = document.querySelector('input[name="q4"]:checked');
if (q4) score += Number(q4.value);