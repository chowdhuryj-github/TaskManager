
const { ipcRenderer } = require("electron");

async function setUpFilterView(container) {

    container.innerHTML = "";

    // the yellow div that holds the white box
    const yellowDiv = document.createElement("div");
    yellowDiv.classList.add("yellow-box-two");

    // the white box that holds the title
    const whiteBox = document.createElement("div");
    whiteBox.classList.add("white-box-two");
    whiteBox.textContent = "My Filter View";


    // div to hold filter buttons
    const filterDiv = document.createElement("div");
    filterDiv.classList.add("filter-box");
    filterDiv.style.paddingTop = "10px";

    // importance !, !! and !!! filters
    const importanceOneButton = document.createElement("button");
    importanceOneButton.classList.add("importance-button", "importance-one-button");
    importanceOneButton.textContent = "!";

    const importanceTwoButton = document.createElement("button");
    importanceTwoButton.classList.add("importance-button", "importance-two-button");
    importanceTwoButton.textContent = "!!";

    const importanceThreeButton = document.createElement("button");
    importanceThreeButton.classList.add("importance-button", "importance-three-button");
    importanceThreeButton.textContent = "!!!";

    const resultsDiv = document.createElement("div");
    resultsDiv.classList.add("filter-results");
    container.append(resultsDiv);


    // mechanism for importance button one
    importanceOneButton.addEventListener("click", async () => {

        const isActive = importanceOneButton.classList.toggle("importance-button-toggle");
        clearButtons(importanceOneButton, ".importance-button", "importance-button-toggle");

        if (!isActive) {
            resultsDiv.innerHTML = "";
            return;
        }

        const importanceOneDiv = document.createElement("div");
        importanceOneDiv.textContent = "Low Priority Tasks";
        importanceOneDiv.classList.add("importance-div");

        const greenDivider = document.createElement("hr");
        greenDivider.classList.add("green-divider");

        const itemsContainer = document.createElement("div");
        itemsContainer.classList.add("items-container");

        importanceOneDiv.append(greenDivider);

        const data = await ipcRenderer.invoke("load-data");
        data.activeFilter = 0; 
        ipcRenderer.send("save-data", data);

        resultsDiv.innerHTML = "";
        resultsDiv.appendChild(importanceOneDiv);

        data.taskGroups.forEach(group => {
            group.items.forEach(item => {
                if (item.importance === 0) {
                    const el = createItineraryItem(item, data, "afternoon");
                    itemsContainer.append(el);
                    resultsDiv.appendChild(itemsContainer);
                }
            });
        });

    });


    // mechanism for importance button two
    importanceTwoButton.addEventListener("click", async () => {

        const isActive = importanceTwoButton.classList.toggle("importance-button-toggle");
        clearButtons(importanceTwoButton, ".importance-button", "importance-button-toggle");


        if (!isActive) {
            resultsDiv.innerHTML = "";
            return;
        }

        const importanceTwoDiv = document.createElement("div");
        importanceTwoDiv.textContent = "Medium Priority Tasks";
        importanceTwoDiv.classList.add("importance-div");

        const greenDivider = document.createElement("hr");
        greenDivider.classList.add("green-divider");

        const itemsContainer = document.createElement("div");
        itemsContainer.classList.add("items-container");

        importanceTwoDiv.append(greenDivider);

        const data = await ipcRenderer.invoke("load-data");
        data.activeFilter = 1; 
        ipcRenderer.send("save-data", data);

        resultsDiv.innerHTML = "";
        resultsDiv.appendChild(importanceTwoDiv);

        data.taskGroups.forEach(group => {
            group.items.forEach(item => {
                if (item.importance === 1) {
                    const el = createItineraryItem(item, data, "afternoon");
                    itemsContainer.append(el);
                    resultsDiv.appendChild(itemsContainer);
                }
            });
        });

    });


     // mechanism for importance button two
    importanceThreeButton.addEventListener("click", async () => {

        const isActive = importanceThreeButton.classList.toggle("importance-button-toggle");
        clearButtons(importanceThreeButton, ".importance-button", "importance-button-toggle");


        if (!isActive) {
            resultsDiv.innerHTML = "";
            return;
        }

        const importanceThreeDiv = document.createElement("div");
        importanceThreeDiv.textContent = "High Priority Tasks";
        importanceThreeDiv.classList.add("importance-div");

        const greenDivider = document.createElement("hr");
        greenDivider.classList.add("green-divider");

        const itemsContainer = document.createElement("div");
        itemsContainer.classList.add("items-container");

        importanceThreeDiv.append(greenDivider);

        const data = await ipcRenderer.invoke("load-data");
        data.activeFilter = 2; 
        ipcRenderer.send("save-data", data);

        resultsDiv.innerHTML = "";
        resultsDiv.appendChild(importanceThreeDiv);

        data.taskGroups.forEach(group => {
            group.items.forEach(item => {
                if (item.importance === 2) {
                    const el = createItineraryItem(item, data, "filter");
                    itemsContainer.append(el);
                    resultsDiv.appendChild(itemsContainer);
                }
            });
        });

    });


    // filtering items by their given tag
    function filterByTag(data, tag) {

        const results = [];

        data.taskGroups.forEach(group => {
            group.items.forEach(item => {
                if (item.tags && item.tags.includes(tag)) {
                    results.push(item);
                }
            });
        });

        return results;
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
        

    // to clear the buttons
    function clearButtons(activeButton, selector, activeClass) {
        document.querySelectorAll(selector).forEach(btn => {
            if (btn !== activeButton) {
                btn.classList.remove(activeClass);
            }
        });
    }

    filterDiv.append(importanceOneButton);
    filterDiv.append(importanceTwoButton);
    filterDiv.append(importanceThreeButton);


    // loading all the tags and converting them into buttons
    const data = await ipcRenderer.invoke("load-data");
    const allTags = [];

    data.taskGroups.forEach(group => {
        group.items.forEach(item => {
            if(item.tags && item.tags.length > 0) {
                allTags.push(...item.tags);
            }
        });
    });

    const uniqueTags = [...new Set(allTags)];

    uniqueTags.forEach(tag => {
        const tagButton = document.createElement("button");
        tagButton.textContent = tag;
        tagButton.classList.add("filter-tag-button");

        // allowing filtering by tags
        tagButton.addEventListener("click", async () => {

            clearButtons(tagButton, ".filter-tag-button", "tag-filter-button-toggle");
            const isActive = tagButton.classList.toggle("tag-filter-button-toggle");

            if (!isActive) {
                resultsDiv.innerHTML = "";
                return;
            }

            const tagFilterDiv = document.createElement("div");
            tagFilterDiv.textContent = `Tag: ${tag}`;
            tagFilterDiv.classList.add("tag-filter-div");

            const blueDivider = document.createElement("hr");
            blueDivider.classList.add("blue-divider");

            const itemsContainer = document.createElement("div");
            itemsContainer.classList.add("items-container");

            tagFilterDiv.append(blueDivider);

            const data = await ipcRenderer.invoke("load-data");
            const filteredItems = filterByTag(data, tag);

            resultsDiv.innerHTML = "";
            resultsDiv.appendChild(tagFilterDiv);
            resultsDiv.appendChild(itemsContainer); 

            filteredItems.forEach(item => {
                const el = createItineraryItem(item, data, "filter");
                itemsContainer.appendChild(el);
            });

        });

        filterDiv.append(tagButton);
    });


    yellowDiv.append(whiteBox);

    container.append(yellowDiv);
    container.append(filterDiv);
    container.append(resultsDiv);

    const savedData = await ipcRenderer.invoke("load-data");

    if (savedData.activeFilter === 0) {
        importanceOneButton.click();
    }
    if (savedData.activeFilter === 1) {
        importanceTwoButton.click();
    }
    if (savedData.activeFilter === 2) {
        importanceThreeButton.click();
    }

}

module.exports = setUpFilterView;