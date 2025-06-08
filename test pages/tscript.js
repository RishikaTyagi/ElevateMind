// // Example: To-Do List Functionality
// document.addEventListener('DOMContentLoaded', () => {
//     const toDoList = document.querySelector('.to-do-list');
//     const addTaskButton = document.createElement('button');
//     addTaskButton.textContent = '+ Add Task';
//     addTaskButton.addEventListener('click', () => {
//         const newTask = prompt('Enter a new task:');
//         if (newTask) {
//             const taskItem = document.createElement('div');
//             taskItem.textContent = newTask;
//             toDoList.appendChild(taskItem);
//         }
//     });
//     toDoList.appendChild(addTaskButton);
// });document.addEventListener('DOMContentLoaded', () => {
    // Example functionality for sidebar buttons
    const sidebarButtons = document.querySelectorAll('.sidebar button');
    sidebarButtons.forEach((button) => {
        button.addEventListener('click', () => {
            alert(`You clicked: ${button.textContent}`);
        });
    });

    // Example functionality for header nav buttons
    const navButtons = document.querySelectorAll('header nav button');
    navButtons.forEach((button) => {
        button.addEventListener('click', () => {
            alert(`You clicked: ${button.textContent}`);
        });
    });
