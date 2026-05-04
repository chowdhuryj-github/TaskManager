
const { ipcRenderer } = require("electron");

async function setUpFilterView(container) {

    container.innerHTML = "";

    // the yellow div that holds the white box
    const yellowDiv = document.createElement("div");
    yellowDiv.classList.add("yellow-box-two");

    // the white box that holds the title
    const whiteBox = document.createElement("div");
    whiteBox.classList.add("white-box-two");
    whiteBox.textContent = "Filter View";


    // div to hold filter buttons
    const filterDiv = document.createElement("div");
    filterDiv.classList.add("filter-box");
    filterDiv.style.paddingTop = "10px";

    // importance !, !! and !!! filters
    const importanceOneButton = document.createElement("button");
    importanceOneButton.classList.add("importance-one-button");
    importanceOneButton.textContent = "!";

    const importanceTwoButton = document.createElement("button");
    importanceTwoButton.classList.add("importance-two-button");
    importanceTwoButton.textContent = "!!";

    const importanceThreeButton = document.createElement("button");
    importanceThreeButton.classList.add("importance-three-button");
    importanceThreeButton.textContent = "!!!";


    // shown only importance ! items
    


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
        filterDiv.append(tagButton);
    });


    yellowDiv.append(whiteBox);

    container.append(yellowDiv);
    container.append(filterDiv);



}

module.exports = setUpFilterView;