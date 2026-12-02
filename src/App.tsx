
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { Catalog } from './Catalog';
import AboutTheCompany from './AboutTheCompany';
import CartPage from './pages/CartPage/CartPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/catalog" replace />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/about" element={<AboutTheCompany />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
