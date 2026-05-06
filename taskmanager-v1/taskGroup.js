
const createTaskItem = require("./taskItem")

// function for creating task groups
function createTaskGroup(container) {

    // create remove button
    const removeButton = document.createElement("button");
    removeButton.textContent = "-";
    removeButton.classList.add("remove-button");

    // a toggle hide button
    const toggleHideButton = document.createElement("button");
    toggleHideButton.textContent = "/";
    toggleHideButton.classList.add("toggle-hide-button");

    // a create task item button
    const addItemButton = document.createElement("button");
    addItemButton.textContent = "Add";
    addItemButton.classList.add("add-item-button");

    // create new div
    const taskBox = document.createElement("div");
    taskBox.classList.add("task-box");

    // create div for buttons and heading
    const headerDiv = document.createElement("div");
    headerDiv.classList.add("header-div");

    // create separator div
    const divider = document.createElement("hr");
    divider.classList.add("yellow-divider");

    // a container for tasks
    const tasksContainer = document.createElement("div");
    tasksContainer.classList.add("tasks-container");

    // create text
    const text = document.createElement("span");
    text.textContent = "Task Collection";
    text.style.fontSize = "17px";
    text.style.overflow = "hidden";
    text.style.whiteSpace = "nowrap";
    text.style.textOverflow = "clip";
    text.style.maxWidth = "220px";
    text.style.paddingBottom = "2px";

    // jump to beginning of text when overflow happens
    text.addEventListener("blur", () => {
        text.scrollLeft = 0; 
    });
    

    // allow user to change the task collection name
    text.addEventListener("click", () => {
        text.contentEditable = true;
        text.focus();
    });


    // hide all items in a collection
    let isHidden = false;

    toggleHideButton.addEventListener("click", () => {
        isHidden = !isHidden;

        tasksContainer.classList.toggle("collapsed");
        toggleHideButton.textContent = isHidden ? "\\" : "/";
    });


    // event listener for the remove button
    removeButton.addEventListener("click", () => {
        taskBox.classList.add("removing");

        setTimeout(() => {
            taskBox.remove();

            // save updated data
            window.saveData();

            // refresh view 2
            window.refreshView2();
        }, 200);
    });


    // event listener for the task item button
    addItemButton.addEventListener("click", () => {

        // pass container to creating task items
        createTaskItem(tasksContainer);
        window.saveData();
        
    });

    // adding things up all together
    headerDiv.appendChild(removeButton);
    headerDiv.appendChild(text);
    headerDiv.appendChild(toggleHideButton);
    headerDiv.appendChild(addItemButton);

    taskBox.appendChild(headerDiv);
    taskBox.appendChild(divider);
    taskBox.appendChild(tasksContainer);
    container.appendChild(taskBox);

    requestAnimationFrame(() => {
        taskBox.classList.add("show");
    });

    return taskBox;

}

module.exports = createTaskGroup;
