import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SSOPage from './SSOPage';
import Login from './Login.js';
import ProtectedRoute from './ProtectedRoute.js';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/sso" element={<ProtectedRoute><SSOPage /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;
