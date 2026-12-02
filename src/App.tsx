import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { Catalog } from './Catalog';
import AboutTheCompany from './AboutTheCompany';
import ProductCard from "./ProductCard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/catalog" replace />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/product" element={<ProductCard />} />
        <Route path="/about" element={<AboutTheCompany />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;