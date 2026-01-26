import React from "react";
import flashcardAtom  from "../atoms/FlashcardAtom";
import { useAtom } from "jotai";

export default function AddCard() {

    const [flashcards] = useAtom(flashcardAtom);

    return (
        <div>
            <h1>Add Card</h1>
            <p>Number of flashcards: {flashcards.length}</p>
        </div>
    );
}