let taskInput = document.getElementById("myInput");
let taskList = document.getElementById("taskList");
let addTaskButton = document.getElementById("addBtn");

addTaskButton.addEventListener("click", () => {
    let inputText = taskInput.value.trim();

    if (inputText !== "") {
        // create list
        const li = document.createElement('li');
        //create checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        //create a text span
        const span = document.createElement('span');
        span.textContent = inputText;

        //checkbox changes
        checkbox.addEventListener('change',()=>{
            span.classList.toggle('completed');
        })

        //add checkbox + text inside li
        li.appendChild(span)
        li.appendChild(checkbox)

        taskList.appendChild(li);

        inputText = ""
    }
})

taskInput.addEventListener("keydown",(e)=>{
    if (e.key === "Enter") {
        addTaskButton.click();
    }
})

