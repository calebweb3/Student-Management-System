const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const gradeInput = document.getElementById("gradeInput");
const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");

let students = [];

function updateCount() {
    const count = students.length;
    studentCount.textContent = count === 1 ? "1 student" : `${count} students Added`;
}
console.log(students);


function renderStudents() {
    studentList.innerHTML = ""; 

    students.forEach((student, index) => {
        const li = document.createElement("li");
        li.className = "task-item";

        
        const nameSpan = document.createElement("span");
        nameSpan.className = "task-name";
        nameSpan.textContent = `Name: ${student.name}`;

        const ageSpan = document.createElement("span");
        ageSpan.className = "task-age";
        ageSpan.textContent = `Age: ${student.age}`;

        const gradeSpan = document.createElement("span");
        gradeSpan.className = "task-grade";
        gradeSpan.textContent = `Grade: ${student.grade}`;

        
        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";

        const saveBtn = document.createElement("button");
        saveBtn.className = "save-btn";
        saveBtn.textContent = "Save";
        saveBtn.style.display = "none";

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        
        editBtn.addEventListener("click", () => {
            
            const nameInput = document.createElement("input");
            nameInput.type = "text";
            nameInput.value = student.name;
            nameInput.className = "edit-name";

            const ageInput = document.createElement("input");
            ageInput.type = "number";
            ageInput.value = student.age;
            ageInput.className = "edit-age";

            const gradeInput = document.createElement("input");
            gradeInput.type = "text";
            gradeInput.value = student.grade;
            gradeInput.className = "edit-grade";

            li.replaceChild(nameInput, nameSpan);
            li.replaceChild(ageInput, ageSpan);
            li.replaceChild(gradeInput, gradeSpan);

            editBtn.style.display = "none";
            saveBtn.style.display = "inline-block";
        });

        
        saveBtn.addEventListener("click", () => {
            const editedName = li.querySelector(".edit-name").value.trim();
            const editedAge = li.querySelector(".edit-age").value.trim();
            const editedGrade = li.querySelector(".edit-grade").value.trim();

            if (editedName && editedAge && editedGrade) {
                
                students[index] = {
                    name: editedName,
                    age: editedAge,
                    grade: editedGrade
                };
                renderStudents(); 
            } else {
                alert("Please fill all fields before saving!");
            }
        });

        
        deleteBtn.addEventListener("click", () => {
            students.splice(index, 1); // remove from array
            renderStudents();
        });

    
        actions.appendChild(editBtn);
        actions.appendChild(saveBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(nameSpan);
        li.appendChild(ageSpan);
        li.appendChild(gradeSpan);
        li.appendChild(actions);

        studentList.appendChild(li);
    });

    updateCount();
}


addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const grade = gradeInput.value.trim();

    if (name && age && grade) {
        students.push({ name, age, grade }); 
        renderStudents();

        // Clear inputs
        nameInput.value = "";
        ageInput.value = "";
        gradeInput.value = "";
    } else {
        alert("Please fill in all fields.");
    }

    

// [nameInput, ageInput, gradeInput].forEach(input => {
//     input.addEventListener("keydown", function(e) {
//         if (e.key === "Enter") {
//             addBtn.click();
//         }
//     });
// });



});

// Initialize
renderStudents();

