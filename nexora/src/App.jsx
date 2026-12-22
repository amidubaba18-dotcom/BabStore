// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import NotFound from './pages/NotFound';
import Archive from './pages/Archive';
import PhilosophyPage from './pages/PhilosophyPage';
import ContactPage from './pages/ContactPage';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/CartPage';
import ScrollToTop from './components/common/ScrollToTop';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <div className="min-h-screen bg-black selection:bg-blue-600/30 selection:text-white antialiased">
          <Navbar />
          <main>

            <ScrollToTop />

            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path='/shop' element={<Archive />} />
              <Route path='/cart' element={<CartPage />} />
              <Route path='/philosophy' element={<PhilosophyPage />} />
              <Route path='/contact' element={<ContactPage />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;