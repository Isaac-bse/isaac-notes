const noteArea = document.getElementById("noteArea");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");

//Clear notes
clearBtn.addEventListener("click", () => {
    noteArea.value = "";
});

//Save notes to local storage
saveBtn.addEventListener("click", () => {
    localStorage.setItem("myNote",noteArea.value);
    alert("Note saved!");
});

//Load notes from local storage
loadBtn.addEventListener("click", () => {
const savedNote = localStorage.getItem("myNote");
if (savedNote) {
    noteArea.value = savedNote;
}
else {
    alert("No saved note found.");
}
});