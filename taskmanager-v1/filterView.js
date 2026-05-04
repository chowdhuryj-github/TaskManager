


async function setUpFilterView(container) {

    container.innerHTML = "";

    // the yellow div that holds the white box
    const yellowDiv = document.createElement("div");
    yellowDiv.classList.add("yellow-box-two");

    // the white box that holds the title
    const whiteBox = document.createElement("div");
    whiteBox.classList.add("white-box-two");
    whiteBox.textContent = "Filter View";

    yellowDiv.append(whiteBox);
    container.append(yellowDiv);

    // div to hold filter button
    filterButtonDiv = document.createElement("")



}

module.exports = setUpFilterView;