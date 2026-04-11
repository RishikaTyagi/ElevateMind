const moodData = JSON.parse(localStorage.getItem('moodData')) || {};
let selectedDate = new Date().toISOString().split("T")[0];
const moodMap = {
    happy: 5,
    sad: 1,
    angry: 2,
    neutral: 3,
    excited: 4,
    tired: 2,
    anxious: 2,
    calm: 4,
    overwhelmed: 1,
    bored: 2
};

// Elements
const moodEmojis = document.querySelectorAll(".emoji");
const saveBtn = document.getElementById("saveMood");
const moodCalendar = document.getElementById("moodCalendar");
const calendarBody = document.getElementById("calendarBody");
const graphCanvas = document.getElementById("moodGraph");
const graphTypeBtn = document.getElementById("graphTypeToggle");

// Optional Fields
const noteInput = document.getElementById("note");
const peopleInput = document.getElementById("people");
const placeInput = document.getElementById("place");
const activityInput = document.getElementById("activity");

// Helper: Get mood color
function getMoodColor(mood) {
    const colors = {
        happy: "#A5D6A7",
        sad: "#90CAF9",
        angry: "#EF9A9A",
        neutral: "#E0E0E0",
        excited: "#FFD54F",
        tired: "#B39DDB",
        anxious: "#FFAB91",
        calm: "#80CBC4",
        overwhelmed: "#F48FB1",
        bored: "#CE93D8"
    };
    return colors[mood] || "#ccc";
}

// Save mood
saveBtn.addEventListener("click", () => {
    const selectedEmoji = document.querySelector(".emoji.selected");
    if (!selectedEmoji) {
        alert("Please select a mood emoji.");
        return;
    }
    const mood = selectedEmoji.dataset.mood;
    const note = noteInput.value;
    const people = peopleInput.value;
    const place = placeInput.value;
    const activity = activityInput.value;

    moodData[selectedDate] = { mood, note, people, place, activity };
    localStorage.setItem("moodData", JSON.stringify(moodData));
    updateCalendar();
    updateGraph(currentGraphType);
    alert("Mood saved!");
});

// Emoji selection
moodEmojis.forEach((emoji) => {
    emoji.addEventListener("click", () => {
        moodEmojis.forEach(e => e.classList.remove("selected"));
        emoji.classList.add("selected");
    });
});

// Calendar render
function updateCalendar() {
    calendarBody.innerHTML = "";
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    const startDate = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let row = document.createElement("tr");

    for (let i = 0; i < startDate; i++) {
        row.appendChild(document.createElement("td"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        if (row.children.length === 7) {
            calendarBody.appendChild(row);
            row = document.createElement("tr");
        }

        const cell = document.createElement("td");
        const cellDate = new Date(year, month, day).toISOString().split("T")[0];

        cell.textContent = day;
        if (moodData[cellDate]) {
            cell.style.backgroundColor = getMoodColor(moodData[cellDate].mood);
            cell.title = moodData[cellDate].mood;
        }

        cell.addEventListener("click", () => {
            selectedDate = cellDate;
            loadMoodForDate(cellDate);
        });

        row.appendChild(cell);
    }

    if (row.children.length > 0) {
        calendarBody.appendChild(row);
    }
}

function loadMoodForDate(date) {
    const data = moodData[date];
    if (data) {
        moodEmojis.forEach(e => e.classList.remove("selected"));
        const moodEmoji = document.querySelector(`.emoji[data-mood='${data.mood}']`);
        if (moodEmoji) moodEmoji.classList.add("selected");

        noteInput.value = data.note || "";
        peopleInput.value = data.people || "";
        placeInput.value = data.place || "";
        activityInput.value = data.activity || "";
    } else {
        moodEmojis.forEach(e => e.classList.remove("selected"));
        noteInput.value = "";
        peopleInput.value = "";
        placeInput.value = "";
        activityInput.value = "";
    }
    updateGraph(currentGraphType);
}

// Mood Graph (Chart.js)
let moodChart = null;
let currentGraphType = 'weekly';

function updateGraph(type = "weekly") {
    const labels = [];
    const moodValues = [];

    const today = new Date(selectedDate);
    const year = today.getFullYear();
    const month = today.getMonth();
    const date = today.getDate();

    if (type === "weekly") {
        for (let i = 6; i >= 0; i--) {
            const d = new Date(year, month, date - i);
            const key = d.toISOString().split("T")[0];
            labels.push(key);
            moodValues.push(moodData[key] ? moodMap[moodData[key].mood] : null);
        }
    } else {
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        for (let d = 1; d <= daysInMonth; d++) {
            const key = new Date(year, month, d).toISOString().split("T")[0];
            labels.push(key);
            moodValues.push(moodData[key] ? moodMap[moodData[key].mood] : null);
        }
    }

    if (moodChart) moodChart.destroy();

    moodChart = new Chart(graphCanvas, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Mood Level",
                data: moodValues,
                fill: true,
                borderColor: "#4CAF50",
                backgroundColor: "rgba(76, 175, 80, 0.2)",
                tension: 0.3,
                pointRadius: 4,
                pointHoverRadius: 6,
            }]
        },
        options: {
            scales: {
                y: {
                    min: 0,
                    max: 5,
                    ticks: {
                        stepSize: 1,
                        callback: function (value) {
                            const moods = ["", "Sad", "Angry", "Neutral", "Excited", "Happy"];
                            return moods[value] || "";
                        }
                    }
                }
            }
        }
    });
}

// Graph toggle button
graphTypeBtn.addEventListener("click", () => {
    currentGraphType = currentGraphType === "weekly" ? "monthly" : "weekly";
    updateGraph(currentGraphType);
});

// Init on load
updateCalendar();
loadMoodForDate(selectedDate);