import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Developers from './pages/Developers';
import DeveloperProfile from './pages/DeveloperProfile';
import Search from './pages/Search';
import Connect from './pages/Connect';

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/developers"
        element={
          <ProtectedRoute>
            <Developers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/developers/:name"
        element={
          <ProtectedRoute>
            <DeveloperProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/search"
        element={
          <ProtectedRoute>
            <Search/>
          </ProtectedRoute>
        }
      />
      <Route path="/connect" element={<ProtectedRoute><Connect/></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;