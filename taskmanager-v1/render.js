

// import windowControls.js and taskGroup.js
const setUpWindowControls = require("./windowControls");
const createTaskGroup = require("./taskGroup");

// allow for window to be closed, minimized and exited
setUpWindowControls();

const button = document.getElementById("add-button");
const container = document.getElementById("groups-container");

// allow for creating a task group
button.addEventListener("click", () => {
    createTaskGroup(container);
});