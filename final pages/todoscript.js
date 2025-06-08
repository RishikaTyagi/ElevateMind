function startTodoApp(){
    const toDoInput = document.getElementById("to-do-input");
    const toDoList = document.getElementById("task-list");
    const form = document.getElementById("task-form");
// taking input 
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        console.log("input" , toDoInput.value);
    if (toDoInput.value === '') {
        alert("You must write something!");
      }else
        addTask(toDoInput.value);
        toDoInput.value="";
    });
    function syncTask(){
        const tasks = [];
        const currentTask = toDoList.querySelectorAll(".todo-task");
        currentTask.forEach((task) => {
            const labelText = task.querySelector(".todo-task-label").innerText;
            const checked = task.querySelector(".todo-status").className.includes("checked");
            tasks.push({ labelText , checked });
        });
        localStorage.setItem("todo", JSON.stringify(tasks));
    }
    function addTask( labelText , checked=false ){
        const item = document.createElement("li");
        item.classList.add("todo-task");
//check box check or not 
        const checkBox =document.createElement("img");
        checkBox.classList.add("todo-status");
        if(checked)checkBox.classList.add("checked");
        checkBox.alt="status box";
        checkBox.src=checkBox.className.includes("checked")?
        "./../svgFile/checkbox-check.svg":"./../svgFile/checkbox-unchecked.svg";

        checkBox.addEventListener("click", () =>{
            checkBox.classList.toggle("checked");
            checkBox.src=checkBox.className.includes("checked")?
            "./../svgFile/checkbox-check.svg":"./../svgFile/checkbox-unchecked.svg";
        syncTask();
    });
//task text
        const taskLabel=document.createElement("span");
        taskLabel.classList.add("todo-task-label");
        taskLabel.innerText=labelText;
//delete task

        const deleteTask =document.createElement("img");
        deleteTask.classList.add("todo-deleted");
        deleteTask.alt="delete task";
        deleteTask.src="./../svgFile/trashcan.svg";
        deleteTask.addEventListener("click",()=>{
            item.remove();
        syncTask();
    });
    item.append(checkBox,taskLabel,deleteTask);
    toDoList.appendChild(item);
    syncTask();
}
const perviousTask = localStorage.getItem("todo")
? JSON.parse(localStorage.getItem("todo")):[];
perviousTask.forEach((task) =>addTask( task.labelText, task.checked));
}
document.addEventListener("DOMContentLoaded",startTodoApp);