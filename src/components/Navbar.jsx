import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className=" bg-white shadow p-4 flex justify-between">
      <h1 className="font-bold text-xl">Book Inventory</h1>
      <Link to="/add" className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Book
      </Link>
    </nav>
  );
}
