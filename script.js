const studentName = document.querySelector("#studentName");
const addStudent = document.querySelector("#addStudent");
const studentList = document.querySelector("#studentList");

addStudent.addEventListener("click", function () {
  const name = studentName.value.trim();
  if (name === "") {
    alert("Please enter a student name.");
    return;
  }
  const li = document.createElement("li");
  const nameText = document.createElement("span");
  const removeButton = document.createElement("button");

  nameText.textContent = name;
  nameText.classList.add("student");
  removeButton.textContent = "Remove";
  removeButton.classList.add("remove-btn");

  li.append(nameText, removeButton);
  studentList.appendChild(li);
  studentName.value = "";
});

studentList.addEventListener("click", function (event) {
  if (event.target.matches(".remove-btn")) {
    event.target.parentElement.remove();
  }
});
