import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBooks, deleteBook } from "../api/bookApi";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooks()
      .then((res) => setBooks(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    deleteBook(id).then(() => {
      setBooks((prev) => prev.filter((b) => b.id !== id));
    });
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Book Inventory</h2>
        <Link to="/add" className="btn btn-primary">
          Add Book
        </Link>
      </div>

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Publisher</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {books.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-muted">
                    No books available
                  </td>
                </tr>
              ) : (
                books.map((book) => (
                  <tr key={book.id}>
                    <td>
                      <Link
                        to={`/book/${book.id}`}
                        className="fw-semibold text-primary text-decoration-none"
                      >
                        {book.title}
                      </Link>
                    </td>
                    <td>{book.author}</td>
                    <td>{book.publisher}</td>
                    <td className="text-center">
                      <Link
                        to={`/edit/${book.id}`}
                        className="btn btn-sm btn-outline-warning me-2"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(book.id)}
                        className="btn btn-sm btn-outline-danger"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
