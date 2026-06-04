import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Search from './pages/Search';
import TeamDetail from './pages/TeamDetail';
import PlayerDetail from './pages/PlayerDetail';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Search />} />
          <Route path="/team/:id" element={<TeamDetail />} />
          <Route path="/player/:id" element={<PlayerDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
