
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AboutTheCompany from "./AboutTheCompany";
import ProductCard from "./ProductCard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AboutTheCompany />} />
        <Route path="/about" element={<AboutTheCompany />} />
        <Route path="/product" element={<ProductCard />} />
        <Route path="*" element={<Navigate to="/product" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
