import "./App.css";
import Products from "./components/products/Product";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home/Home";
import Navbar from "./components/shared/NavBar";
import About from "./components/About";
import Contact from "./components/Contact";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={ <Contact/>} />
      </Routes>
    </Router>
  );
}

export default App;
