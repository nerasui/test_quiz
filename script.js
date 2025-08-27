const questions = [
    {
        question: "What is the largest animal?",
        answers: [
            { text: "shark", correct: false}, 
            { text: "blue whale", correct: true},
            { text: "elephant", correct: false},
            { text: "giraffe", correct: false},
        ]
    },
    {
        question: "What is the smallest continent?",
        answers: [
            { text: "Asia", correct: false}, 
            { text: "America", correct: false},
            { text: "Australia", correct: true},
            { text: "Antarctica", correct: false},
        ]
    },
    {
        question: "Who defeated Mejiro Mcdonald and Mihono Bamboo?",
        answers: [
            { text: "Rice Shower", correct: true},
            { text: "Gold Ship", correct: false},
            { text: "Oguri Patty", correct: false},
            { text: "T.M. Opera O", correct: false},
        ]
    },
    {
        question: "Who's the dumbest kind of people",
        answers: [
            { text: "Sarah Pineda/Isaiah Orbizo/Colby Calimutan", correct: true},
            { text: "The High Honor People", correct: false},
            { text: "The expelled", correct: false},
            { text: "Not me", correct: false},
        ]
    },
    {
        question: "Will Ian win the URA Finale with Rice Shower?",
        answers: [
            { text: "No", correct: false},
            { text: "Nuh uh", correct: false},
            { text: "Yes, of course", correct: true},
            { text: "Prolly not", correct: false},
        ]
    }

]; 

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while (answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect){
        selectedBtn.classList.add("correct");
        score++; 
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
    nextButton.innerHTML = "Play again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++; 
    if (currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=> {
    if (currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();
