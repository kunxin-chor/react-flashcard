import React, { useState, useEffect } from "react";
import { Link, Router, Route, useLocation } from 'wouter'

import { useSetAtom } from "jotai";
import flashcardAtom from "./atoms/FlashcardAtom";
import ListCards from "./pages/ListCards";
import AddCard from "./pages/AddCard";
import EditCard from "./pages/EditCard";
import ConfirmDeleteCard from "./pages/ConfirmDeleteCard";
import Assistant from "./pages/Assistant";
import LoginPage from "./pages/LoginPage";
import LogoutPage from "./pages/LogoutPage";
import { getFlashcards } from "./api/flashcardApi";
import { useAuth } from "./atoms/AuthAtom";

function App() {

  const setFlashcards = useSetAtom(flashcardAtom);
  const { token } = useAuth();
  const [location, navigate] = useLocation();

  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    if (!token) {
      return;
    }

    const fetchData = async () => {
      const flashcards = await getFlashcards(token);
      setFlashcards(flashcards);
    };

    fetchData();
  }, [token, setFlashcards]);

  useEffect(() => {
    const isLoginRoute = location.startsWith("/login");

    if (!token && !isLoginRoute) {
      navigate(`/login?next=${encodeURIComponent(location)}`);
      return;
    }

    if (token && isLoginRoute) {
      const next = new URLSearchParams(window.location.search).get("next") || "/";
      navigate(next);
    }
  }, [token, location, navigate]);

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
                <Link className="nav-link" href="/">Manage</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="/add">Add</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="/assistant">Assistant</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <Router>
          <Route path="/login" component={LoginPage} />
          <Route path="/logout" component={LogoutPage} />
          {token ? (
            <>
              <Route path="/" component={ListCards} />
              <Route path="/add" component={AddCard} />
              <Route path="/assistant" component={Assistant} />
              <Route path="/edit/:id" component={EditCard} />
              <Route path="/confirm-delete/:id" component={ConfirmDeleteCard} />
            </>
          ) : null}
        </Router>
      </div>
    </div>
  );
}
export default App;