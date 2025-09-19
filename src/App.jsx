// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Lokasi from './pages/lokasi';
import Destinasi from './pages/destinasi';
import Galery from './pages/galery';
import Hotel from './pages/hotel'; 
import Parapat from './pages/parapat';
import Paropo from './pages/paropo'; 
import Sipinsur from './pages/sipinsur';
import Patung from './pages/patung';
import Gibeon from './pages/gibeon';
import Gunung from './pages/gunung';
import Eden from './pages/eden'; 

function App() {
  return (
    <Router>
      <div className='pt-20'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lokasi" element={<Lokasi />} />
          <Route path="/destinasi" element={<Destinasi />} /> 
          <Route path="/galery" element={<Galery />} />
          <Route path="/hotel" element={<Hotel />} /> 
          <Route path="/parapat" element={<Parapat />} />
          <Route path="/paropo" element={<Paropo />} />
          <Route path="/sipinsur" element={<Sipinsur />} />
          <Route path="/patung" element={<Patung />} />
          <Route path="/gibeon" element={<Gibeon />} />
          <Route path="/gunung" element={<Gunung />} />
          <Route path="/eden" element={< Eden />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
