const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

const STORAGE_KEY = "todos";
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  list.replaceChildren();
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.classList.toggle("done", todo.done);

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.addEventListener("click", () => {
      todo.done = !todo.done;
      save();
      render();
    });

    const del = document.createElement("button");
    del.textContent = "삭제";
    del.addEventListener("click", () => {
      todos.splice(index, 1);
      save();
      render();
    });

    li.append(span, del);
    list.append(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  save();
  render();
  input.value = "";
});

render();
