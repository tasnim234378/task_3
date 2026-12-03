class Student {
  #grades;
  #attendance;

  constructor(name, g1, g2, g3, attendance) {
    this.name = name;
    this.grades = [g1, g2, g3];
    this.attendance = attendance;
  }

  // Setter للدرجات - حارس الأمان
  set grades(value) {
    value.forEach(g => {
      if (g === "" || g === null || isNaN(g)) {
        throw new Error("من فضلك املأ جميع الدرجات!");
      }
      if (g < 0 || g > 100) {
        throw new Error("الدرجة لازم تكون بين 0 و 100!");
      }
    });
    this.#grades = value.map(Number);
  }
  get grades() { return this.#grades; }

  // Setter للحضور
  set attendance(value) {
    if (value === "" || value === null || isNaN(value)) {
      throw new Error("من فضلك ادخل نسبة الحضور!");
    }
    if (value < 0 || value > 100) {
      throw new Error("نسبة الحضور لازم تكون بين 0 و 100!");
    }
    this.#attendance = Number(value);
  }
  get attendance() { return this.#attendance; }

  getAverage() {
    return (this.#grades[0] + this.#grades[1] + this.#grades[2]) / 3;
  }
}

let studentsList = [];

const nameInput = document.getElementById("studentName");
const g1Input = document.getElementById("grade1");
const g2Input = document.getElementById("grade2");
const g3Input = document.getElementById("grade3");
const attInput = document.getElementById("attendance");
const errorBox = document.getElementById("errorBox");
const studentsDiv = document.getElementById("studentsDiv");
const reportDiv = document.getElementById("reportDiv");

document.getElementById("addBtn").onclick = function() {
  try {
    if (nameInput.value.trim() === "") {
      throw new Error("من فضلك ادخل اسم الطالب!");
    }

    let student = new Student(
      nameInput.value,
      g1Input.value,
      g2Input.value,
      g3Input.value,
      attInput.value
    );

    studentsList.push(student);
    errorBox.classList.add("d-none");

    studentsDiv.innerHTML += `<div>✅ ${student.name} - المتوسط: ${student.getAverage().toFixed(2)}</div>`;

    // تفريغ الحقول
    nameInput.value = ""; g1Input.value = ""; g2Input.value = "";
    g3Input.value = ""; attInput.value = "";

  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove("d-none");
  }
};

document.getElementById("mercyBtn").onclick = function() {
  // Filter: متوسط بين 40 و 49
  let struggling = studentsList.filter(s => s.getAverage() >= 40 && s.getAverage() < 50);

  if (struggling.length === 0) {
    reportDiv.innerHTML = `<p>لا يوجد طلاب متعثرون.</p>`;
    return;
  }

  // Map: +5 درجات
  let newAverages = struggling.map(s => s.getAverage() + 5);

  // Reduce: المتوسط العام بعد الرأفة
  let total = newAverages.reduce((sum, avg) => sum + avg, 0);
  let finalAvg = total / newAverages.length;

  let names = struggling.map(s => s.name).join(" - ");

  reportDiv.innerHTML = `
    <p><b>عدد الطلاب المتعثرين:</b> ${struggling.length}</p>
    <p><b>أسماؤهم:</b> ${names}</p>
    <p><b>المتوسط العام بعد الرأفة:</b> ${finalAvg.toFixed(2)}</p>
  `;
};
