const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let todos = [];


form.addEventListener('submit', function(e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text !== '') {
    todos.push({ text: text, completed: false });
    render();
    input.value = '';
    input.focus();
  }
});

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  render();
}

function editTodo(index) {
  const newText = prompt('Edit your todo:', todos[index].text);
  if (newText !== null && newText.trim() !== '') {
    todos[index].text = newText.trim();
    render();
  }
}

function deleteTodo(index) {
  todos.splice(index, 1);
  render();
}

function render() {
  todoList.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (todo.completed) {
      li.classList.add('completed');
    }

    li.innerHTML = `
      <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
      <span class="todo-text">${todo.text}</span>
      <div class="todo-actions">
        <button class="edit-btn" onclick="editTodo(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteTodo(${index})">Delete</button>
      </div>
    `;

    const checkbox = li.querySelector('.todo-checkbox');
    checkbox.addEventListener('change', () => toggleComplete(index));

    todoList.appendChild(li);
  });
}