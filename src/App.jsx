import { BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';


function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Login Route*/}
                <Route path="/" element={<Login />} />

                {/* Dashboard Route*/}
                <Route path="/dashboard" element={<Dashboard />} />

                {/* Any othe route goes to the login route*/}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App
