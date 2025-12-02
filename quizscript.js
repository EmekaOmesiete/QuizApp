const QuizData = [
    {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheet", "Coded Style Sheets"],
        answer: "Cascading Style Sheet"
    },
    {
        question: "What does AI stand for?",
        options: ["Automated Intelligence", "Artificial Intelligence", "Applied Intelligence", "Advanced Intelligence"],
        answer: "Artificial Intelligence"
    },
    {
        question: "What does URL stand for?",
        options: ["Univeral Resource Locator", "Uniform Resource Locator", "Uniform Reference Locator", "Universal Reference Link"],
        answer: "Uniform Resource Locator"
    },
    {
        question: "What is a bug in programming?",
        options: ["A virus", "An error in code", "A security breach", "A slow program"],
        answer: "An error in code"
    },
    {
        question: "What tag is used to link an external CSS file?",
        options: ["<css>", "<style>", "<import>", "<link>"],
        answer: "<link>"
    },
    {
        question: "Which HTML tag is used to create a clickable button?",
        options: ["<input>", "<submit>", "<button>", "<click>"],
        answer: "<button>"
    },
    {
        question: "What tag is used for the largest heading?",
        options: ["<title>", "<big>", "<header>", "<h1>"],
        answer: "<h1>"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["const", "let", "var", "final"],
        answer: "const"
    },
    {
        question: "What does the % operator do?",
        options: ["Multiplication", "Modulus (remainder)", "Division", "Percentage"],
        answer: "Modulus (remainder)"
    },
    {
        question: "How do you find the length of a string called text?",
        options: ["text.count", "text.size", "size(text)", "text.length"],
        answer: "text.length"
    },
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const submitButton = document.getElementById("submit");
const quizDiv = document.getElementById("Quiz");

let currentQuestion = 0;
let score = 0;
let selectedoption = null;

submitButton.addEventListener("click", () => {
    if (selectedOption === QuizData[currentQuestion].answer) score++;
    currentQuestion++;

    if (currentQuestion < QuizData.length) {
        showQuestion();
    } else {
        quizDiv.innerHTML = `
      <h1>Quiz Completed!</h1>
      <h2>Your Score: ${score}/${QuizData.length}</h2>`;
      questionElement.remove();
      optionsElement.remove();
      submitButton.remove();
}
});

showQuestion();

function showQuestion (){  
    selectedoption = null;
    submitButton.disabled = true;
    submitButton.textContent = "Submit";

    const { question, options} = QuizData[currentQuestion];
    questionElement.textContent = question;

    optionsElement.innerHTML = "";
    options.forEach(text => { 
        const btn = document.createElement("button");
        btn.textContent = text;

        btn.addEventListener("click", () => {
            // remove highlight from any previously chosen button
            [...optionsElement.children].forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            selectedOption   = text;
            submitButton.disabled = false;  // enable Submit only after a choice
        });

        optionsElement.appendChild(btn);
    });
}
