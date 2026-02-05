import React, {useState} from "react";
import flashcardAtom  from "../atoms/FlashcardAtom";
import { useAtom } from "jotai";
import { useLocation } from "wouter";
import { addFlashcard } from "../api/flashcardApi";
import { useAuth } from "../atoms/AuthAtom";

export default function AddCard() {

    const [flashcards, setFlashcards] = useAtom(flashcardAtom);
    const [front, setFront] = useState("");
    const [back, setBack] = useState("");

    // setup the navigate function
    const [ _, navigate ] = useLocation();

    const { token } = useAuth();

    const addCard = async () => {
    
        const newCard = {
            front: front.trim(),
            back: back.trim()
        }

        const addedCard = await addFlashcard(newCard, token);
        
        setFlashcards([...flashcards, addedCard]);

        // redirect to /manage
        navigate("/");
    }

    return (
        <div>
            <h1>Add Card</h1>
            <p>Number of flashcards: {flashcards.length}</p>
            <div>
                <label>Card Front:</label>
                <input className="form-control" type="text" value={front} onChange={(e) => setFront(e.target.value)} />
            </div>
            <div>
                <label>Card Back:</label>
                <input className="form-control" type="text" value={back} onChange={(e) => setBack(e.target.value)} />
            </div>
            <div>
                <button className="btn btn-primary mt-3" type="submit" onClick={addCard}>Add Card</button>
            </div>
        </div>
    );
}