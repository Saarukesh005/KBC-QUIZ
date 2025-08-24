// Questions for the quiz (10 total)
const questions = [
  {
    question: "Which is the capital of India?",
    options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    answer: "New Delhi"
  },
  {
    question: "Who is known as the Father of Nation (India)?",
    options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Subhash Chandra Bose", "B. R. Ambedkar"],
    answer: "Mahatma Gandhi"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: "Mars"
  },
  {
    question: "What is the national animal of India?",
    options: ["Tiger", "Lion", "Elephant", "Peacock"],
    answer: "Tiger"
  },
  {
    question: "Which is the largest continent in the world?",
    options: ["Africa", "Asia", "Europe", "North America"],
    answer: "Asia"
  },
  {
    question: "Who was the first Prime Minister of India?",
    options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Indira Gandhi"],
    answer: "Jawaharlal Nehru"
  },
  {
    question: "Which is the smallest planet in our solar system?",
    options: ["Mercury", "Mars", "Venus", "Pluto"],
    answer: "Mercury"
  },
  {
    question: "Which Indian city is known as the Silicon Valley of India?",
    options: ["Hyderabad", "Bengaluru", "Chennai", "Pune"],
    answer: "Bengaluru"
  },
  {
    question: "In which year did India gain independence?",
    options: ["1942", "1945", "1947", "1950"],
    answer: "1947"
  },
  {
    question: "Which is the largest ocean in the world?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    answer: "Pacific Ocean"
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultElement = document.getElementById("result");

// Show question
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = `Q${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.onclick = () => selectAnswer(button, currentQuestion.answer);
    optionsElement.appendChild(button);
  });
}

// Reset options
function resetState() {
  nextBtn.style.display = "none";
  optionsElement.innerHTML = "";
}

// When answer selected
function selectAnswer(button, correctAnswer) {
  let selectedAnswer = button.textContent;
  if (selectedAnswer === correctAnswer) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  // Disable other options
  Array.from(optionsElement.children).forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  nextBtn.style.display = "block";
}

// Next Question
function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// Show result
function showResult() {
  resetState();
  questionElement.textContent = "🎉 Quiz Over!";
  resultElement.textContent = `You scored ${score} out of ${questions.length}`;
  nextBtn.style.display = "none";
}

// Start quiz
showQuestion();
