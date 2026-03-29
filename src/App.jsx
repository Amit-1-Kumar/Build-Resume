import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Templates from './pages/Templates';
import Preview from './pages/Preview';
import Dashboard from './pages/Dashboard';
import Fonts from './pages/Fonts';
import Auth from './pages/Auth';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <div
      style={{
        backgroundColor: '#0F2F2F',
        color: '#D1D5DB',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        minHeight: '100vh',
      }}
    >
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/fonts" element={<Fonts />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
