import { useState } from "react";
import Results from "./results";

export default function Quiz() {

    const questionBank = [
        {
            question: "what is the capital of france?",
            options: ["berlin", "london", "paris", "rome"],
            answer: "paris",
        },
        {
            question: "what language is used for web apps",
            options: ["php", "python", "js", "All of the above"],
            answer: "All of the above",
        },
        {
            question: "what does JSX stand for",
            options: ["js XML", "Java syntax eXtension", "Kist a simple eXample", "None of the above"],
            answer: "js XML",
        }
    ]

    const initialAnswers = [null, null, null];

    const [userAnswers, setUserAnswers] = useState(initialAnswers);

    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [isQuizFinished, setIsQuizFinished] = useState(false)

    const selectedAnswer = userAnswers[currentQuestion];

    function handleSelectOption(option) {
        const newUserAnswers = [...userAnswers]
        newUserAnswers[currentQuestion] = option;


        setUserAnswers(newUserAnswers)
    }

    function goToNext() {
        if (currentQuestion === questionBank.length - 1){
            setIsQuizFinished(true);
        }
         else {
            setCurrentQuestion(currentQuestion + 1)
        }
    }

    function goToPrev() {
        if (currentQuestion > 0){
            setCurrentQuestion(currentQuestion - 1)
        }
    }

    
    function restartQuiz(){
        setCurrentQuestion(0)
        setUserAnswers(initialAnswers)
        setIsQuizFinished(false);
    }

    if (isQuizFinished) {
        return <Results 
        userAnswers={userAnswers} 
        questionBank={questionBank} 
        restartQuiz={restartQuiz}/>
    }

    return <>
    <h2>Question {currentQuestion + 1}</h2>
    <p className="question"> {questionBank[currentQuestion].question} </p>

    {questionBank[currentQuestion].options.map((option) => (
    <button
        className={"option" + (selectedAnswer === option ? " selected" : "")}
        onClick={() => handleSelectOption(option)}
        key={option}
    >
        {option}
    </button>
))}

    <div className="nav-buttons">
        <button onClick={goToPrev} 
        disabled={currentQuestion === 0}>Previous</button>

        <button onClick={goToNext} 
        disabled={!selectedAnswer}>
            {currentQuestion === questionBank.length - 1 ? "Finish Quiz" : "Next"}
        </button> 
    </div>
    </>
}