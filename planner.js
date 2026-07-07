// Add a new task
function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if(task === ""){

        alert("Please enter a task.");

        return;

    }

    let li = document.createElement("li");

    let span = document.createElement("span");

    span.textContent = task;

    li.appendChild(span);

    let buttons = document.createElement("div");

    buttons.className = "task-buttons";

    // Complete Button

    let completeBtn = document.createElement("button");

    completeBtn.innerHTML = "Complete";

    completeBtn.className = "complete";

    completeBtn.onclick = function(){

        span.classList.toggle("completed");

    };

    // Delete Button

    let deleteBtn = document.createElement("button");

    deleteBtn.innerHTML = "Delete";

    deleteBtn.className = "delete";

    deleteBtn.onclick = function(){

        li.remove();

    };

    buttons.appendChild(completeBtn);

    buttons.appendChild(deleteBtn);

    li.appendChild(buttons);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

}