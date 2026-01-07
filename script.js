const ageEl = document.getElementById("age");
const genderEl = document.getElementById("gender");
const weightEl = document.getElementById("weight");
const heightEl = document.getElementById("height");
const activityEl = document.getElementById("activity");

const calcBtn = document.getElementById("calcBtn");
const clearBtn = document.getElementById("clearBtn");

const resultCard = document.getElementById("resultCard");
const bmrValueEl = document.getElementById("bmrValue");
const tdeeValueEl = document.getElementById("tdeeValue");
const rangeValueEl = document.getElementById("rangeValue");
const statusTextEl = document.getElementById("statusText");

// สร้างกล่อง error แบบง่าย ๆ
function showError(message) {
  let err = document.getElementById("errBox");
  if (!err) {
    err = document.createElement("div");
    err.id = "errBox";
    err.className = "error";
    document.querySelector(".card").appendChild(err);
  }
  err.textContent = message;
}

function clearError() {
  const err = document.getElementById("errBox");
  if (err) err.remove();
}

function toNumber(el) {
  return Number(el.value);
}

function calculateBMR(gender, weight, height, age) {
  // Mifflin–St Jeor
  if (gender === "male") {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }
  return 10 * weight + 6.25 * height - 5 * age - 161;
}

function formatKcal(x) {
  return `${Math.round(x)} kcal/วัน`;
}

function validateInputs(age, weight, height) {
  if (!age || !weight || !height) {
    return "กรุณากรอกข้อมูลให้ครบทุกช่องก่อนนะ";
  }
  if (age < 1 || age > 120) return "อายุควรอยู่ระหว่าง 1–120 ปี";
  if (weight <= 0 || weight > 500) return "น้ำหนักควรอยู่ระหว่าง 1–500 kg";
  if (height <= 0 || height > 260) return "ส่วนสูงควรอยู่ระหว่าง 1–260 cm";
  return null;
}

function analyze() {
  clearError();

  const age = toNumber(ageEl);
  const gender = genderEl.value;
  const weight = toNumber(weightEl);
  const height = toNumber(heightEl);
  const activityFactor = Number(activityEl.value);

  const errMsg = validateInputs(age, weight, height);
  if (errMsg) {
    resultCard.hidden = true;
    showError(errMsg);
    return;
  }

  const bmr = calculateBMR(gender, weight, height, age);
  const tdee = bmr * activityFactor;

  const low = tdee * 0.9;
  const high = tdee * 1.1;

  bmrValueEl.textContent = formatKcal(bmr);
  tdeeValueEl.textContent = formatKcal(tdee);
  rangeValueEl.textContent = `${Math.round(low)} – ${Math.round(high)} kcal/วัน`;

  statusTextEl.textContent = "แนะนำ: ใช้ค่าประมาณนี้เป็นแนวทาง แล้วปรับตามผลจริงและไลฟ์สไตล์";
  resultCard.hidden = false;
}

function clearAll() {
  clearError();
  ageEl.value = "";
  weightEl.value = "";
  heightEl.value = "";
  genderEl.value = "male";
  activityEl.value = "1.55";
  resultCard.hidden = true;
}

calcBtn.addEventListener("click", analyze);
clearBtn.addEventListener("click", clearAll);

// กด Enter ในช่อง input แล้วคำนวณได้เลย
[ageEl, weightEl, heightEl].forEach((el) => {
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") analyze();
  });
});
