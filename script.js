const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    });
  });
}

const questions = [
  {
    question: "Toutes les maladies rares sont génétiques.",
    answer: false,
    explanation: "Faux. Beaucoup de maladies rares sont d'origine génétique, mais certaines ont d'autres causes."
  },
  {
    question: "Une maladie rare est toujours visible.",
    answer: false,
    explanation: "Faux. Certaines maladies rares entraînent des difficultés qui ne sont pas visibles au premier regard."
  },
  {
    question: "La recherche peut contribuer au développement de nouveaux traitements.",
    answer: true,
    explanation: "Vrai. La recherche permet de mieux comprendre les maladies et peut ouvrir des pistes pour de nouvelles thérapies."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("quizQuestion");
const progressElement = document.getElementById("quizProgress");
const scoreElement = document.getElementById("quizScore");
const feedbackElement = document.getElementById("quizFeedback");
const nextButton = document.getElementById("quizNext");
const answerButtons = document.querySelectorAll(".quiz-answer");

function showQuestion() {
  const item = questions[currentQuestion];
  questionElement.textContent = item.question;
  progressElement.textContent = `Question ${currentQuestion + 1} sur ${questions.length}`;
  scoreElement.textContent = `Score : ${score}/${questions.length}`;
  feedbackElement.textContent = "Choisis une réponse pour découvrir l'explication.";
  nextButton.hidden = true;
  answered = false;
  answerButtons.forEach((button) => {
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
  });
}

answerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (answered) return;
    answered = true;

    const chosenAnswer = button.dataset.answer === "true";
    const item = questions[currentQuestion];
    const isCorrect = chosenAnswer === item.answer;

    if (isCorrect) score++;

    answerButtons.forEach((answerButton) => {
      answerButton.disabled = true;
      if ((answerButton.dataset.answer === "true") === item.answer) {
        answerButton.classList.add("correct");
      } else if (answerButton === button) {
        answerButton.classList.add("incorrect");
      }
    });

    feedbackElement.textContent = `${isCorrect ? "Bonne réponse !" : "Ce n'est pas la bonne réponse."} ${item.explanation}`;
    scoreElement.textContent = `Score : ${score}/${questions.length}`;
    nextButton.hidden = false;
    nextButton.textContent = currentQuestion === questions.length - 1 ? "Voir mon résultat" : "Question suivante →";
  });
});

nextButton.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    questionElement.textContent = `Quiz terminé : ${score}/${questions.length} bonnes réponses !`;
    progressElement.textContent = "Bravo d'avoir participé";
    feedbackElement.textContent = "Tu peux recommencer pour revoir les explications et consolider tes connaissances.";
    answerButtons.forEach((button) => {
      button.disabled = true;
      button.hidden = true;
    });
    nextButton.textContent = "Recommencer le quiz";
    nextButton.onclick = () => {
      currentQuestion = 0;
      score = 0;
      answerButtons.forEach((button) => button.hidden = false);
      nextButton.onclick = null;
      showQuestion();
    };
  }
});

showQuestion();
