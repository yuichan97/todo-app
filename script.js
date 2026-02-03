const input = document.getElementById("todoInput");
const timeInput = document.getElementById("timeInput");
const list = document.getElementById("todoList");

let todos = [];

/* ---------- 保存・読み込み ---------- */

// 保存
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// 読み込み
function loadTodos() {
  const saved = localStorage.getItem("todos");
  if (saved) {
    todos = JSON.parse(saved);
  }
}

// 初回読み込み
loadTodos();
renderTodos();

/* ---------- Enterで追加 ---------- */

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

/* ---------- 追加 ---------- */

function addTodo() {
  const text = input.value.trim();
  const time = timeInput.value;

  if (text === "" || time === "") return;

  todos.push({
    text,
    time,
    done: false
  });

  input.value = "";
  timeInput.value = "";

  saveTodos();
  renderTodos();
}

/* ---------- 描画＆並び替え ---------- */

function renderTodos() {
  list.innerHTML = "";

  const now = new Date();
  const currentTime = now.toTimeString().slice(0, 5); // HH:MM

  const sorted = [...todos].sort((a, b) => {
    if (a.done !== b.done) {
      return a.done ? 1 : -1;
    }
    return a.time.localeCompare(b.time);
  });

  sorted.forEach((todo) => {
    const li = document.createElement("li");

    // ⏰ 時間超過 & 未完了なら赤字
    if (!todo.done && todo.time <= currentTime) {
      li.classList.add("overdue");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => {
      todo.done = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    const timeSpan = document.createElement("span");
    timeSpan.textContent = todo.time;

    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.done) span.classList.add("done");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";
    deleteButton.onclick = () => {
      todos = todos.filter(t => t !== todo);
      saveTodos();
      renderTodos();
    };

    li.appendChild(checkbox);
    li.appendChild(timeSpan);
    li.appendChild(span);
    li.appendChild(deleteButton);

    list.appendChild(li);
  });
}
