document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.querySelector('.empty-image');

    const statsContainer = document.getElementById('stats-container');
    const progressBar = document.getElementById('progress-bar');
    const circle = document.querySelector('.circle-progress');
    const countText = document.getElementById('task-count-text');

    
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;

    
    const toggleEmptyState = () => {
        const visibleTasks = [...taskList.children];
        emptyImage.style.display = visibleTasks.length === 0 ? 'block' : 'none';
    };

   
    const updateProgressCircle = () => {
        const tasks = [...taskList.children];
        const total = tasks.length;
        const completed = tasks.filter(li => li.classList.contains('completed')).length;
        const percent = total === 0 ? 0 : (completed / total) * 100;
        const offset = circumference - (percent / 100) * circumference;

        circle.style.strokeDashoffset = offset;
        countText.textContent = `${completed}/${total}`;
        progressBar.style.width = `${percent}%`;
    };

   
    const createTaskElement = (taskText) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="checkbox"></div>
            <span>${taskText}</span>
            <div class="task-button">
                <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
                <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        const checkbox = li.querySelector('.checkbox');
        const span = li.querySelector('span');
        const editBtn = li.querySelector('.edit-btn');
        const deleteBtn = li.querySelector('.delete-btn');

        checkbox.addEventListener('click', () => {
            checkbox.classList.toggle('checked');
            li.classList.toggle('completed');
            updateProgressCircle();
        });

        editBtn.addEventListener('click', () => {
            const newText = prompt('Edit task:', span.textContent);
            if (newText) span.textContent = newText;
        });

        deleteBtn.addEventListener('click', () => {
            li.remove();
            toggleEmptyState();
            updateProgressCircle();
            if (taskList.children.length === 0) statsContainer.classList.remove('show');
        });

        return li;
    };

    
    const addTask = (event) => {
        event.preventDefault();
        const taskText = taskInput.value.trim();
        if (!taskText) return;

        const taskElement = createTaskElement(taskText);
        taskList.appendChild(taskElement);
        taskInput.value = '';
        toggleEmptyState();

        
        if (!statsContainer.classList.contains('show')) {
            statsContainer.classList.add('show');
        }

        updateProgressCircle();
    };

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addTask(e);
    });

    
    toggleEmptyState();
    
const secondScreenTitle = document.querySelector('#screen2 h1, .second-screen h1');
if (secondScreenTitle && secondScreenTitle.textContent.includes('Tasksify')) {
  secondScreenTitle.textContent = 'Taskify to-do app'; // Standardize name
}

});
