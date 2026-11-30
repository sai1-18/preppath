// A short quiz with simple score calculation
const quizQuestions = [
  { question: "Which data structure follows LIFO?", options: ["Queue", "Stack", "Tree", "Graph"], answer: 1 },
  { question: "Which language is mainly used to style web pages?", options: ["HTML", "Python", "CSS", "SQL"], answer: 2 },
  { question: "What does DBMS stand for?", options: ["Data Backup Management System", "Database Management System", "Digital Base Machine Setup", "Data Binary Management Service"], answer: 1 },
  { question: "Which keyword creates a class in Java?", options: ["define", "object", "class", "newclass"], answer: 2 },
  { question: "Which protocol is commonly used to load websites?", options: ["HTTP", "FTP only", "SMTP", "USB"], answer: 0 }
];
let currentQuestion = 0;
let score = 0;
let answered = false;
const quizContent = document.getElementById("quizContent");
const quizProgress = document.getElementById("quizProgress");
const quizResult = document.getElementById("quizResult");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

function displayQuestion() {
  answered = false;
  quizResult.hidden = true;
  nextBtn.hidden = false;
  nextBtn.disabled = true;
  quizProgress.textContent = "Question " + (currentQuestion + 1) + " of " + quizQuestions.length;
  const item = quizQuestions[currentQuestion];
  let html = '<h2 class="quiz-question">' + item.question + '</h2><div class="quiz-options">';
  item.options.forEach(function (option, index) {
    html += '<label class="quiz-option"><input type="radio" name="option" value="' + index + '">' + option + '</label>';
  });
  html += '</div><p id="quizFeedback" class="small"></p>';
  quizContent.innerHTML = html;
  const options = quizContent.querySelectorAll("input");
  options.forEach(function (option) {
    option.addEventListener("change", function () {
      if (answered) return;
      answered = true;
      const selected = Number(option.value);
      if (selected === item.answer) {
        score++;
        document.getElementById("quizFeedback").textContent = "Correct! Well done.";
      } else {
        document.getElementById("quizFeedback").textContent = "Not quite. Correct answer: " + item.options[item.answer];
      }
      options.forEach(function (input) { input.disabled = true; });
      nextBtn.disabled = false;
    });
  });
}

nextBtn.addEventListener("click", function () {
  if (!answered) return;
  currentQuestion++;
  if (currentQuestion < quizQuestions.length) {
    displayQuestion();
  } else {
    quizContent.innerHTML = "";
    quizProgress.textContent = "Quiz completed";
    quizResult.hidden = false;
    quizResult.textContent = "Your score: " + score + " out of " + quizQuestions.length + " (" + Math.round(score / quizQuestions.length * 100) + "%)";
    nextBtn.hidden = true;
    restartBtn.hidden = false;
  }
});
restartBtn.addEventListener("click", function () {
  currentQuestion = 0;
  score = 0;
  restartBtn.hidden = true;
  displayQuestion();
});
displayQuestion();
