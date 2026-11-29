let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task,index) => {

        const div = document.createElement("div");

        div.className =
        `task ${task.priority.toLowerCase()}`;

        div.innerHTML = `
            <div>
                <h3>${task.name}</h3>
                <p>Priority: ${task.priority}</p>
            </div>

            <div class="actions">
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(div);
    });
}

function addTask() {

    const taskInput =
    document.getElementById("taskInput");

    const priority =
    document.getElementById("priority").value;

    if(taskInput.value.trim()===""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        name: taskInput.value,
        priority: priority
    });

    saveTasks();
    renderTasks();

    taskInput.value="";
}

function editTask(index) {

    const updated =
    prompt("Edit Task", tasks[index].name);

    if(updated){
        tasks[index].name = updated;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        saveTasks();
        renderTasks();
    }
}

renderTasks();