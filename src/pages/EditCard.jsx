import React, { useState, useEffect } from "react";
import { useParams } from "wouter";
import { useAtom } from "jotai";
import flashcardAtom from "../atoms/FlashcardAtom";
import { useLocation } from "wouter";
import { useAuth } from "../atoms/AuthAtom";
import { updateFlashcard } from "../api/flashcardApi";

export default function EditCard() {
    const { id } = useParams();
    const [flashcards, setFlashcards] = useAtom(flashcardAtom);
    const flashcardBeingEdited = flashcards.find((flashcard) => flashcard.id === id);
    const [front, setFront] = useState("");
    const [back, setBack] = useState("");
    const [ _, navigate ] = useLocation();
    const { token } = useAuth();

    useEffect(() => {
        if (flashcardBeingEdited) {
            setFront(flashcardBeingEdited.front);
            setBack(flashcardBeingEdited.back);
        }   
    }, [flashcardBeingEdited]);

    const updateCard = async () => {
        const newCard = {
            front: front.trim(),
            back: back.trim()
        }

        const updatedCard = await updateFlashcard(id, newCard, token);
     
        const index = flashcards.findIndex((flashcard) => flashcard.id === id);
        setFlashcards(flashcards.with(index, updatedCard));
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