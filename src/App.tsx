import AuthProvider from './components/AuthProvider'
import CartProvider from './components/CartProvider'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './HomePage';

import { Catalog } from './Catalog';
import AboutTheCompany from './AboutTheCompany';
import CartPage from './pages/CartPage/CartPage';
import AboutTheApp from './pages/AboutTheApp/AboutTheApp';

import LoginPage from './pages/LoginPage/LoginPage';
import RegisterPage from './pages/RegisterPage/RegisterPage';
import ProductPage from './pages/ProductPage/ProductPage';
import BlogPage from './pages/BlogPage/BlogPage';
import BlogEditorPage from './pages/BlogEditorPage/BlogEditorPage';
import BlogArticlePage from './pages/BlogArticlePage/BlogArticlePage';
import DocumentPage from './pages/DocumentPage';
import { DOCUMENTS } from './utils/documents';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <CartProvider>
                    <Routes>
                        <Route path="/" element={<HomePage />} />

                        <Route path="/catalog" element={<Catalog />} />
                        <Route path="/about" element={<AboutTheCompany />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="/app" element={<AboutTheApp />} />
                        <Route path="/blog" element={<BlogPage />} />
                        <Route path="/blog/editor" element={<BlogEditorPage />} />
                        <Route path="/blog/:articleId" element={<BlogArticlePage />} />

                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/product" element={<ProductPage />} />
                        {Object.entries(DOCUMENTS).map(([path, title]) => (
                            <Route key={path} path={path} element={<DocumentPage title={title} />} />
                        ))}

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </CartProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
