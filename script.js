
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if (taskInput.value === "") return;

    let li = document.createElement("li");
    li.innerText = taskInput.value;
    taskList.appendChild(li);

    taskInput.value = "";
}

let water = 0;

function addWater() {
    water++;
    document.getElementById("waterCount").innerText = water;
}


function updateMood() {
    let mood = document.getElementById("moodSelect").value;
    let moodText = document.getElementById("moodResult");
    let audio = document.getElementById("audioPlayer");
    let songName = document.getElementById("songName");

    if (mood === "") {
        moodText.innerText = "Current mood: —";
        audio.src = "";
        songName.innerText = "No song playing";
        return;
    }

    if (mood === "happy") {
        moodText.innerText = "Current mood: 😊 Happy";
        audio.src = "music/happy.mp3";
        songName.innerText = "🎶 Happy Vibes";
    }

    else if (mood === "sad") {
        moodText.innerText = "Current mood: 😔 Sad";
        audio.src = "music/sad.mp3";
        songName.innerText = "🎶 Soft Sad Music";
    }

    else if (mood === "stressed") {
        moodText.innerText = "Current mood: 😤 Stressed";
        audio.src = "music/calm.mp3";
        songName.innerText = "🎶 Calm & Relax";
    }

    else if (mood === "focused") {
        moodText.innerText = "Current mood: 🧠 Focused";
        audio.src = "music/focus.mp3";
        songName.innerText = "🎶 Focus Music";
    }

    audio.play();
}
