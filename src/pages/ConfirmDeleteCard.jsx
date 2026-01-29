import { useParams } from "wouter"
import { useLocation } from "wouter"
import React from "react"
import { useAtom } from "jotai";
import flashcardAtom from "../atoms/FlashcardAtom";

function ConfirmDeleteCard() {
    const { id } = useParams();
    const [_, navigate] = useLocation();
    const [flashcards, setFlashcards] = useAtom(flashcardAtom);
    const cardBeingDeleted = flashcards.find((flashcard) => flashcard.id === parseInt(id));

    const deleteCard = () => {
        const index = flashcards.findIndex((flashcard) => flashcard.id === parseInt(id));
        setFlashcards(
            flashcards.toSpliced(index, 1)
        )
        navigate("/");
    }

    return <>
        <h1>Confirm Delete</h1>
        <p>Are you sure you want to delete this card:</p>
        <div className="card mb-3">
            <div className="card-body">
                <h5 className="card-title">{cardBeingDeleted.front}</h5>
                <p className="card-text">{cardBeingDeleted.back}</p>
            </div>
        </div>
        <button className="btn btn-danger" onClick={deleteCard}>Delete</button>
        <button className="btn btn-secondary" onClick={() => navigate("/")}>Cancel</button>
    </>
}
export default ConfirmDeleteCard;