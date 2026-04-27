

// function for creating task items for each container
function createTaskItem(tasksContainer) {

    // create a div to hold item and tags underneath
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task-div");

    // create a div to store all tags underneath
    const tagDiv = document.createElement("div");
    tagDiv.classList.add("tag-div")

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

    });

    // button that should remove a tag
    removeTagButton.addEventListener("click", () => {

        // get all tags inside tagDiv
        const tags = tagDiv.querySelectorAll(".tag-label");

        if(tags.length > 0) {
            tags[tags.length - 1].remove();
        }

        const updatedTags = tagDiv.querySelectorAll(".tag-label");

        if(updatedTags.length < 3) {
            addTagButton.classList.remove("hidden-add-tag");
            addTagButton.classList.add("add-tag-button");
            removeTagButton.classList.remove("hidden-remove-tag");
            removeTagButton.classList.add("remove-tag-button");
        }

        if(updatedTags.length == 0) {
            removeTagButton.classList.add("hidden-remove-tag");
            removeTagButton.classList.remove("remove-tag-button");
        }

    });

    // create a div to hold check button and item text
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("item-div");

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
    });

    // remove the item
    removeItemButton.addEventListener("click", () => {
        taskDiv.remove();
    });

    // create a item text
    const itemText = document.createElement("span");
    itemText.textContent = "New Item";
    itemText.classList.add("item-text");
    
    // adding a event listener to the check button
    checkButton.addEventListener("click", () => {

        const isChecked = checkButton.classList.toggle("clicked-check-button");
        itemText.classList.toggle("strikethrough");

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
            itemText.contentEditable = true;
            itemText.focus();
        }
    });

    itemDiv.appendChild(checkButton);
    itemDiv.appendChild(itemText);
    itemDiv.appendChild(importanceButton);
    itemDiv.appendChild(removeItemButton);
    taskDiv.append(itemDiv);
    taskDiv.append(tagDiv);
    tasksContainer.appendChild(taskDiv);

}

module.exports = createTaskItem;