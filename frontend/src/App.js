import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Quiz from './pages/Quiz';
import ResultPage from './pages/ResultPage';
import Categories from './pages/Categories';
import AddQuestion from './pages/AddQuestion';
import AdminStudents from './pages/AdminStudents';
import AdminHistory from './pages/AdminHistory';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student" element={<PrivateRoute allowedRole="student"><StudentDashboard /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute allowedRole="admin"><AdminDashboard /></PrivateRoute>} />
        <Route path="/categories" element={<PrivateRoute><Categories /></PrivateRoute>} />
        <Route path="/quiz/:category_id" element={<PrivateRoute><Quiz /></PrivateRoute>} />
        <Route path="/result" element={<PrivateRoute><ResultPage /></PrivateRoute>} />
        <Route path="/add-question" element={<PrivateRoute allowedRole="admin"><AddQuestion /></PrivateRoute>} />
        <Route path="/admin/students" element={<PrivateRoute allowedRole="admin"><AdminStudents /></PrivateRoute>} />
        <Route path="/admin/history" element={<PrivateRoute allowedRole="admin"><AdminHistory /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;