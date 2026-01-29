import React from "react";
import { Link, useLocation } from "wouter";

function Flashcard(props) {
    const [ _, navigate ] = useLocation();
    return (
        <div className="card h-100">
            <div className="card-body">
                <div className="flashcard-front">
                    <h6 className="text-muted mb-2">Front</h6>
                    <p className="card-text">{props.front}</p>
                </div>
                <div className="flashcard-back">
                    <h6 className="text-muted mb-2">Back</h6>
                    <p className="card-text">{props.back}</p>
                </div>
            </div>
            <div className="card-footer bg-transparent">
                <button className="btn btn-sm btn-primary me-2" onClick={() => navigate(`/edit/${props.id}`)}>Update</button>
                <Link className="btn btn-sm btn-danger" to={`/confirm-delete/${props.id}`}>Delete</Link>
            </div>
        </div>
    )
}

export default Flashcard;