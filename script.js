const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
  menu.classList.toggle("open");
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => menu.classList.remove("open"));
});

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

reveals.forEach((el) => observer.observe(el));

const calcService = document.getElementById("calcService");
const calcArea = document.getElementById("calcArea");
const calcHard = document.getElementById("calcHard");
const calcResult = document.getElementById("calcResult");

function updateCalc() {
  const base = Number(calcService.value);
  const area = Math.max(1, Number(calcArea.value || 1));
  const hard = Number(calcHard.value);
  const total = Math.round(base * area * hard);
  calcResult.textContent = `${total.toLocaleString("uk-UA")} грн`;
}

[calcService, calcArea, calcHard].forEach((el) => el.addEventListener("input", updateCalc));
updateCalc();

const form = document.getElementById("leadForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());

  const text =
`Нова заявка з сайту Мʼякий Дім:

Імʼя: ${data.name}
Телефон: ${data.phone}
Послуга: ${data.service}
Коментар: ${data.message || "—"}`;

  console.log(text);

  /*
  TELEGRAM-ІНТЕГРАЦІЯ

  1. Створи бота через @BotFather.
  2. Отримай token.
  3. Дізнайся chat_id власника або групи.
  4. Встав сюди token і chatId.
  5. Розкоментуй код нижче.

  ВАЖЛИВО:
  Для нормального продакшену краще не світити token на сайті,
  а зробити проміжний сервер / serverless function.
  Але для тесту цей варіант працює.
  */

  /*
  const token = "ТУТ_ТОКЕН_БОТА";
  const chatId = "ТУТ_CHAT_ID";

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: text
    })
  });
  */

  note.textContent = "Дякуємо! Заявку прийнято. Ми скоро звʼяжемося з вами.";
  form.reset();
});
