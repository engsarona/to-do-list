const A = document.getElementById('task-area');
const B = document.getElementById('single-task');
const c = document.getElementById('tasks');

// add a new task to the list
function addTask(event){
    event.preventDefault();
    if (B.value === '')return;
    const task = createTask(B.value);
    c.appendChild(task);
    B.value = '';
}

// create a new task element

function createTask(taskName){
    const task = document.createElement('li');
    task.classList.add('task');
    task.innerHTML = `
    <input type = "checkbox">
    <label>${taskName}</label>
    <span class="delete">&times;</span>
    `;

    // add a delete button

    const deleteButton = task.querySelector('.delete');
    deleteButton.addEventListener('click',deleteTask);
    return task ;
}

// delete a task from the list 
function deleteTask(event){
    event.target.parentElement.remove();
}
A.addEventListener('submit' , addTask);