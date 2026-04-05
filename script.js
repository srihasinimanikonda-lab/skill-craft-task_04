// Load dropdowns
window.onload = function () {
  const hour = document.getElementById("hour");
  const minute = document.getElementById("minute");

  hour.innerHTML = "<option value=''>HH</option>";
  for (let i = 1; i <= 12; i++) {
    hour.innerHTML += `<option value="${i}">${i}</option>`;
  }

  minute.innerHTML = "<option value=''>MM</option>";
  for (let i = 0; i < 60; i++) {
    let m = i < 10 ? "0" + i : i;
    minute.innerHTML += `<option value="${m}">${m}</option>`;
  }
};

// Add Task
function addTask() {
  const task = document.getElementById("taskInput").value.trim();
  const date = document.getElementById("dateInput").value;

  const hour = document.getElementById("hour").value;
  const minute = document.getElementById("minute").value;
  const ampm = document.getElementById("ampm").value;

  if (!task || !date || !hour || !minute) {
    alert("Fill all fields!");
    return;
  }

  const time = hour + ":" + minute + " " + ampm;

  const li = document.createElement("li");
  li.className = "task";

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = `${task} - ${date} ${time}`;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "✔️";

  deleteBtn.onclick = () => li.remove();

  doneBtn.onclick = () => {
    span.style.textDecoration = "line-through";
  };

  editBtn.onclick = () => {
    const newTask = prompt("Edit task:", span.textContent);
    if (newTask) span.textContent = newTask;
  };

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);
  actions.appendChild(doneBtn);

  li.appendChild(span);
  li.appendChild(actions);

  document.getElementById("taskList").appendChild(li);

  // Clear inputs
  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";
}