

// function for creating task items for each container
function createTaskItem(tasksContainer) {

    // create a div to hold item and tags underneath
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task-div");

    // create a div to store all tags underneath
    const tagDiv = document.createElement("div");
    tagDiv.classList.add("tag-div");
    tagDiv.style.display = "none";

    // create a div to store a note about the item
    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note-div");
    noteDiv.style.display = "none";

    const noteWrapper = document.createElement("div");
    noteWrapper.classList.add("note-wrapper");

    // a div to store the note, tag and importance button
    const controlsDiv = document.createElement("div");
    controlsDiv.classList.add("controls-div");

    // mechanism to make that div appear and disappear
    const toggleControlsButton = document.createElement("button");
    toggleControlsButton.classList.add("toggle-controls-button");
    toggleControlsButton.textContent = "<";

    toggleControlsButton.addEventListener("click", () => {
        controlsDiv.classList.toggle("show");

        const isShown = controlsDiv.classList.contains("show");
        toggleControlsButton.textContent = isShown ? ">" : "<";
    });


    // plus button to allow user to create tags
    const addTagButton = document.createElement("button");
    addTagButton.textContent = "+";
    addTagButton.classList.add("add-tag-button");

    // remove tag button to remove tags
    const removeTagButton = document.createElement("button");
    removeTagButton.textContent = "-";
    removeTagButton.classList.add("hidden-remove-tag");
    
    tagDiv.append(addTagButton);
    tagDiv.append(removeTagButton);

    // create a tag button
    const tagButton = document.createElement("button");
    tagButton.classList.add("tag-button");
    tagButton.textContent = "Tag";

    // create a note button
    const noteButton = document.createElement("button");
    noteButton.classList.add("note-button");
    noteButton.textContent = "Note";

    // create a remove note button
    const removeNoteButton = document.createElement("button");
    removeNoteButton.classList.add("remove-note-button");
    removeNoteButton.textContent = "-";

    // white div
    const whiteDiv = document.createElement("div");
    whiteDiv.style.width = "25px";

    tagButton.addEventListener("click", () => {

        tagButton.style.display = "none";
        tagDiv.style.display = "flex";

        const tag = document.createElement("span");
        tag.textContent = "Tag";
        tag.classList.add("tag-label");

        tagDiv.insertBefore(tag, removeTagButton);
        tag.getBoundingClientRect();
        tag.classList.add("show");

        addTagButton.classList.remove("hidden-add-tag");
        addTagButton.classList.add("add-tag-button");

        removeTagButton.classList.remove("hidden-remove-tag");
        removeTagButton.classList.add("remove-tag-button");

        tag.addEventListener("click", () => {
            tag.spellcheck = false;
            tag.contentEditable = true;
            tag.focus();
        });


    });


    noteButton.addEventListener("click", () => {

        noteDiv.innerHTML = "";

        noteButton.style.display = "none";
        noteDiv.style.display = "flex";
        noteWrapper.style.display = "flex";

        const noteText = document.createElement("span");
        noteText.spellcheck = false;
        noteText.classList.add("note-text");
        noteText.textContent = "New Note";

        const isChecked = taskDiv.querySelector(".check-button").classList.contains("clicked-check-button");
        noteText.contentEditable = !isChecked;

        if (isChecked) {
            noteText.classList.add("strikethrough");
        }

        noteText.addEventListener("input", () => {
            window.saveData();
        });

        // prevent user from adding new lines
        noteText.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.keyCode === 13) {
                e.preventDefault();
                e.stopPropagation();
            }
        });

        noteDiv.appendChild(noteText);
        taskDiv.insertBefore(noteWrapper, tagDiv);

        noteDiv.classList.remove("removing");
        requestAnimationFrame(() => {
            noteDiv.classList.add("show");
        });

        window.saveData();

    });


    removeNoteButton.addEventListener("click", () => {

        noteDiv.classList.remove("show");
        noteDiv.classList.add("removing");

        setTimeout(() => {
            noteWrapper.style.display = "none";
            noteButton.style.display = "inline-block";
        }, 200);

        window.saveData();
    });


    // button should add tags that allow user to set the tags
    addTagButton.addEventListener("click", () => {

        // all existing tags, grab them
        const tags = tagDiv.querySelectorAll(".tag-label");

         if (tags.length >= 3) {
            return;
         }

        // creating a span
        const tag = document.createElement("span");
        tag.textContent = "Tag";
        tag.classList.add("tag-label");


        // adding new element before existing element
        tagDiv.insertBefore(tag, removeTagButton);

        // forces an update
        tag.getBoundingClientRect();
        tag.classList.add("show");

        const updatedTags = tagDiv.querySelectorAll(".tag-label");

        if(updatedTags.length >= 3) {
            addTagButton.classList.remove("add-tag-button");
            addTagButton.classList.add("hidden-add-tag");
            removeTagButton.classList.add("remove-tag-button");
        }

        if(updatedTags.length > 0) {
            removeTagButton.classList.remove("hidden-remove-tag");
            removeTagButton.classList.add("remove-tag-button");
        }

        // allow tag to be editable
        tag.addEventListener("click", () => {
            tag.contentEditable = true;
            tag.focus();
        });

        window.saveData();

    });

    // button that should remove a tag
    removeTagButton.addEventListener("click", () => {

        // get all tags inside tagDiv
        const tags = tagDiv.querySelectorAll(".tag-label");

        if(tags.length > 0) {
            const lastTag = tags[tags.length - 1];

            lastTag.classList.add("removing");
            setTimeout(() => {

                lastTag.remove();

                const updatedTags = tagDiv.querySelectorAll(".tag-label");

                if (updatedTags.length === 0) {
                    removeTagButton.classList.add("hidden-remove-tag");
                    removeTagButton.classList.remove("remove-tag-button");
                    
                    addTagButton.classList.add("hidden-add-tag");
                    addTagButton.classList.remove("add-tag-button");

                    tagDiv.style.display = "none";
                    tagButton.style.display = "inline-block";
                }

                if (updatedTags.length < 3) {
                    addTagButton.classList.remove("hidden-add-tag");
                    addTagButton.classList.add("add-tag-button");
                }

                if (updatedTags.length > 0) {
                    removeTagButton.classList.remove("hidden-remove-tag");
                    removeTagButton.classList.add("remove-tag-button");
                } else {
                    removeTagButton.classList.add("hidden-remove-tag");
                    removeTagButton.classList.remove("remove-tag-button");
                }

            }, 180);
        }


    });

    // create a div to hold check button and item text
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("item-div");

    // create a time button
    const timeButton = document.createElement("button");
    timeButton.classList.add("time-button");

    const timings = ["Morning", "Afternoon", "Evening"]
    let timeCurrent = 0

    timeButton.textContent = timings[timeCurrent];

    timeButton.addEventListener("click", () => {

        timeCurrent = (timeCurrent + 1) % timings.length;
        timeButton.textContent = timings[timeCurrent];
        window.saveData();
        
    });

    // create a check button
    const checkButton = document.createElement("button");
    checkButton.classList.add("check-button");

    // create a remove item button
    const removeItemButton = document.createElement("button");
    removeItemButton.classList.add("remove-item-button");
    removeItemButton.textContent = "-";

    // setting importance level for an item
    const importanceButton = document.createElement("button");
    importanceButton.classList.add("importance-button");

    const levels = ["!", "!!", "!!!"];
    let current = 0;

    importanceButton.textContent = levels[current];

    importanceButton.addEventListener("click", () => {
        current = (current + 1) % levels.length;
        importanceButton.textContent = levels[current];
        window.saveData();
    });

    // remove the item
    removeItemButton.addEventListener("click", () => {

        taskDiv.style.height = taskDiv.offsetHeight + "px";
        taskDiv.getBoundingClientRect();
        taskDiv.classList.add("removing");

        setTimeout(() => {
            taskDiv.remove();
        }, 350)

    });

    // create a item text
    const itemText = document.createElement("span");
    itemText.textContent = "New Item";
    itemText.classList.add("item-text");
    itemText.style.overflow = "hidden";
    itemText.style.whiteSpace = "nowrap";
    itemText.style.textOverflow = "ellipsis";
    itemText.style.maxWidth = "1000px";

    // prevent user from adding new lines
    itemText.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
        }
    });
    
    // adding a event listener to the check button
    checkButton.addEventListener("click", () => {

        const isChecked = checkButton.classList.toggle("clicked-check-button");
        itemText.classList.toggle("strikethrough");

        const noteText = taskDiv.querySelector(".note-text");

        if(noteText) {
            noteText.classList.toggle("strikethrough");
            noteText.contentEditable = !isChecked;
        }

        if(isChecked) {
            checkButton.textContent = "*";
            itemText.contentEditable = false;
        } else {
            checkButton.textContent = "";
            itemText.contentEditable = true;
        }

    });

    itemText.addEventListener("click", () => {
        if (!itemText.classList.contains("strikethrough")) {
            itemText.spellcheck = false;
            itemText.contentEditable = true;
            itemText.focus();
        }
    }); 

    itemDiv.appendChild(checkButton);
    itemDiv.appendChild(itemText);

    controlsDiv.appendChild(noteButton);
    controlsDiv.appendChild(tagButton);
    controlsDiv.appendChild(timeButton);
    controlsDiv.appendChild(importanceButton);

    itemDiv.appendChild(controlsDiv);

    itemDiv.appendChild(toggleControlsButton);
    itemDiv.appendChild(removeItemButton);
    taskDiv.append(itemDiv);
    taskDiv.append(tagDiv);
    tasksContainer.appendChild(taskDiv);

    noteWrapper.style.display = "none";
    noteWrapper.appendChild(whiteDiv);
    noteWrapper.appendChild(noteDiv);
    noteWrapper.appendChild(removeNoteButton);

    taskDiv.insertBefore(noteWrapper, tagDiv);

    requestAnimationFrame(() => {
        taskDiv.classList.add("show");
    });

    return taskDiv;

}

module.exports = createTaskItem;
