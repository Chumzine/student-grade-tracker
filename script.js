// Initializing empty array
let students = [];

// DOM selection
const form = document.getElementById("gradeForm");
const studentName = document.getElementById("student-name");
const studentGrade = document.getElementById("grade");
const errorMessage = document.getElementById("error-message");
const table = document.getElementById("student-table");
const averageGrade = document.getElementById("average-grade");

// Event listeners
studentName.addEventListener("focus", function() {
    studentName.style.outline = "2px solid #2E86AB";
});

studentGrade.addEventListener("focus", function() {
    studentGrade.style.outline = "2px solid #2E86AB";
});

studentName.addEventListener("blur", function() {
    studentName.style.outline = "";
});

studentGrade.addEventListener("blur", function() {
    studentGrade.style.outline = "";
});

table.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {

        const id = Number(event.target.dataset.id);

        deleteStudent(id);
    }
});

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = studentName.value.trim();
    const grade = Number(studentGrade.value);

    if (name === "") {
        errorMessage.textContent = "Student name cannot be empty";
        return;
    }

    if (grade < 0 || grade > 100 || isNaN(grade)) {
        errorMessage.textContent = "Grade must be between 0 and 100";
        return;
    }

    errorMessage.textContent = "";

    const student = {
        id: Date.now(),
        name: name,
        grade: grade,
    };

    students.push(student);
    displayStudents();
    calculateAverage();

    studentName.value = "";
    studentGrade.value = "";

    localStorage.setItem("students", JSON.stringify(students));
});

// Function to render students
function displayStudents() {
    table.innerHTML = "";

    const average = students.length > 0 
        ? students.reduce(
            (accumulator, currentValue) => accumulator + currentValue.grade, 0
        ) / students.length : 0;

    students.forEach((student) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td>
                <button class="delete-btn" data-id="${student.id}">
                    Delete
                </button>
            </td>
        `;

        if (student.grade > average) {
            row.style.backgroundColor = "lightgreen";
        }

        table.appendChild(row);
    });
}

// Function for calculating average
function calculateAverage() {
    if (students.length === 0) {
        averageGrade.textContent = 0;
        return;
    }

    let total = 0;

    students.forEach((student) => {
        total += student.grade;
    });

    const average = total / students.length;

    averageGrade.textContent = average.toFixed(2);
}

// Delete function
function deleteStudent(id) {
    students = students.filter(
        (student) => student.id !== id
    );

    displayStudents();

    calculateAverage();

    localStorage.setItem("students", JSON.stringify(students));
}


// Adding student list to local storage for data persistence
const savedStudents = JSON.parse(localStorage.getItem("students"));

if (savedStudents) {
    students = savedStudents;

    displayStudents();

    calculateAverage();
}