const quiz = document.querySelector(".quiz");
const screens = [...document.querySelectorAll(".quiz-screen")];
const questionScreens = screens.filter((screen) => screen.dataset.question !== undefined);
const retryScreen = document.querySelector('[data-result="retry"]');
const doneScreen = document.querySelector('[data-result="done"]');
const retryButton = document.querySelector(".retry-button");
let currentQuestion = 0;

function showScreen(screen) {
  screens.forEach((item) => item.classList.toggle("is-active", item === screen));
  screen.scrollIntoView({ behavior: "smooth", block: "center" });
}

function showQuestion(index) {
  currentQuestion = index;
  showScreen(questionScreens[currentQuestion]);
}

quiz.addEventListener("click", (event) => {
  const answer = event.target.closest(".answer");

  if (!answer) {
    return;
  }

  if (answer.dataset.correct === "true") {
    const nextQuestion = currentQuestion + 1;

    if (nextQuestion < questionScreens.length) {
      showQuestion(nextQuestion);
    } else {
      showScreen(doneScreen);
    }

    return;
  }

  showScreen(retryScreen);
});

retryButton.addEventListener("click", () => {
  showQuestion(currentQuestion);
});
