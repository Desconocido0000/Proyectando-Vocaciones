import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import Home from './pages/home';
import Carreras from './pages/carrerras';
import Edicion from './pages/ediciones';
import Organizadores from './pages/organizadores';
import Gallery from './pages/Gallery'; 
import './App.css'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/carreras" element={<Carreras />} />
        <Route path="/galeria" element={<Gallery />} />
        <Route path="/organizadores" element={<Organizadores />} />
        <Route path="/ediciones/:version" element={<Edicion />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;