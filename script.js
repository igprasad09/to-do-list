let tasks = []

function addTask(){
    let input = document.getElementById("taskInput")
    let task = input.value.trim();

    if(task === "") return;

    tasks.push({
        text: task,
        completed: false
    })

    input.value = "";
    displayTasks();
}

function displayTasks(){
    let list = document.getElementById("taskList")
    list.innerHTML= "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li")

        if(task.completed){
            li.classList.add("completed")
        }

        li.innerHTML = `
              <input type="checkbox" ${task.completed ? "checked" : ""}
              onchange="completedTask(${index})">
              
              <span>${task.text}</span>

              <button class="delete" onclick="deleteTask(${index})">
                Delete
              </button>
        `;
        list.appendChild(li);
    });

    document.getElementById("total").textContent == tasks.length;

    document.getElementById("completed").textContent = 
    tasks.filter(task => task.completed).length;
}

function completedTask(index){
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

function deleteTask(index){
    tasks.splice(index, 1);
    displayTasks();
}