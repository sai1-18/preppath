// Load interview questions from the XML file and create question entries
const searchInput = document.getElementById("searchInput");
const questionsContainer = document.getElementById("questionsContainer");
const questionCount = document.getElementById("questionCount");
const xmlMessage = document.getElementById("xmlMessage");
let allQuestions = [];

fetch("data/questions.xml")
  .then(function (response) {
    if (!response.ok) throw new Error("XML file could not be loaded");
    return response.text();
  })
  .then(function (xmlText) {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "text/xml");
    if (xmlDoc.querySelector("parsererror")) throw new Error("XML is not well formed");
    allQuestions = Array.from(xmlDoc.querySelectorAll("question")).map(function (item) {
      return {
        topic: item.parentElement.parentElement.getAttribute("name"),
        title: item.querySelector("title").textContent,
        answer: item.querySelector("answer").textContent,
        difficulty: item.getAttribute("difficulty")
      };
    });
    xmlMessage.textContent = "Questions successfully loaded from the well-formed XML file.";
    showQuestions(allQuestions);
  })
  .catch(function () {
    xmlMessage.textContent = "Please run the website using Live Server so the XML file can load.";
    questionCount.textContent = "Questions unavailable";
  });

function showQuestions(list) {
  questionsContainer.innerHTML = "";
  questionCount.textContent = list.length + " questions";
  list.forEach(function (question, index) {
    const article = document.createElement("article");
    article.className = "question-entry";
    article.innerHTML = '<span class="tag">' + question.topic + ' · ' + question.difficulty + '</span><h3>' + question.title + '</h3><button class="reveal-btn" type="button">Show answer +</button><div class="answer" hidden>' + question.answer + '</div>';
    const button = article.querySelector(".reveal-btn");
    const answer = article.querySelector(".answer");
    button.addEventListener("click", function () {
      answer.hidden = !answer.hidden;
      button.textContent = answer.hidden ? "Show answer +" : "Hide answer −";
    });
    questionsContainer.appendChild(article);
  });
}

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();
  const filtered = allQuestions.filter(function (question) {
    return question.title.toLowerCase().includes(searchText) ||
      question.topic.toLowerCase().includes(searchText) ||
      question.answer.toLowerCase().includes(searchText);
  });
  showQuestions(filtered);
});
