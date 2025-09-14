// Quiz Data
const quizData = [
    {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style System", "Creative Styling Sheet"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which language is used for web scripting?",
        options: ["Python", "JavaScript", "C++"],
        answer: "JavaScript"
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    let q = quizData[currentQuestion];
    document.getElementById("question").textContent = q.question;
    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    q.options.forEach(opt => {
        let btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(opt);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selected) {
    if (selected === quizData[currentQuestion].answer) {
        score++;
    }
    document.getElementById("score").textContent = "Score: " + score;
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz-container").innerHTML = "<h3>Quiz Completed! Final Score: " + score + "</h3>";
    }
}

window.onload = loadQuestion;

// Fetch API Example (Joke API)
function fetchJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(response => response.json())
        .then(data => {
            document.getElementById("joke").textContent = data.setup + " - " + data.punchline;
        })
        .catch(error => {
            document.getElementById("joke").textContent = "Error fetching joke.";
        });
}
