import 'bootstrap';
import '../css/app.css';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from "./pages/home";
import Bookmarks from './pages/Bookmarks';
import Register from './pages/Register'
import Login from './pages/Login';
import Categories from './pages/Categories';
import NotFound from './pages/NotFound';
import { AuthProvider } from './contexts/AuthContext';
import ProtectRoute from './Components/ProtectedRoute';

// Example React component
function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />} >
                        <Route index element={<Home />} />
                        <Route path='/bookmarks' element={
                            <ProtectRoute>
                                <Bookmarks />
                            </ProtectRoute>
                        } />
                        <Route path='/categories' element={
                            <ProtectRoute>
                                <Categories />
                            </ProtectRoute>
                        } />
                    </Route>

                    <Route path='/register' element={<Register />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='*' element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

// Render the React component
if (document.getElementById('app')) {
    ReactDOM.createRoot(document.getElementById('app')).render(<App />);
}