
const { ipcRenderer } = require("electron");

async function setUpItineraryView(container) {

    const data = await ipcRenderer.invoke("load-data");

    const morningTasks = [];
    const afternoonTasks = [];
    const eveningTasks = [];

    data.taskGroups.forEach(group => {
    group.items.forEach(item => {

        if (item.time === "Morning") {
            morningTasks.push(item);
        } else if (item.time === "Afternoon") {
            afternoonTasks.push(item);
        } else if (item.time === "Evening") {
            eveningTasks.push(item);
        }

        });
    });

    container.innerHTML = "";

    // the entire view itself
    const viewDiv = document.createElement("div");
    viewDiv.classList.add("view-div");

    // the yellow div that holds the white box
    const yellowDiv = document.createElement("div");
    yellowDiv.classList.add("yellow-box-two");

    // the white box that holds the title
    const whiteBox = document.createElement("div");
    whiteBox.classList.add("white-box-two");
    whiteBox.textContent = "My Itinerary View";

    // consts of the morning, afternoon and evening tasks
    const allDiv = document.createElement("div");
    allDiv.classList.add("all-div");

    const morningDiv = document.createElement("div");
    const title = document.createElement("div");
    title.textContent = "My Morning Itinerary";
    title.classList.add("section-title");

    morningDiv.append(title);
    morningDiv.classList.add("morning-div");

    const redDivider = document.createElement("hr");
    redDivider.classList.add("red-divider");
    morningDiv.append(redDivider);

    const morningItemsContainer = document.createElement("div");
    morningItemsContainer.classList.add("items-container");

    morningTasks.forEach(item => {
        const el = createItineraryItem(item, data, "morning");
        morningItemsContainer.append(el);
    });

    morningDiv.append(morningItemsContainer);


    const afternoonDiv = document.createElement("div");
    afternoonDiv.textContent = "My Afternoon Itinerary";
    afternoonDiv.classList.add("afternoon-div");

    const greenDivider = document.createElement("hr");
    greenDivider.classList.add("green-divider");
    afternoonDiv.append(greenDivider);

    const afternoonItemsContainer = document.createElement("div");
    afternoonItemsContainer.classList.add("items-container");

    afternoonTasks.forEach(item => {
        const el = createItineraryItem(item, data, "afternoon");
        afternoonItemsContainer.append(el);
    });

    afternoonDiv.append(afternoonItemsContainer);


    const eveningDiv = document.createElement("div");
    eveningDiv.textContent = "My Evening Itinerary";
    eveningDiv.classList.add("evening-div");

    const purpleDivider = document.createElement("hr");
    purpleDivider.classList.add("purple-divider");
    eveningDiv.append(purpleDivider);

    const eveningItemsContainer = document.createElement("div");
    eveningItemsContainer.classList.add("items-container");

    eveningTasks.forEach(item => {
        const el = createItineraryItem(item, data, "evening");
        eveningItemsContainer.append(el);
    });

    eveningDiv.append(eveningItemsContainer);

    yellowDiv.append(whiteBox);
    allDiv.append(morningDiv);
    allDiv.append(afternoonDiv);
    allDiv.append(eveningDiv);

    viewDiv.append(yellowDiv);
    viewDiv.append(allDiv);

    container.append(viewDiv);


}

function createItineraryItem(item, data, section) {
    
    const itemDiv = document.createElement("div");
    itemDiv.style.display = "flex";
    itemDiv.classList.add("itinerary-item");
    itemDiv.style.alignItems = "center";
    itemDiv.style.gap = "6px";

    const checkButton = document.createElement("button");
    checkButton.classList.add(section + "-check");

    if (item.completed) {
        checkButton.classList.add("clicked-check-button");
        checkButton.textContent = "*";
    }

    const itemText = document.createElement("span");
    itemText.textContent = item.text;
    itemText.classList.add("task-text");


    if (item.completed) {
        itemText.classList.add("strikethrough");
    }

    checkButton.addEventListener("click", () => {
        const isChecked = checkButton.classList.toggle("clicked-check-button");
        itemText.classList.toggle("strikethrough");

        if (isChecked) {
            checkButton.textContent = "*";
        } else {
            checkButton.textContent = "";
        }

        item.completed = isChecked;
        ipcRenderer.send("save-data", data);

        setTimeout(() => {
            window.refreshView1();
        }, 50);
    });

    itemDiv.append(checkButton, itemText);
    
    requestAnimationFrame(() => {
        itemDiv.classList.add("show");
    });

    return itemDiv;
}

module.exports = setUpItineraryView;