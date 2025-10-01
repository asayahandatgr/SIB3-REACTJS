import React, { useState } from "react";
import booksData from "../../utils/books";

function Book() {
  const [bookList, setBookList] = useState(booksData);

  const handleAddBook = () => {
    const newBook = {
      id: bookList.length + 1,
      title: "Reading Book " + (bookList.length + 1),
      author: "Tegar Asayahanda",
      year: 2025,
      description: "Buku tambahan.",
      image: "https://picsum.photos/100/50?random=" + (bookList.length + 1),
    };
    setBookList([...bookList, newBook]);
  };

  return (
    <div className="container my-5">
      <h1 className="mb-4 text-center">Daftar Buku</h1>
      <div className="d-flex justify-content-center mb-4">
        <button className="btn btn-primary" onClick={handleAddBook}>
          Tambah Buku
        </button>
      </div>

      <div className="row">
        {bookList.map((book) => (
          <div key={book.id} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <img
                src={book.image}
                className="card-img-top"
                alt={book.title}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text text-muted">
                  {book.author} ({book.year})
                </p>
                <p className="card-text">{book.description}</p>
                <button className="btn btn-outline-secondary mt-auto">
                  Detail
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Book;
