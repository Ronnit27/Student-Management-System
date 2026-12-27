const API = "http://localhost:8080/students";

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const submitBtn = form.querySelector("button");

let editId = null;

// Students ki list dikhana
async function loadStudents() {
    try {
        const response = await fetch(API);
        if (!response.ok) throw new Error("Server error");

        const students = await response.json();
        table.replaceChildren();

        students.forEach(student => {
            const row = table.insertRow();

            [student.id, student.name, student.roll, student.course]
                .forEach(value => {
                    row.insertCell().textContent = value;
                });

            const actions = row.insertCell();

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit-btn";
            editBtn.onclick = () => {
                editId = student.id;
                document.getElementById("name").value = student.name;
                document.getElementById("roll").value = student.roll;
                document.getElementById("course").value = student.course;
                submitBtn.textContent = "Update Student";
            };

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.onclick = () => deleteStudent(student.id);

            actions.append(editBtn, deleteBtn);
        });
    } catch (error) {
        alert("Backend se connection nahi hua.");
    }
}

// Student add ya update karna
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        course: document.getElementById("course").value
    };

    try {
        const response = await fetch(
            editId === null ? API : `${API}/${editId}`,
            {
                method: editId === null ? "POST" : "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(student)
            }
        );

        if (!response.ok) throw new Error("Save failed");

        form.reset();
        editId = null;
        submitBtn.textContent = "Add Student";
        await loadStudents();
    } catch (error) {
        alert("Student save nahi hua.");
    }
});

// Student delete karna
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Delete failed");
        await loadStudents();
    } catch (error) {
        alert("Student delete nahi hua.");
    }
}

loadStudents();