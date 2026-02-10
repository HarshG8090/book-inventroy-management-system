import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addBook, getBookById, updateBook } from "../api/bookApi";

export default function BookForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    publisher: "",
    publishedDate: "",
    overview: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) getBookById(id).then((res) => setBook(res.data));
  }, [id]);

  const validate = () => {
    const e = {};
    if (!book.title.trim()) e.title = "Title is required";
    if (!book.author.trim()) e.author = "Author is required";
    if (!book.publisher.trim()) e.publisher = "Publisher is required";
    if (!book.publishedDate) e.publishedDate = "Published date is required";
    if (book.overview.length < 20)
      e.overview = "Minimum 20 characters required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const apiCall = id ? updateBook(id, book) : addBook(book);
    apiCall.then(() => navigate("/"));
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-4">
            {id ? "Edit Book" : "Add New Book"}
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Title</label>
                <input
                  className={`form-control ${errors.title ? "is-invalid" : ""}`}
                  value={book.title}
                  onChange={(e) => setBook({ ...book, title: e.target.value })}
                />
                <div className="invalid-feedback">{errors.title}</div>
              </div>

              <div className="col-md-6">
                <label className="form-label">Author</label>
                <input
                  className={`form-control ${errors.author ? "is-invalid" : ""}`}
                  value={book.author}
                  onChange={(e) => setBook({ ...book, author: e.target.value })}
                />
                <div className="invalid-feedback">{errors.author}</div>
              </div>

              <div className="col-md-6">
                <label className="form-label">Publisher</label>
                <input
                  className={`form-control ${errors.publisher ? "is-invalid" : ""}`}
                  value={book.publisher}
                  onChange={(e) =>
                    setBook({ ...book, publisher: e.target.value })
                  }
                />
                <div className="invalid-feedback">{errors.publisher}</div>
              </div>

              <div className="col-md-6">
                <label className="form-label">Published Date</label>
                <input
                  type="date"
                  className={`form-control ${errors.publishedDate ? "is-invalid" : ""}`}
                  value={book.publishedDate}
                  onChange={(e) =>
                    setBook({ ...book, publishedDate: e.target.value })
                  }
                />
                <div className="invalid-feedback">{errors.publishedDate}</div>
              </div>

              <div className="col-12">
                <label className="form-label">Overview</label>
                <textarea
                  rows="4"
                  className={`form-control ${errors.overview ? "is-invalid" : ""}`}
                  value={book.overview}
                  onChange={(e) =>
                    setBook({ ...book, overview: e.target.value })
                  }
                />
                <div className="invalid-feedback">{errors.overview}</div>
              </div>

              <div className="col-12 d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/")}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  Save Book
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
