import React, { useState, useEffect } from "react";
import axios from "axios";

import Flashcard from "./components/Flashcard";
function App() {

  const [showMenu, setShowMenu] = useState(false);
  const [flashcards, setFlashcards] = useState([]);

  useEffect(async ()=>{
    const response = await axios.get("flashcards.json");
    setFlashcards(response.data);
  }, [])

  const toggleMenu = () => {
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