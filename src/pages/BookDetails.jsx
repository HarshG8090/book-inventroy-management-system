import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getBookById } from "../api/bookApi";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    getBookById(id).then((res) => setBook(res.data));
  }, [id]);

  if (!book) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2 text-muted">Loading book details...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-light">
          <h3 className="fw-bold mb-0">{book.title}</h3>
        </div>

        <div className="card-body">
          <div className="row mb-3">
            <div className="col-md-6">
              <p className="mb-2">
                <strong>Author:</strong> {book.author}
              </p>
              <p className="mb-2">
                <strong>Publisher:</strong> {book.publisher}
              </p>
            </div>

            <div className="col-md-6">
              <p className="mb-2">
                <strong>Published Date:</strong> {book.publishedDate || "N/A"}
              </p>
            </div>
          </div>

          <hr />

          <h5 className="fw-semibold">Overview</h5>
          <p className="text-muted" style={{ lineHeight: "1.7" }}>
            {book.overview}
          </p>
        </div>

        <div className="card-footer d-flex justify-content-end">
          <Link to="/" className="btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>
    </div>
  );
}