// src/services/books_service.js
import api from "./api";

const API_URL = import.meta.env.VITE_BOOK_API;

// GET /api/books
const getAllBooks = async () => {
    return api.get(API_URL);
};

const BooksService = {
    getAllBooks,
}

export default BooksService;
