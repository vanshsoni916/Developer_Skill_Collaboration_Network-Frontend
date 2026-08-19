import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';

export default function Navbar() {
  const { email, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="flex gap-4 text-sm font-medium">
        <Link to="/developers" className="text-gray-700 hover:text-blue-600">
          Developers
        </Link>
        <Link to="/search" className="text-gray-700 hover:text-blue-600">
          Search
        </Link>
        <Link to="/connect" className="text-gray-700 hover:text-blue-600">
          Connect
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500 hidden sm:inline">{email}</span>
        <button
          onClick={handleLogout}
          className="text-sm bg-gray-100 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-200 transition"
        >
          Log out
        </button>
      </div>
    </nav>
  );
}