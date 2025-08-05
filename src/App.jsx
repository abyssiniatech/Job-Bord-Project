import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Apply from "./pages/Apply";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/apply/:id" element={<Apply />} />
        </Routes>
        <footer className="bg-black text-white rounded p-4 mt-4 text-center">&copy;|2025|Surafel Mengist</footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
