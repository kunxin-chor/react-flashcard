import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getFlashcards = async (jwt) => {
    const response = await axios.get(`${API_BASE_URL}/flashcards`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    });
    return response.data;
};

export const addFlashcard = async (flashcard, jwt) => {
    const response = await axios.post(`${API_BASE_URL}/flashcards`, flashcard, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    });
    return response.data;
};


export const updateFlashcard = async (id, flashcard, jwt) => {
    const response = await axios.put(`${API_BASE_URL}/flashcards/${id}`, flashcard, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    });
    return response.data;
};

export const deleteFlashcard = async (id, jwt) => {
    const response = await axios.delete(`${API_BASE_URL}/flashcards/${id}`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    });
    return response.data;
};

export const login = async (user) => {
    const response = await axios.post(`${API_BASE_URL}/login`, user);
    return response.data
};

export const register = async (user) => {
    const response = await axios.post(`${API_BASE_URL}/register`, user);
    return response.data
};

export const sendAssistantMessage = async (message, jwt) => {
    const response = await axios.post(
        `${API_BASE_URL}/assistant`,
        { message },
        {
            headers: {
                Authorization: `Bearer ${jwt}`
            }
        }
    );
    return response.data;
};