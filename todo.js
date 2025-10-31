const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos() {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';
    const span = document.createElement('span');
    span.textContent = todo.text;
    span.style.cursor = 'pointer';

    span.addEventListener('click', () => {
      todos[index].completed = !todos[index].completed;
      saveAndRender();
    });

    const btnDelete = document.createElement('button');
    btnDelete.textContent = 'Hapus';
    btnDelete.className = 'delete';

    btnDelete.addEventListener('click', () => {
      todos.splice(index,1);
      saveAndRender();
    });

    li.appendChild(span);
    li.appendChild(btnDelete);
    list.appendChild(li);
  });
}

function saveAndRender() {
  localStorage.setItem('todos', JSON.stringify(todos));
  renderTodos();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const task = input.value.trim();
  if(task !== '') {
    todos.push({ text: task, completed: false });
    saveAndRender();
    input.value = '';
  }
});

// Initial render
renderTodos();