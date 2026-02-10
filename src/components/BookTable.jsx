import { Link } from "react-router-dom";

export default function BookTable({ books, onDelete }) {
  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="w-full">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Title</th>
            <th className="p-3">Author</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id} className="border-t">
              <td className="p-3">
                <Link to={`/book/${book.id}`} className="text-blue-600">
                  {book.title}
                </Link>
              </td>
              <td className="p-3">{book.author}</td>
              <td className="p-3 space-x-3">
                <Link to={`/edit/${book.id}`} className="text-yellow-600">
                  Edit
                </Link>
                <button
                  onClick={() => onDelete(book.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}