function checkTest() {
  let score = 0;
  let total = 20;

  for (let i = 1; i <= total; i++) {
    const answers = document.querySelectorAll(`input[name="q${i}"]`);
    answers.forEach(a => {
      const parent = a.parentElement;
      parent.style.color = "";

      if (a.checked) {
        if (a.value === "1") {
          score++;
          parent.style.color = "green";
        } else {
          parent.style.color = "red";
        }
      }
    });
  }

  let percent = Math.round((score / total) * 100);

  // Баҳо аз рӯи фоиз
  let grade = "";
  if (percent >= 85) grade = "5 (Аъло)";
  else if (percent >= 65) grade = "4 (Хуб)";
  else if (percent >= 45) grade = "3 (Қаноатбахш)";
  else grade = "2 (Нокифоя)";

  const name = document.getElementById("studentName").value || "—";
  const school = document.getElementById("schoolName").value || "—";

  document.getElementById("result").innerHTML = `
    <hr>
    <p><b>Номи хонанда:</b> ${name}</p>
    <p><b>Номи мактаб:</b> ${school}</p>
    <p><b>Ҷавобҳои дуруст:</b> ${score} аз ${total}</p>
    <p><b>Фоиз:</b> ${percent}%</p>
    <p><b>Баҳо:</b> ${grade}</p>
  `;
}

    // Агар ҷавоб надода бошад
    if (!answered) {
      // ҳеҷ чиз
    }
  }

  let percent = Math.round((score / total) * 100);

  document.getElementById("result").innerHTML =
    `Натиҷа: <b>${score}</b> аз ${total}<br>
     Фоиз: <b>${percent}%</b>`;
}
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
function printResult() {
  window.print();
}
// Саволҳо барои синфҳо
const tests = {
  5: [
    {q:"HTML чист?", a:["Забони нишондод","Браузер","Сервер"], c:0},
    {q:"CSS барои чӣ аст?", a:["Дизайн","Ҳисоб","Бозӣ"], c:0},
    {q:"Компютер чист?", a:["Дастгоҳ","Барнома","Сайт"], c:0},
    {q:"Муш барои чӣ аст?", a:["Идора","Чоп","Расм"], c:0},
    {q:"Экран чӣ нишон медиҳад?", a:["Маълумот","Садо","Бӯй"], c:0}
  ],
  6: [
    {q:"Браузер чист?", a:["Барномаи интернет","Забон","Сервер"], c:0},
    {q:"Internet чист?", a:["Шабака","Компютер","Барнома"], c:0},
    {q:"Файл чист?", a:["Маълумот","Монитор","Клавиатура"], c:0},
    {q:"Тугма Enter чӣ мекунад?", a:["Иҷро","Хомӯш","Ранг"], c:0},
    {q:"Mouse чист?", a:["Дастгоҳ","Барнома","Сайт"], c:0}
  ],
  7: [
    {q:"HTML теги асосӣ?", a:["<html>","<css>","<js>"], c:0},
    {q:"CSS дар куҷо пайваст мешавад?", a:["head","footer","nav"], c:0},
    {q:"JavaScript чӣ кор мекунад?", a:["Интерактив","Ранг","Ҷадвал"], c:0},
    {q:"<p> чист?", a:["Параграф","Расм","Линк"], c:0},
    {q:"<a> чист?", a:["Линк","Матн","Видео"], c:0}
  ],
  8: [
    {q:"Responsive чист?", a:["Мутобиқ ба экран","Ранг","Сервер"], c:0},
    {q:"ID чист?", a:["Уникалӣ","Гурӯҳ","Ранг"], c:0},
    {q:"Class барои чӣ?", a:["Гурӯҳ","Суроға","Сервер"], c:0},
    {q:"<img> чӣ мекунад?", a:["Тасвир","Матн","Садо"], c:0},
    {q:"CSS file?", a:[".css",".html",".js"], c:0}
  ],
  9: [
    {q:"JS file?", a:[".js",".css",".html"], c:0},
    {q:"alert() чист?", a:["Паём","Сервер","Меню"], c:0},
    {q:"console.log?", a:["Санҷиш","Дизайн","Расм"], c:0},
    {q:"Form барои чӣ?", a:["Маълумот","Расм","Садо"], c:0},
    {q:"Button?", a:["Пахш","Матн","Ҷадвал"], c:0}
  ],
  10: [
    {q:"Frontend чист?", a:["Қисми корбар","Сервер","База"], c:0},
    {q:"Backend чист?", a:["Сервер","Дизайн","Расм"], c:0},
    {q:"HTML role?", a:["Сохтор","Ранг","Мантиқ"], c:0},
    {q:"CSS role?", a:["Дизайн","Мантиқ","Сервер"], c:0},
    {q:"JS role?", a:["Мантиқ","Ранг","Матн"], c:0}
  ],
  11: [
    {q:"Website чист?", a:["Маҷмӯи саҳифа","Як файл","Расм"], c:0},
    {q:"Domain чист?", a:["Суроға","Сервер","Файл"], c:0},
    {q:"Hosting чист?", a:["Ҷойгиркунӣ","Ранг","Тарроҳӣ"], c:0},
    {q:"SEO чист?", a:["Оптимизатсия","Бозӣ","Садо"], c:0},
    {q:"HTTP чист?", a:["Протокол","Браузер","Забон"], c:0}
  ]
};

let correctAnswers = [];

// Омехта (random)
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// Бор кардани тест
function loadTest() {
  const grade = document.getElementById("gradeSelect").value;
  const area = document.getElementById("testArea");
  area.innerHTML = "";
  correctAnswers = [];

  if (!grade) {
    alert("Синфро интихоб кун!");
    return;
  }

  let questions = shuffle([...tests[grade]]).slice(0, 5);

  questions.forEach((item, index) => {
    const qIndex = index + 1;
    correctAnswers[qIndex] = item.c;

    area.innerHTML += `<p>${qIndex}. ${item.q}</p>`;

    item.a.forEach((ans, i) => {
      area.innerHTML += `
        <label>
          <input type="radio" name="q${qIndex}" value="${i}">
          ${ans}
        </label><br>`;
    });

    area.innerHTML += "<br>";
  });

  area.innerHTML += `<button onclick="checkRandomTest()">Санҷидан</button>
  <h3 id="result"></h3>
  <button onclick="printResult()">Чопи натиҷа</button>`;
}

// Санҷиш
function checkRandomTest() {
  let score = 0;
  let total = correctAnswers.length - 1;

  for (let i = 1; i <= total; i++) {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && Number(selected.value) === correctAnswers[i]) {
      score++;
    }
  }// Саволҳо барои синфҳо
const tests = {
  5: [
    {q:"HTML чист?", a:["Забони нишондод","Браузер","Сервер"], c:0},
    {q:"CSS барои чӣ аст?", a:["Дизайн","Ҳисоб","Бозӣ"], c:0},
    {q:"Компютер чист?", a:["Дастгоҳ","Барнома","Сайт"], c:0},
    {q:"Муш барои чӣ аст?", a:["Идора","Чоп","Расм"], c:0},
    {q:"Экран чӣ нишон медиҳад?", a:["Маълумот","Садо","Бӯй"], c:0}
  ],
  6: [
    {q:"Браузер чист?", a:["Барномаи интернет","Забон","Сервер"], c:0},
    {q:"Internet чист?", a:["Шабака","Компютер","Барнома"], c:0},
    {q:"Файл чист?", a:["Маълумот","Монитор","Клавиатура"], c:0},
    {q:"Тугма Enter чӣ мекунад?", a:["Иҷро","Хомӯш","Ранг"], c:0},
    {q:"Mouse чист?", a:["Дастгоҳ","Барнома","Сайт"], c:0}
  ],
  7: [
    {q:"HTML теги асосӣ?", a:["<html>","<css>","<js>"], c:0},
    {q:"CSS дар куҷо пайваст мешавад?", a:["head","footer","nav"], c:0},
    {q:"JavaScript чӣ кор мекунад?", a:["Интерактив","Ранг","Ҷадвал"], c:0},
    {q:"<p> чист?", a:["Параграф","Расм","Линк"], c:0},
    {q:"<a> чист?", a:["Линк","Матн","Видео"], c:0}
  ],
  8: [
    {q:"Responsive чист?", a:["Мутобиқ ба экран","Ранг","Сервер"], c:0},
    {q:"ID чист?", a:["Уникалӣ","Гурӯҳ","Ранг"], c:0},
    {q:"Class барои чӣ?", a:["Гурӯҳ","Суроға","Сервер"], c:0},
    {q:"<img> чӣ мекунад?", a:["Тасвир","Матн","Садо"], c:0},
    {q:"CSS file?", a:[".css",".html",".js"], c:0}
  ],
  9: [
    {q:"JS file?", a:[".js",".css",".html"], c:0},
    {q:"alert() чист?", a:["Паём","Сервер","Меню"], c:0},
    {q:"console.log?", a:["Санҷиш","Дизайн","Расм"], c:0},
    {q:"Form барои чӣ?", a:["Маълумот","Расм","Садо"], c:0},
    {q:"Button?", a:["Пахш","Матн","Ҷадвал"], c:0}
  ],
  10: [
    {q:"Frontend чист?", a:["Қисми корбар","Сервер","База"], c:0},
    {q:"Backend чист?", a:["Сервер","Дизайн","Расм"], c:0},
    {q:"HTML role?", a:["Сохтор","Ранг","Мантиқ"], c:0},
    {q:"CSS role?", a:["Дизайн","Мантиқ","Сервер"], c:0},
    {q:"JS role?", a:["Мантиқ","Ранг","Матн"], c:0}
  ],
  11: [
    {q:"Website чист?", a:["Маҷмӯи саҳифа","Як файл","Расм"], c:0},
    {q:"Domain чист?", a:["Суроға","Сервер","Файл"], c:0},
    {q:"Hosting чист?", a:["Ҷойгиркунӣ","Ранг","Тарроҳӣ"], c:0},
    {q:"SEO чист?", a:["Оптимизатсия","Бозӣ","Садо"], c:0},
    {q:"HTTP чист?", a:["Протокол","Браузер","Забон"], c:0}
  ]
};

let correctAnswers = [];

// Омехта (random)
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// Бор кардани тест
function loadTest() {
  const grade = document.getElementById("gradeSelect").value;
  const area = document.getElementById("testArea");
  area.innerHTML = "";
  correctAnswers = [];

  if (!grade) {
    alert("Синфро интихоб кун!");
    return;
  }

  let questions = shuffle([...tests[grade]]).slice(0, 5);

  questions.forEach((item, index) => {
    const qIndex = index + 1;
    correctAnswers[qIndex] = item.c;

    area.innerHTML += `<p>${qIndex}. ${item.q}</p>`;

    item.a.forEach((ans, i) => {
      area.innerHTML += `
        <label>
          <input type="radio" name="q${qIndex}" value="${i}">
          ${ans}
        </label><br>`;
    });

    area.innerHTML += "<br>";
  });

  area.innerHTML += `<button onclick="checkRandomTest()">Санҷидан</button>
  <h3 id="result"></h3>
  <button onclick="printResult()">Чопи натиҷа</button>`;
}

// Санҷиш
function checkRandomTest() {
  let score = 0;
  let total = correctAnswers.length - 1;

  for (let i = 1; i <= total; i++) {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && Number(selected.value) === correctAnswers[i]) {
      score++;
    }
  }

  let percent = Math.round((score / total) * 100);
  let grade =
    percent >= 85 ? "5" :
    percent >= 65 ? "4" :
    percent >= 45 ? "3" : "2";

  document.getElementById("result").innerHTML =
    `Ҷавобҳои дуруст: ${score} аз ${total}<br>
     Фоиз: ${percent}%<br>
     Баҳо: ${grade}`;
}

  let percent = Math.round((score / total) * 100);
  let grade =
    percent >= 85 ? "5" :
    percent >= 65 ? "4" :
    percent >= 45 ? "3" : "2";

  document.getElementById("result").innerHTML =
    `Ҷавобҳои дуруст: ${score} аз ${total}<br>
     Фоиз: ${percent}%<br>
     Баҳо: ${grade}`;
}