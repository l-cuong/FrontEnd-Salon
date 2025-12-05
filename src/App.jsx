import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import MainLayout from './components/MainLayout';
import AuthLayout from './components/AuthLayout';
import HelpSupport from './pages/HelpSupport';
import { AuthProvider } from './context/AuthContext';

function App() {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    {/* Public Routes (Auth) */}
                    <Route element={<AuthLayout />}>
                        <Route path="/" element={<Navigate to="/login" replace />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Route>

                    {/* Protected Routes */}
                    <Route element={<MainLayout />}>
                        <Route path="/home" element={<HelpSupport />} />
                        {/* Add other routes here as needed */}
                    </Route>
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
