import { useAuth } from "../atoms/AuthAtom";

import { useState } from "react";

import { useSetAtom } from "jotai";

import { sendAssistantMessage } from "../api/flashcardApi";

import flashcardAtom from "../atoms/FlashcardAtom";



export default function Assistant() {

    const { token } = useAuth();

    const setFlashcards = useSetAtom(flashcardAtom);

    const [message, setMessage] = useState("");

    const [response, setResponse] = useState(null);



    const sendMessage = async () => {

        const result = await sendAssistantMessage(message, token);

        setResponse(result);



        if (result.toolCalled === "addFlashcardTool" && result.response) {

            const newCard = result.response;

            setFlashcards(prev => [...prev, newCard]);

        }

    };



    const renderResponse = () => {

        if (!response) return null;



        if (response.toolCalled === "addFlashcardTool") {

            const card = response.response;

            return (

                <div className="alert alert-success">

                    <h6>Flashcard Added!</h6>

                    <p><strong>Front:</strong> {card.front}</p>

                    <p><strong>Back:</strong> {card.back}</p>

                </div>

            );

        }



        if (response.toolCalled === "quizUserTool") {

            const card = response.response;

            return (

                <div className="alert alert-info">

                    <h6>Quiz Time!</h6>

                    <p><strong>Question:</strong> {card.front}</p>

                    <p><em>Think about your answer, then check the back!</em></p>

                    <p><strong>Answer:</strong> {card.back}</p>

                </div>

            );

        }



        return (

            <div className="alert alert-secondary">

                <p>{response.response}</p>

            </div>

        );

    };



    return <>

        <h1>Assistant</h1>

        <div className="card">

            <div className="card-body">

                <h5 className="card-title">Assistant</h5>

                <p className="card-text">

                    <strong>How to use the Assistant:</strong>

                </p>

                <ul className="card-text">

                    <li><strong>Add a flashcard:</strong> Ask to "add", "create", "save", or "remember" a flashcard. Provide front/back content, or just a topic and the assistant will infer a beginner-friendly card.</li>

                    <li><strong>Quiz yourself:</strong> Ask to "test", "quiz", "practice", or "revise" to get a flashcard challenge.</li>

                    <li><strong>General chat:</strong> Ask anything else for a normal conversation.</li>

                </ul>

                <p className="card-text text-muted">

                    Example: "Add a flashcard about React hooks" or "Quiz me on my flashcards"

                </p>

                <textarea className="form-control" name="message" value={message} onChange={(e) => setMessage(e.target.value)}></textarea>

                <button className="btn btn-primary mt-3" onClick={sendMessage}>Send</button>

            </div>

            <div className="card-footer">

                {renderResponse()}

            </div>

        </div>

    </>

}