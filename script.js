const api = "api.php";
const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

function showMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle("error", isError);
}

function resetForm() {
    form.reset();
    document.getElementById("studentId").value = "";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
    formTitle.textContent = "Add a student";
}

async function loadStudents() {
    studentList.innerHTML = '<p class="empty">Loading student records...</p>';
    try {
        const response = await fetch(api);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load records.");

        studentList.innerHTML = "";
        if (!data.length) {
            studentList.innerHTML = '<p class="empty">No students added yet.</p>';
            return;
        }

        data.forEach(student => {
            const card = document.createElement("article");
            card.className = "student-card";

            const details = document.createElement("div");
            const name = document.createElement("h3");
            name.textContent = student.name;
            const email = document.createElement("p");
            email.textContent = student.email;
            const course = document.createElement("p");
            course.textContent = `Course: ${student.course}`;
            details.append(name, email, course);

            const actions = document.createElement("div");
            actions.className = "card-actions";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "secondary";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => {
                document.getElementById("studentId").value = student.id;
                document.getElementById("name").value = student.name;
                document.getElementById("email").value = student.email;
                document.getElementById("course").value = student.course;
                submitBtn.textContent = "Update Student";
                cancelBtn.hidden = false;
                formTitle.textContent = "Update student";
                showMessage("");
                window.scrollTo({ top: 0, behavior: "smooth" });
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "danger";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteStudent(student.id));

            actions.append(editButton, deleteButton);
            card.append(details, actions);
            studentList.appendChild(card);
        });
    } catch (error) {
        studentList.innerHTML = '<p class="empty">Unable to load records. Check that Apache, MySQL and the database are running.</p>';
        showMessage(error.message, true);
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();
    const id = document.getElementById("studentId").value;
    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        course: document.getElementById("course").value.trim()
    };

    try {
        const response = await fetch(id ? `${api}?id=${encodeURIComponent(id)}` : api, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "The request failed.");
        showMessage(result.message);
        resetForm();
        await loadStudents();
    } catch (error) {
        showMessage(error.message, true);
    }
});

async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) return;
    try {
        const response = await fetch(`${api}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not delete student.");
        showMessage(result.message);
        await loadStudents();
    } catch (error) {
        showMessage(error.message, true);
    }
}

cancelBtn.addEventListener("click", resetForm);
document.getElementById("refreshBtn").addEventListener("click", loadStudents);
loadStudents();
