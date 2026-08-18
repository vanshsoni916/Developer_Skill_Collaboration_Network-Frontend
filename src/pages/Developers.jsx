import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';

export default function Developers() {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchDevelopers() {
      try {
        const res = await api.get('/developers');
        setDevelopers(res.data.developers);
      } catch (err) {
        setError('Could not load developers. Is the server running?');
      } finally {
        setLoading(false);
      }
    }
    fetchDevelopers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Developers</h1>

        {loading && (
          <div className="text-gray-500 text-center py-10">Loading developers...</div>
        )}

        {error && !loading && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3">
            {error}
          </div>
        )}

        {!loading && !error && developers.length === 0 && (
          <div className="text-gray-500 text-center py-10">No developers found.</div>
        )}

        {!loading && !error && developers.length > 0 && (
          <ul className="space-y-2">
            {developers.map((name) => (
              <li key={name}>
                <Link
                  to={`/developers/${encodeURIComponent(name)}`}
                  className="block bg-white rounded-lg shadow-sm px-4 py-4 text-gray-900 font-medium hover:bg-blue-50 hover:text-blue-700 transition"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}