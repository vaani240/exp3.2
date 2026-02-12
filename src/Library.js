import { useState } from "react";
import "./Library.css";

function Library() {
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "1984", author: "George Orwell" }
  ]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");

  const addBook = () => {
    if (!title || !author) return;
    setBooks([...books, { id: Date.now(), title, author }]);
    setTitle("");
    setAuthor("");
  };

  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  return (
    <div className="container">
      <h1>Library Management System</h1>

      {/* Search */}
      <input
        className="search"
        placeholder="Search books..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Add Book */}
      <div className="form">
        <input
          placeholder="Book Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          placeholder="Author Name"
          value={author}
          onChange={e => setAuthor(e.target.value)}
        />
        <button onClick={addBook}>Add Book</button>
      </div>

      {/* Book List */}
      <div className="book-list">
        {books
          .filter(book =>
            book.title.toLowerCase().includes(search.toLowerCase())
          )
          .map(book => (
            <div className="card" key={book.id}>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <button className="remove" onClick={() => removeBook(book.id)}>
                Remove
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Library;
