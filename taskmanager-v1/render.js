
const { ipcRenderer } = require("electron");

const createTaskItem = require("./taskItem");
const setUpItineraryView = require("./itineraryView");
const setUpFilterView = require("./filterView");

// import windowControls.js and taskGroup.js
const setUpWindowControls = require("./windowControls");
const createTaskGroup = require("./taskGroup");

// allow for window to be closed, minimized and exited
setUpWindowControls();

const button = document.getElementById("add-button");
const container = document.getElementById("view-1");

const view1 = document.getElementById("view-1");
const view2 = document.getElementById("view-2");
const view3 = document.getElementById("view-3");

view1.classList.add("task-view");
view2.classList.add("calendar-view");

const taskBtn = document.getElementById("task-view");
const calendarBtn = document.getElementById("calendar-view");
const filterBtn = document.getElementById("filter-view");

const createGroupBox = document.querySelector(".yellow-box");


function switchView(activeView) {
    [view1, view2, view3].forEach(v => v.classList.add("hidden"));
    activeView.classList.remove("hidden");

    if(activeView === view1) {
        createGroupBox.classList.remove("hidden");
    } else {
        createGroupBox.classList.add("hidden");
    }

}

function setActiveButton(activeBtn) {
    [taskBtn, calendarBtn, filterBtn].forEach(btn => {

        btn.classList.remove("selected-view");
        btn.classList.add("view-button");
    });

    activeBtn.classList.remove("view-button");
    activeBtn.classList.add("selected-view");
}

taskBtn.addEventListener("click", () => {
    refreshView1();  
    switchView(view1);
    setActiveButton(taskBtn);
});

calendarBtn.addEventListener("click", () => {
    saveData();

    switchView(view2);
    setActiveButton(calendarBtn);
    setUpItineraryView(view2);
});

filterBtn.addEventListener("click", () => {



    switchView(view3);
    setActiveButton(filterBtn);
    setUpFilterView(view3);
});



// allow for creating a task group
button.addEventListener("click", () => {
    createTaskGroup(container);

    // save after creating
    saveData();
});

// function to save the data
function collectData() {

    const groups = document.querySelectorAll(".task-box");
    const taskGroups = [];

    groups.forEach(group => {

        const name = group.querySelector(".header-div span").textContent;

        const items = [];
        const taskItems = group.querySelectorAll(".task-div");

        taskItems.forEach(item => {

            const text = item.querySelector(".item-text").textContent;
            const completed = item.querySelector(".check-button").classList.contains("clicked-check-button");
            const time = item.querySelector(".time-button").textContent;

            const importanceText = item.querySelector(".importance-button").textContent;
            const levels = ["!", "!!", "!!!"];
            const importance = levels.indexOf(importanceText);

            const tagElements = item.querySelectorAll(".tag-label");
            const tags = Array.from(tagElements).map(tag => tag.textContent);

            const noteWrapper = item.querySelector(".note-wrapper");
            let note = "";

            if (noteWrapper && noteWrapper.style.display !== "none") {
                const noteElement = noteWrapper.querySelector(".note-text");
                if (noteElement) {
                    note = noteElement.textContent;
                }
            }

            items.push({text, completed, importance, tags, time, note});

        });

        taskGroups.push({name, items});

    });

    return { taskGroups };

}


// reads everything on application and sends data to electron
function saveData() {
    const data = collectData();
    ipcRenderer.send("save-data", data);
}

window.saveData = saveData;


// allow for auto-saving everytime user interacts
document.addEventListener("input", saveData);

async function loadData() {
    const data = await ipcRenderer.invoke("load-data");
    return data;
}


// recreate the UI
async function initializeApp() {

    const data = await loadData();

    data.taskGroups.forEach(group => {

        const taskBox = createTaskGroup(container);

        const title = taskBox.querySelector(".header-div span");
        title.textContent = group.name;

        const tasksContainer = taskBox.querySelector(".tasks-container");

        group.items.forEach(item => {

            const taskDiv = createTaskItem(tasksContainer);

            const timeButton = taskDiv.querySelector(".time-button");
            timeButton.textContent = item.time;

            const itemText = taskDiv.querySelector(".item-text");
            itemText.textContent = item.text;

            if (item.completed) {
                const checkButton = taskDiv.querySelector(".check-button");
                checkButton.classList.add("clicked-check-button");
                checkButton.textContent = "*";
                itemText.classList.add("strikethrough");
            }

            const importanceButton = taskDiv.querySelector(".importance-button");
            const levels = ["!", "!!", "!!!"];
            importanceButton.textContent = levels[item.importance];

            const tagDiv = taskDiv.querySelector(".tag-div");
            const tagButton = taskDiv.querySelector(".tag-button");
            const removeTagButton = tagDiv.querySelector("button:last-child");
            const addTagButton = tagDiv.querySelector("button:first-child");

            item.tags.forEach(tagText => {
                const tag = document.createElement("span");
                tag.textContent = tagText;
                tag.classList.add("tag-label");

                tagDiv.insertBefore(tag, removeTagButton);
                tag.getBoundingClientRect();
                tag.classList.add("show");

                tag.addEventListener("click", () => {
                    tag.contentEditable = true;
                    tag.focus();
                });
            });

            if (item.tags.length > 0) {
                tagDiv.style.display = "flex";        // show tags
                tagButton.style.display = "none";     // hide "Tag" button

                addTagButton.classList.remove("hidden-add-tag");
                addTagButton.classList.add("add-tag-button");

                removeTagButton.classList.remove("hidden-remove-tag");
                removeTagButton.classList.add("remove-tag-button");
            }

            if (item.note && item.note.trim() !== "") {
                const noteButton = taskDiv.querySelector(".note-button");
                const noteDiv = taskDiv.querySelector(".note-div");
                const noteWrapper = taskDiv.querySelector(".note-wrapper");
                const removeNoteButton = taskDiv.querySelector(".remove-note-button");
                const tagDiv = taskDiv.querySelector(".tag-div");

                noteDiv.replaceChildren();

                const noteText = document.createElement("span");
                noteText.classList.add("note-text");
                noteText.textContent = item.note;
                noteText.contentEditable = !item.completed;

                if (item.completed) {
                    noteText.classList.add("strikethrough");
                }

                noteText.addEventListener("input", () => {
                    window.saveData();
                });

                noteDiv.appendChild(noteText);

                noteDiv.classList.remove("removing");
                requestAnimationFrame(() => {
                    noteDiv.classList.add("show");
                });

                noteWrapper.style.display = "flex";
                noteDiv.style.display = "flex";
                noteButton.style.display = "none";

                noteButton.style.display = "none";
                noteWrapper.style.display = "flex";
                noteDiv.style.display = "flex";

                taskDiv.insertBefore(noteWrapper, tagDiv);
            } else {
                const noteButton = taskDiv.querySelector(".note-button");
                const noteWrapper = taskDiv.querySelector(".note-wrapper");

                noteButton.style.display = "inline-block";
                noteWrapper.style.display = "none";
            }

        });

    });
}

function refreshView1() {
    view1.innerHTML = "";
    initializeApp();
}

window.refreshView1 = refreshView1;

window.refreshView2 = () => {
    setUpItineraryView(view2);
};

initializeApp();
switchView(view1);
setActiveButton(taskBtn);
