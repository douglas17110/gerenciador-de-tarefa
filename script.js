let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const title = document.getElementById("task-title").value;
  const desc = document.getElementById("task-desc").value;
  const date = document.getElementById("task-date").value;

  if (!title) {
    alert("⚠️ O título é obrigatório!");
    return;
  }

  const task = {
    id: Date.now(),
    title,
    desc,
    date,
    completed: false,
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  document.getElementById("task-title").value = "";
  document.getElementById("task-desc").value = "";
  document.getElementById("task-date").value = "";
}

function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  let filteredTasks = tasks;
  if (filter === "pending") filteredTasks = tasks.filter((t) => !t.completed);
  if (filter === "done") filteredTasks = tasks.filter((t) => t.completed);

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task" + (task.completed ? " done" : "");
    li.innerHTML = `
      <div>
        <strong>${task.title}</strong> - ${task.desc || ""}
        <br><small>Prazo: ${task.date || "não definido"}</small>
      </div>
      <div>
        <button class="done-btn" onclick="toggleTask(${task.id})">✔</button>
        <button class="edit-btn" onclick="editTask(${task.id})">✎</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">✖</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
  }
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  const newTitle = prompt("Novo título:", task.title);
  const newDesc = prompt("Nova descrição:", task.desc);
  const newDate = prompt("Novo prazo (YYYY-MM-DD):", task.date);

  if (newTitle) {
    task.title = newTitle;
    task.desc = newDesc;
    task.date = newDate;
    saveTasks();
    renderTasks();
  }
}

function filterTasks(type) {
  filter = type;
  renderTasks();
}

// Render inicial
renderTasks();
