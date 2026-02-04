import React from "react";
import { Link } from "wouter";
import { useAtom } from "jotai";
import flashcardAtom from "../atoms/FlashcardAtom";
import Flashcard from "../components/Flashcard";

export default function ListCards() {

    const [flashcards] = useAtom(flashcardAtom);

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Manage Flashcards</h2>
                <Link className="btn btn-success" href="/add">Add New</Link>
            </div>

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                {flashcards.map((flashcard) => (
                    <div className="col" key={flashcard.id}>
                        <Flashcard front={flashcard.front} back={flashcard.back} id={flashcard.id} />
                    </div>
                ))}
            </div>
        </>
    );
}   