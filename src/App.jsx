import React, { useState } from "react";

import Flashcard from "./components/Flashcard";
function App() {

  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    console.log("Toggle menu");
    setShowMenu(!showMenu);
  };

  const flashcards = [
    { id: 1, front: "What is the capital of France?", back: "Paris" },
    { id: 2, front: "What is 2 + 2?", back: "4" },
    { id: 3, front: 'Who wrote "Romeo and Juliet"?', back: "William Shakespeare" },
    { id: 4, front: "What is the largest planet in our solar system?", back: "Jupiter" },
    { id: 5, front: "What does HTML stand for?", back: "HyperText Markup Language" },
    { id: 6, front: "What year did World War II end?", back: "1945" },
    { id: 7, front: "What is 2 + 2?", back: "4" }
  ];

  return (
    <div className="container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Flashcard App</a>
          <button className="navbar-toggler"
                  type="button"
                  aria-label="Toggle navigation"
                  onClick={toggleMenu}>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse ${showMenu ? "show" : ""}`} id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#">Manage</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Review</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Login</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Manage Flashcards</h2>
          <button className="btn btn-success">Add New</button>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {flashcards.map((flashcard) => (
            <div className="col" key={flashcard.id}>
              <Flashcard front={flashcard.front} back={flashcard.back} />
            </div>
          ))}
        </div>
      </div>
    </div>

  );
}
export default App;