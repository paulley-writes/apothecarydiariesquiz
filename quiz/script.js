// MUSIC
document.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("FITS");
  const answerInput = document.querySelector(".clickme");

  answerInput.addEventListener("click", () => {
    if (music.paused) {
      music.play().catch(err => console.log("Autoplay blocked", err));
    }
  })
})

// QUIZ
function Quiz(questions) {
    this.score = 0;
    this.questions = questions;
    this.currentQuestionIndex = 0;
    this.userAnswers = []
}

Quiz.prototype.guess = function(answer) {
  const currentQuestion = this.getCurrentQuestion();
  this.userAnswers.push({
    question: currentQuestion.text,
    selected: answer,
    correct: currentQuestion.answer
  });

  if (currentQuestion.isCorrectAnswer(answer)) {
    this.score++;
  }
  this.currentQuestionIndex++;
};
Quiz.prototype.getCurrentQuestion =  function() {
    return this.questions[this.currentQuestionIndex];
};
Quiz.prototype.hasEnded =  function() {
    return this.currentQuestionIndex >= this.questions.length;
};

function Question(text, choices, answer) {
    this.text = text;
    this.choices = choices;
    this.answer = answer;
}
 Question.prototype.isCorrectAnswer = function(choice) {
    return this.answer === choice;
 };

 var QuizUI = {
    displayNext: function() {
        if (quiz.hasEnded()) {
            this.displayScore();
        } else {
            this.displayQuestion();
            this.displayChoices();
            this.displayProgress();
        }
    
 },

 displayQuestion: function() {
    this.populateIdWithHTML("question", quiz.getCurrentQuestion().text);
 },

 /* displayChoices: function() {
    var choices = quiz.getCurrentQuestion().choices;

    for (var i = 0; i < choices.length; i++) {
        this.populateIdWithHTML("choice" + i, choices[i]);
        this.guessHandler("guess" + i, choices[i]);
    }
 }, */

displayChoices: function() {
  var choices = quiz.getCurrentQuestion().choices;

  for (var i = 0; i < choices.length; i++) {
    var button = document.getElementById("choice" + i);
    button.innerHTML = choices[i]; // display answer text directly on the button

    button.onclick = (function(choice) {
      return function() {
        quiz.guess(choice);
        QuizUI.displayNext();
      };
    })(choices[i]);
  }
},

 /*displayScore: function() {
    var gameOverHTML = "<h1>Game Over</h1>";
    gameOverHTML += "<h2>Your Score is: " + quiz.score + " / 5 </h2>";
    
    
    this.populateIdWithHTML("quiz", gameOverHTML);

    var nextPageBtn = document.getElementById("nextPageBtn");
    nextPageBtn.onclick = function() {
        window.location.href = "message.html";
    };
 }, */

  displayScore: function() {
    let resultsHTML = `
      <h3>Let's see how well you did!</h3>
      <h4>Your Score: ${quiz.score} / ${quiz.questions.length}</h4>
      <div class="results">
    `;

    quiz.userAnswers.forEach((ans, index) => {
      const isCorrect =
        ans.selected.trim().toLowerCase() === ans.correct.trim().toLowerCase();
      resultsHTML += `
        <div class="result-item ${isCorrect ? "correct" : "wrong"}">
          <p><strong>Q${index + 1}:</strong> ${ans.question}</p>
          <p>Your answer: <span>${ans.selected}</span> 
      }</p>
          ${
            !isCorrect
              ? `<p>Correct answer: <span class="correct-answer">${ans.correct}</span></p>`
              : ""
          }
        </div>
      `;
    });

    resultsHTML += `
      </div>
      <button id="nextPageBtn" class="continue">Continue</button>
    `;

    this.populateIdWithHTML("quiz", resultsHTML);

    // Go to next page button
    document.getElementById("nextPageBtn").onclick = function() {
      window.location.href = "bye.html";
    };
  },
  
 populateIdWithHTML: function(id, text) {
    var element = document.getElementById(id);
    element.innerHTML = text;
 },
 guessHandler: function(id, guess) {
    var button = document.getElementById(id);
    button.onclick = function() {
        quiz.guess(guess);
        QuizUI.displayNext();
    }

 },

 displayProgress: function() {
    var currentQuestionNumber = quiz.currentQuestionIndex + 1;
    this.populateIdWithHTML("progress", "Question " + currentQuestionNumber + " of " + quiz.questions.length);
 }

};

//Create Questions
var questions = [
    new Question("What's the name of the main character?", 
        ["Lihua", "Maomao", 
        "Meimei", 
        "Rifa"], 
        "Maomao"),
    
    new Question("What profession does Lakan have?", 
        ["Imperial guard", 
        "Merchant", 
        "Monk", 
        "Apothecary and court official"], 
        "Apothecary and court official"),

    new Question("What unique ability ability does Maomao have?", 
        ["Healing with touch", 
        "Preditcting the future", 
        "Recognising poisons", 
        "Talking to spirits"], 
        "Recognising poisons"),
    
    new Question("What is revealed about Jinshi's family background?",
        ["He's an orphan", 
        "He's a commoner", 
        "He's the emperor's brother", 
        "He's from another country"],
        "He's the emperor's brother"
    ),    
    new Question("How does Maomao discover the casue of the concubines' infertility?", 
        ["By testing their food", 
        "By questioning the guards", 
        "By using magic", 
        "By reading palace records"], 
        "By testing their food"),

    new Question("What mark does Maomao have that catches Jinshi's attention?", 
        ["A scar", 
        "A mole", 
        "A tattoo", 
        "A burn mark"], 
        "A mole"),
    
    new Question("Who is Jinshi often mistaken for?", 
        ["A soldier", 
        "A doctor", 
        "A merchant", 
        "A prince"], 
        "A prince"),

    new Question("What's Maomao's reaction when she finds out Jinshi's true identity?", 
        ["She confesses her feelings", 
        "She laughs", 
        "She faints", 
        "She bows"], 
        "She laughs"),
    
    new Question("What'S Jinshi's usual demeanour?",
        ["Childish", 
        "Harsh and strict", 
        "Polite and charming", 
        "Lazy and cold"],
        "Polite and charming"),  

    new Question("Who raised Maomao?", 
        ["Her father", 
        "Her mother", 
        "A noblewoman", 
        "A teacher"], 
        "Her father"),

    new Question("What does Jinshi struggle with regarding Maomao?", 
        ["Her aggorance", 
        "Her indifference", 
        "Her social class", 
        "Her beauty"], 
        "Her indifference"),
    
    new Question("What does Maomao receive as a reward for solving a mystery?", 
        ["Money", 
        "Herbs and poisons", 
        "Sweets", 
        "Hairpins"], 
        "Hairpins"),

    new Question("What does Maomao use to test piosons?", 
        ["Her own body", 
        "Animals", 
        "A silver spoon", 
        "Jinshi's food"], 
        "Her own body"),
    
    new Question("Who among the palace servants is Maomao clsoe with?",
        ["Rifa", 
        "Gaoshun", 
        "Fengming", 
        "Xiaolan"],
        "Xiaolan"
    ),    
    new Question("How does Maomao usually react to Jinshi's flirtation?", 
        ["She blushes", 
        "She flirts back", 
        "She ignores or annoys him", 
        "She runs away"], 
        "She ignores or annoys him")

];

//Create Quiz
var quiz = new Quiz(questions);

//Display Quiz 
QuizUI.displayNext();



























