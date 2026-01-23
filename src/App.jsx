import React, { useState } from "react";

import Flashcard from "./components/Flashcard";
function App() {

  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    console.log("Toggle menu");
    setShowMenu(!showMenu);
  };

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

          <div className="col">
            {/* NEW: Added flashcard component */}
            <Flashcard front="What is the capital of France?" back="Paris" />
          </div>

          <div className="col">
            <Flashcard front="What is 2 + 2?" back="4" />
          </div>

          <div className="col">
            <Flashcard front='Who wrote "Romeo and Juliet"?' back="William Shakespeare" />
          </div>

          <div className="col">
            <Flashcard front="What is the largest planet in our solar system?" back="Jupiter" />
          </div>

          <div className="col">
            <Flashcard front="What does HTML stand for?" back="HyperText Markup Language" />
          </div>

          <div className="col">
            <Flashcard front="What year did World War II end?" back="1945" />
          </div>

          <div className="col">
            <Flashcard front="What is 2 + 2?" back="4" />
          </div>
        </div>
      </div>
    </div>

  );
}
export default App;