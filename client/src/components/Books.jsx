// src/components/Activities.jsx
import React from "react";
import Card from "./Card";

const Activities = ({ books }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
      {books && books.length > 0 ? (
        books.map((book) => (
          <Card
            key={book.itemId || book.itemId} 
            title={book.title}
            author={book.author}
            category={book.category}
            publishYear={book.publishYear}
            isbn={book.isbn}
            status={book.status}
            coverImage={book.coverImage}
            description={book.description}
            location={book.location}
            addedDate={book.addedDate}
            itemType={book.itemType}
            publisher={book.publisher}
            edition={book.edition}
            pageCount={book.pageCount}
            language={book.language}
            genre={book.genre}
          />
        ))
      ) : (
        <div className="alert alert-info text-center">
          <span>No Content.</span>
        </div>
      )}
    </div>
  );
};

export default Activities;
