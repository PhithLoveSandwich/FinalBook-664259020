    // src/pages/Home.jsx
    import React, { useState, useEffect } from "react";
    import BookService from "../services/books_service"; 
    import Swal from "sweetalert2";
    import Books from "../components/Books"; 

    const Home = () => {
    const [books, setBooks] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);

    const handleSearch = (keyword) => {
        if (keyword.trim() === "") {
        setFilteredBooks(books);
        return;
        }

        const result = books.filter((book) =>
        [
            "title",
            "author",
            "category",
            "publisher",
            "genre",
            "language",
        ].some((field) =>
            book[field]?.toLowerCase().includes(keyword.toLowerCase())
        )
        );

        setFilteredBooks(result);
    };

    useEffect(() => {
        const getAllBooks = async () => {
        try {
            const response = await BookService.getAllBooks();
            if (response.status === 200) {
            setBooks(response.data);
            setFilteredBooks(response.data);
            }
        } catch (error) {
            Swal.fire({
            icon: "error",
            title: "Error",
            text: "Can't load books database",
            });
            console.error("Error fetching books:", error);
        }
        };

        getAllBooks();
    }, []);

    return (
        <div className="container mx-auto px-4 py-6">
        {/* Title */}
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100">
            All Books
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
            searching for book use searching bar
            </p>
        </div>

        {/* Search Bar */}
        <div className="flex justify-center mb-8">
            <div className="relative w-full max-w-lg">
            <input
                type="search"
                name="keyword"
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="🔍 ค้นหาหนังสือ..."
                className="w-full px-4 py-3 pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <span className="absolute left-3 top-3 text-gray-400">🔍</span>
            </div>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
            <Books books={filteredBooks} />
        ) : (
            <div className="text-center text-gray-500 dark:text-gray-400 mt-10">
            Books not founds
            </div>
        )}
        </div>
    );
    };

    export default Home;
