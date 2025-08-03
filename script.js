function playSound(id) {
  const sound = document.getElementById(id);
  if (sound) sound.play();
}

function addTask() {
  const input = document.getElementById("taskInput");
  const timeInput = document.getElementById("taskTime");
  const task = input.value.trim();
  const time = timeInput.value;

  if (task === "") return;

  playSound("clickSound");

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${task} <small>(${time})</small></span>
    <button onclick="completeTask(this)">✔</button>
    <button onclick="editTask(this)">✏</button>
    <button onclick="deleteTask(this)">🗑</button>
  `;

  document.getElementById("taskList").appendChild(li);
  input.value = "";
  timeInput.value = "";
}

function completeTask(btn) {
  const li = btn.parentElement;
  li.classList.toggle("completed");
  playSound("completeSound");
}

function deleteTask(btn) {
  const li = btn.parentElement;
  li.remove();
}

function editTask(btn) {
  const li = btn.parentElement;
  const text = li.querySelector("span").innerText.split(" (")[0];
  const input = prompt("Edit Task", text);
  if (input !== null) {
    li.querySelector("span").innerHTML = `${input}`;
  }
}
