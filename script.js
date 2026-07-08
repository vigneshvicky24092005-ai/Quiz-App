
// Current Question Index
let currentQuestion = 0;

// Load Previous Answers
let answers = JSON.parse(localStorage.getItem("answers")) || [];

// HTML Elements
const question = document.getElementById("question");
const options = document.getElementById("options");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const timer = document.getElementById("timer");

// Display Question
function loadQuestion() {

    let q = questions[currentQuestion];

    question.innerHTML = q.question;

    options.innerHTML = "";

    q.options.forEach((option, index) => {

        let checked = answers[currentQuestion] == index ? "checked" : "";

        options.innerHTML += `
        <div class="option">
            <label>
                <input type="radio"
                       name="option"
                       value="${index}"
                       ${checked}
                       onchange="saveAnswer(${index})">

                ${option}
            </label>
        </div>
        `;
    });

}

// Save Selected Answer
function saveAnswer(index){

    answers[currentQuestion] = index;

    localStorage.setItem("answers", JSON.stringify(answers));

}

// Next Button
nextBtn.onclick = function(){

    if(currentQuestion < questions.length-1){

        currentQuestion++;

        loadQuestion();

    }

}

// Previous Button
prevBtn.onclick = function(){

    if(currentQuestion > 0){

        currentQuestion--;

        loadQuestion();

    }

}

// Submit Exam
submitBtn.onclick = submitExam;

// Calculate Score
function submitExam(){

    let score = 0;

    questions.forEach((q,index)=>{

        if(answers[index] == q.answer){

            score++;

        }

    });

    localStorage.setItem("score",score);

    window.location.href="result.html";

}

// Timer
let timeLeft = Number(localStorage.getItem("timeLeft")) || 1800;

let countdown = setInterval(function(){

    let minutes = Math.floor(timeLeft/60);

    let seconds = timeLeft%60;

    timer.innerHTML =
        `${minutes}:${seconds<10?"0"+seconds:seconds}`;

    timeLeft--;

    localStorage.setItem("timeLeft",timeLeft);

    if(timeLeft < 0){

        clearInterval(countdown);

        submitExam();

    }

},1000);

// Load First Question
loadQuestion();
