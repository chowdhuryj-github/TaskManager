
const { ipcRenderer } = require('electron');

function setUpWindowControls() {
    document.getElementById("minimize-button").addEventListener("click", () => {
        ipcRenderer.send("minimize");
    });

    // document.getElementById("maximize-button").addEventListener("click", () => {
    //     ipcRenderer.send("maximize");
    // });

    document.getElementById("close-button").addEventListener("click", () => {
        window.saveData?.();
        ipcRenderer.send("close");
    });

}

module.exports = setUpWindowControls;