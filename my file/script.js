
document.getElementById("clickMe").addEventListener("click", () => {
  alert("Դու սեղմեցիր կոճակը 🎉");
});
// Ներառենք նաև մեր ձևի ֆունկցիան
document.getElementById("clickMe").addEventListener("click", () => {
  alert("Դու սեղմեցիր կոճակը 🎉");
});

// Կապի ձևը
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Ուղարկենք տվյալները Formspree հարթակով (անվճար)
  const data = new FormData(form);

  const response = await fetch("https://formspree.io/f/mexample", {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" }
  });

  if (response.ok) {
    status.textContent = "✅ Նամակդ հաջողությամբ ուղարկվեց!";
    form.reset();
  } else {
    status.textContent = "❌ Տեղի ունեցավ սխալ։ Խնդրում ենք փորձել նորից։";
  }
});

function renderCalendar() {
  const container = document.getElementById("calendar-container");
  if (!container) return;

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDay = firstDay.getDay();

  const weekdays = ["Կ", "Ե", "Ե", "Չ", "Հ", "Ու", "Շ"];

  // Մաքրում ենք հին օրացույցը
  container.innerHTML = "";

  // Ավելացնում ենք շաբաթվա օրերը
  weekdays.forEach(day => {
    const div = document.createElement("div");
    div.className = "day header";
    div.textContent = day;
    container.appendChild(div);
  });

  // Ավելացնում ենք դատարկ վանդակներ
  for (let i = 0; i < (startDay === 0 ? 6 : startDay - 1); i++) {
    const empty = document.createElement("div");
    container.appendChild(empty);
  }

  // Ավելացնում ենք ամսվա օրերը
  for (let d = 1; d <= daysInMonth; d++) {
    const div = document.createElement("div");
    div.className = "day";
    div.textContent = d;

    // Ներկում ենք այսօրվա օրը
    if (
      d === now.getDate() &&
      month === now.getMonth() &&
      year === now.getFullYear()
    ) {
      div.classList.add("today");
    }

    container.appendChild(div);
  }
}

renderCalendar();

let progress = 0;
const fill = document.getElementById("progress-fill");
const button = document.getElementById("increase-btn");

if (fill && button) {
  button.addEventListener("click", () => {
    if (progress < 100) {
      progress += 10;
      fill.style.width = progress + "%";
    } else {
      alert("🎉 Դու հասար 100%-ին!");
    }
  });
}

function updateClock() {
  const clock = document.getElementById("clock");
  if (!clock) return;

  const now = new Date();
  let h = now.getHours().toString().padStart(2, "0");
  let m = now.getMinutes().toString().padStart(2, "0");
  let s = now.getSeconds().toString().padStart(2, "0");

  clock.textContent = `${h}:${m}:${s}`;
}

// Թարմացնենք ամեն վայրկյան
setInterval(updateClock, 1000);
updateClock(); // առաջին անգամ կանչում ենք անմիջապես