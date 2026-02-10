import { Routes, Route } from "react-router-dom";
import BookList from "../pages/BookList";
import BookDetails from "../pages/BookDetails";
import BookForm from "../pages/BookForm";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<BookList />} />
      <Route path="/book/:id" element={<BookDetails />} />
      <Route path="/add" element={<BookForm />} />
      <Route path="/edit/:id" element={<BookForm />} />
    </Routes>
  );
}
