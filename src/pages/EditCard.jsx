import React, { useState } from "react";
import { useParams } from "wouter";
import { useAtom } from "jotai";
import flashcardAtom from "../atoms/FlashcardAtom";
import { useLocation } from "wouter";

export default function EditCard() {
    const { id } = useParams();
    const [flashcards, setFlashcards] = useAtom(flashcardAtom);
    const flashcardBeingEdited = flashcards.find((flashcard) => flashcard.id === parseInt(id));
    const [front, setFront] = useState(flashcardBeingEdited.front);
    const [back, setBack] = useState(flashcardBeingEdited.back);
    const [ _, navigate ] = useLocation();

    const updateCard = () => {
        const newCard = {
            id: parseInt(id),
            front: front.trim(),
            back: back.trim()
        }
     
        const index = flashcards.findIndex((flashcard) => flashcard.id === parseInt(id));
        setFlashcards(flashcards.with(index, newCard));
        navigate("/");
    }

    return (
        <div>
            <h1>Edit Card</h1>
            <p>Card ID: {id}</p>
               <div>
                <label>Card Front:</label>
                <input className="form-control" type="text" value={front} onChange={(e) => setFront(e.target.value)} />
            </div>
            <div>
                <label>Card Back:</label>
                <input className="form-control" type="text" value={back} onChange={(e) => setBack(e.target.value)} />
            </div>
            <div>
                <button className="btn btn-primary mt-3" type="submit" onClick={updateCard}>Update Card</button>
            </div>
        </div>
    );
}