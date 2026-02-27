
const questionsData = [
    { text: "I enjoy reading and writing stories.", type: "Linguistic" },
    { text: "I like solving math problems.", type: "Logical" },
    { text: "I enjoy visualizing things in my mind.", type: "Spatial" },
    { text: "I like sports or hands-on activities.", type: "Bodily" },
    { text: "Music is important to me.", type: "Musical" },
    { text: "I work well with other people.", type: "Interpersonal" },
    { text: "I understand my own feelings.", type: "Intrapersonal" },
    { text: "I enjoy nature and animals.", type: "Naturalistic" },

    { text: "I enjoy explaining my ideas to others.", type: "Linguistic" },
    { text: "I like puzzles and strategy games.", type: "Logical" },
    { text: "I enjoy drawing or designing.", type: "Spatial" },
    { text: "I learn better by doing.", type: "Bodily" },
    { text: "I remember songs easily.", type: "Musical" },
    { text: "I can sense how others feel.", type: "Interpersonal" },
    { text: "I reflect on my goals.", type: "Intrapersonal" },
    { text: "I care about environmental issues.", type: "Naturalistic" }
];

const questionsDiv = document.getElementById("questions");

// ====== create warning message ======
const warning = document.createElement("p");
warning.id = "warning";
warning.style.color = "#f87171"; // red
warning.style.fontWeight = "bold";
warning.style.display = "none";
warning.textContent = "Please answer all questions before submitting.";
document.getElementById("quizForm").insertBefore(warning, document.getElementById("submitBtn"));

// ====== create questions dynamically ======
questionsData.forEach((q, index) => {
    const div = document.createElement("div");
    div.className = "question";

    const p = document.createElement("p");
    p.textContent = (index + 1) + ". " + q.text;
    div.appendChild(p);

    const btnDiv = document.createElement("div");
    btnDiv.className = "buttons";

    // create 5 buttons for answers 1-5
    for (let i = 1; i <= 5; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = i;

        btn.onclick = function () {
            // remove selected from siblings
            btnDiv.querySelectorAll("button").forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            btnDiv.dataset.value = i;
            warning.style.display = "none"; // hide warning when user answers
            div.style.border = "none"; // remove red highlight if previously highlighted
        }

        btnDiv.appendChild(btn);
    }

    div.appendChild(btnDiv);
    questionsDiv.appendChild(div);
});

// ====== submit button logic ======
document.getElementById("submitBtn").addEventListener("click", () => {
    let allAnswered = true;
    const scores = {
        Linguistic: 0, Logical: 0, Spatial: 0, Bodily: 0,
        Musical: 0, Interpersonal: 0, Intrapersonal: 0, Naturalistic: 0
    };

    const questionDivs = document.querySelectorAll(".question");

    questionDivs.forEach((div, i) => {
        const val = div.querySelector(".buttons").dataset.value;
        if (!val) {
            allAnswered = false;
            div.style.border = "2px solid #f87171"; // highlight unanswered question
            div.style.padding = "10px";
        }
        const type = questionsData[i].type;
        scores[type] += parseInt(val || 0);
    });

    if (!allAnswered) {
        warning.style.display = "block"; // show warning
        window.scrollTo({ top: 0, behavior: 'smooth' }); // scroll to top so user sees warning
        return;
    }

    // calculate strongest intelligence
    const strongest = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

    // store result and redirect
    localStorage.setItem("strongestMI", strongest);
    window.location.href = "results.html";
});