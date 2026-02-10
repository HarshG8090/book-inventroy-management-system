import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-4 max-w-7xl mx-auto">
        <AppRoutes />
      </div>
    </div>
  );
}

export default App;
