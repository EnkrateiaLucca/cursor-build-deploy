let todos = [];

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    
    if (text === '') return;
    
    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todos.push(todo);
    input.value = '';
    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

function renderTodos() {
    const todoList = document.getElementById('todoList');
    const stats = document.getElementById('todoStats');
    const statsText = document.getElementById('statsText');
    
    if (todos.length === 0) {
        todoList.innerHTML = '<p class="empty-message">No todos yet. Add one above! 👆</p>';
        stats.style.display = 'none';
        return;
    }
    
    todoList.innerHTML = todos.map(todo => `
        <div class="todo-item ${todo.completed ? 'completed' : ''}">
            <input 
                type="checkbox" 
                class="todo-checkbox"
                ${todo.completed ? 'checked' : ''}
                onchange="toggleTodo(${todo.id})"
            />
            <span class="todo-text">${todo.text}</span>
            <button class="delete-button" onclick="deleteTodo(${todo.id})">Delete</button>
        </div>
    `).join('');
    
    const remaining = todos.filter(t => !t.completed).length;
    statsText.textContent = `${remaining} of ${todos.length} tasks remaining`;
    stats.style.display = 'block';
}

// Allow adding todos with Enter key
document.getElementById('todoInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});
