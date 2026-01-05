import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProductsPage } from './pages/ProductsPage';
import { PacksPage } from './pages/PacksPage';
import { CoastersPage } from './pages/CoastersPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produits" element={<ProductsPage />} />
          <Route path="/packs" element={<PacksPage />} />
          <Route path="/coasters" element={<CoastersPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
