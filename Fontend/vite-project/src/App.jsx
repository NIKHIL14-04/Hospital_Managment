import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './componets/LoginForm';
import RegisterForm from './componets/RegisterForm';
import Dashboard from './componets/Dashboard';
import AuthPage from './componets/AuthPage';


function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}


export default App
