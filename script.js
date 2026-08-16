/* LOGIN */

function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    let message = document.getElementById("message");

    if (username === "admin" && password === "1234") {

        message.innerHTML = "Login Successful!";
        message.style.color = "green";

        setTimeout(function() {

            document.getElementById("loginPage").style.display = "none";

            document.getElementById("dashboard").style.display = "block";

        }, 500);

    }

    else {

        message.innerHTML = "Invalid Username or Password!";
        message.style.color = "red";

    }
}


/* SHOW STUDENT PAGE */

function showStudents() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("searchPage").style.display = "none";

    document.getElementById("studentPage").style.display = "block";
}


/* ADD STUDENT */

function addStudent() {

    let name = document.getElementById("studentName").value.trim();

    let roll = document.getElementById("rollNumber").value.trim();

    let branch = document.getElementById("branch").value.trim();

    let year = document.getElementById("year").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let studentMessage =
        document.getElementById("studentMessage");


    if (
        name === "" ||
        roll === "" ||
        branch === "" ||
        year === "" ||
        email === "" ||
        phone === ""
    ) {

        studentMessage.innerHTML =
            "Please fill all details!";

        studentMessage.style.color = "red";

        return;
    }


    let table =
        document.getElementById("studentTable");

    let row = table.insertRow();


    row.insertCell(0).innerHTML = roll;
    row.insertCell(1).innerHTML = name;
    row.insertCell(2).innerHTML = branch;
    row.insertCell(3).innerHTML = year;
    row.insertCell(4).innerHTML = email;
    row.insertCell(5).innerHTML = phone;
row.insertCell(6).innerHTML = 
       '<button onclick="editStudent(this)">Edit</button>'
+
       '<button onclick="deleteStudent(this)">Delete</button>';
    saveStudents();


    studentMessage.innerHTML =
        "Student Added Successfully!";

    studentMessage.style.color = "green";


    /* CLEAR FORM */

    document.getElementById("studentName").value = "";

    document.getElementById("rollNumber").value = "";

    document.getElementById("branch").value = "";

    document.getElementById("year").value = "";

    document.getElementById("email").value = "";

    document.getElementById("phone").value = "";
}

/* EDIT STUDENT */

function editStudent(button) {

    let row = button.parentElement.parentElement;

    document.getElementById("rollNumber").value =
        row.cells[0].innerText;

    document.getElementById("studentName").value =
        row.cells[1].innerText;

    document.getElementById("branch").value =
        row.cells[2].innerText;

    document.getElementById("year").value =
        row.cells[3].innerText;

    document.getElementById("email").value =
        row.cells[4].innerText;

    document.getElementById("phone").value =
        row.cells[5].innerText;

    row.remove();

    saveStudents();

    window.scrollTo(0, 0);
}


/* DELETE STUDENT */

function deleteStudent(button) {

    let row = button.parentElement.parentElement;

    if (confirm("Are you sure you want to delete this student?")) {

        row.remove();

        saveStudents();

        alert("Student deleted successfully!");
    }
}
/* BACK TO DASHBOARD */

function backToDashboard() {

    document.getElementById("studentPage").style.display = "none";

    document.getElementById("dashboard").style.display = "block";
}


/* SHOW SEARCH PAGE */

function showSearch() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("studentPage").style.display = "none";

    document.getElementById("searchPage").style.display = "block";
}


/* SEARCH STUDENT */

function searchStudent() {

    let searchValue =
        document.getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    let result =
        document.getElementById("searchResult");

    result.innerHTML = "";


    if (searchValue === "") {

        result.innerHTML = `
            <div class="student-box">
                <h3 style="color:red;">
                    Please enter a name or roll number!
                </h3>
            </div>
        `;

        return;
    }


    let table =
        document.getElementById("studentTable");

    let rows =
        table.getElementsByTagName("tr");

    let found = false;


    for (let i = 0; i < rows.length; i++) {

        let cells =
            rows[i].getElementsByTagName("td");

        if (cells.length > 0) {

            let roll =
                cells[0].innerText.toLowerCase();

            let name =
                cells[1].innerText.toLowerCase();


            if (
                roll.includes(searchValue) ||
                name.includes(searchValue)
            ) {

                result.innerHTML = `

                    <div class="student-box">

                        <h2>Student Found ✅</h2>

                        <p>
                            <b>Roll Number:</b>
                            ${cells[0].innerText}
                        </p>

                        <p>
                            <b>Name:</b>
                            ${cells[1].innerText}
                        </p>

                        <p>
                            <b>Branch:</b>
                            ${cells[2].innerText}
                        </p>

                        <p>
                            <b>Year:</b>
                            ${cells[3].innerText}
                        </p>

                        <p>
                            <b>Email:</b>
                            ${cells[4].innerText}
                        </p>

                        <p>
                            <b>Phone:</b>
                            ${cells[5].innerText}
                        </p>

                    </div>
                `;

                found = true;

                break;
            }
        }
    }


    if (!found) {

        result.innerHTML = `

            <div class="student-box">

                <h3 style="color:red;">
                    Student Not Found ❌
                </h3>

            </div>
        `;
    }
}


/* BACK FROM SEARCH */

function backFromSearch() {

    document.getElementById("searchPage").style.display = "none";

    document.getElementById("dashboard").style.display = "block";

    document.getElementById("searchInput").value = "";

    document.getElementById("searchResult").innerHTML = "";
}


/* LOGOUT */

function logout() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("studentPage").style.display = "none";

    document.getElementById("searchPage").style.display = "none";

    document.getElementById("loginPage").style.display = "block";

    document.getElementById("username").value = "";

    document.getElementById("password").value = "";

    document.getElementById("message").innerHTML = "";
    
    document.getElementById("attendancePage").style.display = "none";
}
/* SHOW ATTENDANCE */

function showAttendance() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("studentPage").style.display = "none";

    document.getElementById("searchPage").style.display = "none";

    document.getElementById("attendancePage").style.display = "block";
}


/* MARK ATTENDANCE */

/* MARK ATTENDANCE */

function markAttendance(status) {

    let roll = document.getElementById("attendanceRoll").value.trim();

    let message = document.getElementById("attendanceMessage");

    if (roll === "") {
        message.innerHTML = "Please enter Roll Number!";
        message.style.color = "red";
        return;
    }

    let table = document.getElementById("attendanceTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = roll;

    row.insertCell(1).innerHTML = status;

    row.insertCell(2).innerHTML =
        new Date().toLocaleDateString();

    row.insertCell(3).innerHTML =
        '<button onclick="deleteAttendance(this)">Delete</button>';

    saveAttendance();

    message.innerHTML =
        "Attendance marked as " + status + "!";

    message.style.color =
        status === "Present" ? "green" : "red";

    document.getElementById("attendanceRoll").value = "";
}


/* DELETE ATTENDANCE */

function deleteAttendance(button) {

    let row = button.parentElement.parentElement;

    row.remove();

    saveAttendance();
}
/* BACK FROM ATTENDANCE */

function backFromAttendance() {

    document.getElementById("attendancePage")
        .style.display = "none";

    document.getElementById("dashboard")
        .style.display = "block";
}
/* ============================================= */
/* SHOW MARKS PAGE */
/* ============================================= */

function showMarks() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("studentPage").style.display = "none";

    document.getElementById("searchPage").style.display = "none";

    document.getElementById("marksPage").style.display = "block";
}


/* ============================================= */
/* ADD MARKS */
/* ============================================= */

function addMarks() {

    let roll =
        document.getElementById("marksRoll").value.trim();

    let name =
        document.getElementById("marksName").value.trim();

    let subject =
        document.getElementById("subject").value.trim();

    let marks =
        document.getElementById("marks").value.trim();

    let message =
        document.getElementById("marksMessage");


    if (
        roll === "" ||
        name === "" ||
        subject === "" ||
        marks === ""
    ) {

        message.innerHTML =
            "Please fill all details!";

        message.style.color = "red";

        return;
    }


    if (marks < 0 || marks > 100) {

        message.innerHTML =
            "Marks should be between 0 and 100!";

        message.style.color = "red";

        return;
    }


    let table =
        document.getElementById("marksTable");

    let row =
        table.insertRow();


    row.insertCell(0).innerHTML = roll;

    row.insertCell(1).innerHTML = name;

    row.insertCell(2).innerHTML = subject;

    row.insertCell(3).innerHTML = marks;
    saveMarks();


    message.innerHTML =
        "Marks Added Successfully!";

    message.style.color = "green";


    /* CLEAR INPUTS */

    document.getElementById("marksRoll").value = "";

    document.getElementById("marksName").value = "";

    document.getElementById("subject").value = "";

    document.getElementById("marks").value = "";
}


/* ============================================= */
/* BACK FROM MARKS */
/* ============================================= */

function backFromMarks() {

    document.getElementById("marksPage").style.display = "none";

    document.getElementById("dashboard").style.display = "block";
}
/* ============================================= */
/* SHOW SUBJECTS PAGE */
/* ============================================= */

function showSubjects() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("studentPage").style.display = "none";

    document.getElementById("searchPage").style.display = "none";

    document.getElementById("marksPage").style.display = "none";

    document.getElementById("subjectsPage").style.display = "block";
}


/* ============================================= */
/* ADD SUBJECT */
/* ============================================= */

function addSubject() {

    let code =
        document.getElementById("subjectCode").value.trim();

    let name =
        document.getElementById("subjectName").value.trim();

    let faculty =
        document.getElementById("facultyName").value.trim();

    let semester =
        document.getElementById("semester").value.trim();

    let message =
        document.getElementById("subjectMessage");


    if (
        code === "" ||
        name === "" ||
        faculty === "" ||
        semester === ""
    ) {

        message.innerHTML =
            "Please fill all details!";

        message.style.color = "red";

        return;
    }


    let table =
        document.getElementById("subjectTable");

    let row =
        table.insertRow();


    row.insertCell(0).innerHTML = code;

    row.insertCell(1).innerHTML = name;

    row.insertCell(2).innerHTML = faculty;

    row.insertCell(3).innerHTML = semester;
saveSubjects();

    message.innerHTML =
        "Subject Added Successfully!";

    message.style.color = "green";


    /* CLEAR INPUTS */

    document.getElementById("subjectCode").value = "";

    document.getElementById("subjectName").value = "";

    document.getElementById("facultyName").value = "";

    document.getElementById("semester").value = "";
}


/* ============================================= */
/* BACK FROM SUBJECTS */
/* ============================================= */

function backFromSubjects() {

    document.getElementById("subjectsPage").style.display = "none";

    document.getElementById("dashboard").style.display = "block";
}
function checkAttendanceStudent() {

    let roll =
        document.getElementById("attendanceRoll").value.trim();

    let nameBox =
        document.getElementById("attendanceStudentName");

    let table =
        document.getElementById("studentTable");

    let rows =
        table.getElementsByTagName("tr");

    nameBox.innerHTML = "";

    for (let i = 0; i < rows.length; i++) {

        let cells =
            rows[i].getElementsByTagName("td");

        if (cells.length > 0) {

            let studentRoll =
                cells[0].innerText.trim();

            let studentName =
                cells[1].innerText.trim();

            if (studentRoll === roll) {

                nameBox.innerHTML =
                    "Student Name: " + studentName;

                nameBox.style.color = "green";

                return;
            }
        }
    }

    if (roll !== "") {

        nameBox.innerHTML =
            "Student not found!";

        nameBox.style.color = "red";
    }
}
/* SAVE STUDENTS */

function saveStudents() {
    let table = document.getElementById("studentTable");
    localStorage.setItem("students", table.innerHTML);
}


/* LOAD STUDENTS */

function loadStudents() {
    let savedStudents = localStorage.getItem("students");

    if (savedStudents) {
        document.getElementById("studentTable").innerHTML = savedStudents;
    }
}


/* LOAD WHEN PAGE OPENS */

window.onload = function () {
    loadStudents();
    loadAttendance();
    loadMarks();
    loadSubjects();
};
/* SAVE ATTENDANCE */

function saveAttendance() {
    let table = document.getElementById("attendanceTable");
    localStorage.setItem("attendance", table.innerHTML);
}


/* LOAD ATTENDANCE */

function loadAttendance() {
    let savedAttendance = localStorage.getItem("attendance");

    if (savedAttendance) {
        document.getElementById("attendanceTable").innerHTML =
            savedAttendance;
    }
}
/* SAVE MARKS */

function saveMarks() {
    let table = document.getElementById("marksTable");
    localStorage.setItem("marks", table.innerHTML);
}


/* LOAD MARKS */

function loadMarks() {
    let savedMarks = localStorage.getItem("marks");

    if (savedMarks) {
        document.getElementById("marksTable").innerHTML = savedMarks;
    }
}
/* SAVE SUBJECTS */

function saveSubjects() {
    let table = document.getElementById("subjectTable");
    localStorage.setItem("subjects", table.innerHTML);
}


/* LOAD SUBJECTS */

function loadSubjects() {
    let savedSubjects = localStorage.getItem("subjects");

    if (savedSubjects) {
        document.getElementById("subjectTable").innerHTML =
            savedSubjects;
    }
}