document.addEventListener('DOMContentLoaded', () => {
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Load tasks from Local Storage on page load
    loadTasks();

    // Add task on button click
    addButton.addEventListener('click', () => {
        addTask(taskInput.value.trim());
    });

    // Add task on pressing Enter key
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask(taskInput.value.trim());
        }
    });

    /**
     * Load tasks from Local Storage and render them
     */
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.forEach(taskText => {
            addTask(taskText, false); // false to prevent saving again
        });
    }

    /**
     * Add a new task to the DOM and optionally save to Local Storage
     * @param {string} taskText - Text of the task to add
     * @param {boolean} save - Whether to save the task to Local Storage (default true)
     */
    function addTask(taskText, save = true) {
        if (taskText === '') {
            alert('Please enter a task');
            return;
        }

        // Create list item and remove button
        const li = document.createElement('li');
        li.textContent = taskText;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn';

        // Remove task handler
        removeBtn.onclick = () => {
            taskList.removeChild(li);
            if (save) {
                removeTaskFromStorage(taskText);
            }
        };

        li.appendChild(removeBtn);
        taskList.appendChild(li);

        // Clear input
        taskInput.value = '';

        // Save to Local Storage if required
        if (save) {
            saveTaskToStorage(taskText);
        }
    }

    /**
     * Save a task to Local Storage
     * @param {string} taskText
     */
    function saveTaskToStorage(taskText) {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.push(taskText);
        localStorage.setItem('tasks', JSON.stringify(storedTasks));
    }

    /**
     * Remove a task from Local Storage
     * @param {string} taskText
     */
    function removeTaskFromStorage(taskText) {
        let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks = storedTasks.filter(task => task !== taskText);
        localStorage.setItem('tasks', JSON.stringify(storedTasks));
    }
});
