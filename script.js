// Select elements
const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');

// Modal elements
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalButton = document.getElementById('modal-button');

let tasks = [];
let taskToDelete = null;

// Render tasks
function renderTasks() {
  todoList.innerHTML = '';
  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (task.completed) li.classList.add('completed');

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.className = 'checkbox';
    checkbox.addEventListener('change', () => toggleTask(task.id));
    li.appendChild(checkbox);

    // Task text
    const span = document.createElement('span');
    span.textContent = task.text;
    span.className = 'todo-text';
    li.appendChild(span);

    // Delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.className = 'delete-button';
    deleteButton.addEventListener('click', () => showDeleteModal(task.id));
    li.appendChild(deleteButton);

    todoList.appendChild(li);
  });
}

// Add task
function addTask() {
  const text = todoInput.value.trim();
  if (text === '') {
    showInfoModal('Empty Task', 'Please enter a task before adding.');
    return;
  }

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  tasks.push(newTask);
  todoInput.value = '';
  renderTasks();
}

// Toggle completed
function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      task.completed = !task.completed;
    }
    return task;
  });
  renderTasks();
}

// Show modal for deleting
function showDeleteModal(id) {
  taskToDelete = id;
  modalTitle.textContent = 'Delete Task';
  modalMessage.textContent = 'Are you sure you want to delete this task?';
  modal.style.display = 'flex';

  modalButton.onclick = () => {
    deleteTask(taskToDelete);
    closeModal();
  };
}

// Show modal for info (like empty input)
function showInfoModal(title, message) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modal.style.display = 'flex';
  modalButton.onclick = closeModal;
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
}

// Close modal
function closeModal() {
  modal.style.display = 'none';
}

// Event listeners
addButton.addEventListener('click', addTask);
todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});
