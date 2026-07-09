function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");
    let taskTime = document.getElementById("taskTime");
    let taskList = document.getElementById("taskList");

    if (taskInput.value === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerHTML =
        "<strong>" + taskInput.value + "</strong><br>" +
        "📅 " + taskDate.value + " &nbsp;&nbsp; 🕒 " + taskTime.value;

    li.appendChild(taskText);

    let btnDiv = document.createElement("div");
    btnDiv.className = "task-buttons";

    // Complete Button
    let completeBtn = document.createElement("button");
    completeBtn.innerHTML = "✅";
    completeBtn.onclick = function () {
        taskText.classList.toggle("completed");
        saveTasks();
    };

    // Edit Button
    let editBtn = document.createElement("button");
    editBtn.innerHTML = "✏️";
    editBtn.onclick = function () {
        let newTask = prompt("Edit Task", taskInput.value);
        if (newTask !== null && newTask !== "") {
            taskText.innerHTML =
                "<strong>" + newTask + "</strong><br>" +
                "📅 " + taskDate.value + " &nbsp;&nbsp; 🕒 " + taskTime.value;
            saveTasks();
        }
    };

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
    };

    btnDiv.appendChild(completeBtn);
    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(deleteBtn);

    li.appendChild(btnDiv);
    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}

function loadTasks() {
    document.getElementById("taskList").innerHTML =
        localStorage.getItem("tasks") || "";

    // Reattach button functionality
    document.querySelectorAll("#taskList li").forEach(li => {
        let buttons = li.querySelectorAll("button");
        let taskText = li.querySelector("span");

        buttons[0].onclick = function () {
            taskText.classList.toggle("completed");
            saveTasks();
        };

        buttons[1].onclick = function () {
            let newTask = prompt("Edit Task", taskText.innerText);
            if (newTask !== null && newTask !== "") {
                let lines = taskText.innerHTML.split("<br>");
                taskText.innerHTML =
                    "<strong>" + newTask + "</strong><br>" + lines[1];
                saveTasks();
            }
        };

        buttons[2].onclick = function () {
            li.remove();
            saveTasks();
        };
    });
}

window.onload = loadTasks;