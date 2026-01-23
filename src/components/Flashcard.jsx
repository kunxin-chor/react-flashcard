import React from "react";

function Flashcard() {
    return (
        <div className="card h-100">
            <div className="card-body">
                <div className="flashcard-front">
                    <h6 className="text-muted mb-2">Front</h6>
                    <p className="card-text">What is 2 + 2?</p>
                </div>
                <div className="flashcard-back">
                    <h6 className="text-muted mb-2">Back</h6>
                    <p className="card-text">4</p>
                </div>
            </div>
            <div className="card-footer bg-transparent">
                <button className="btn btn-sm btn-primary me-2">Update</button>
                <button className="btn btn-sm btn-danger">Delete</button>
            </div>
        </div>
    )
}

export default Flashcard;