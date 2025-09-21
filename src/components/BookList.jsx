import React from "react";

function BookList() {
  const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

  return (
    <div>
        <h2>Numbered List</h2>
        <ol>
      {books.map((book, index) => (
        <li key={index}>{book}</li>
      ))}
    </ol>
    </div>
  );
}

export default BookList;
