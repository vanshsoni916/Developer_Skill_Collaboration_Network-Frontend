import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';

export default function Search() {
  const [skills, setSkills] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/skills').then((res) => setSkills(res.data.skills)).catch(() => {});
  }, []);

  async function handleSearch(e) {
    e.preventDefault();
    if (!selectedSkill) return;
    setLoading(true);
    setError('');
    setResults(null);
    try {
      const res = await api.get('/search', { params: { skill: selectedSkill } });
      setResults(res.data);
    } catch (err) {
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Find people by skill</h1>
        <p className="text-gray-500 text-sm mb-4">
          Shows people who know the skill directly, and people connected to it through a collaborator.
        </p>

        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <select
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="flex-1 border border-gray-300 rounded-md px-3 py-3 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a skill...</option>
            {skills.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button
            type="submit"
            disabled={!selectedSkill || loading}
            className="bg-blue-600 text-white font-semibold px-5 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Search
          </button>
        </form>

        {loading && <div className="text-gray-500 text-center py-6">Searching...</div>}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3">
            {error}
          </div>
        )}

        {results && !loading && (
          <div className="space-y-6">
            <ResultGroup
              title="Knows it directly"
              names={results.direct}
              emptyText="No one knows this skill directly."
              color="blue"
            />
            <ResultGroup
              title="Connected through a collaborator"
              names={results.indirect}
              emptyText="No indirect connections found."
              color="amber"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function ResultGroup({ title, names, emptyText, color }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
  };

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-700 mb-2">
        {title} <span className="text-gray-400 font-normal">({names.length})</span>
      </h2>
      {names.length === 0 ? (
        <p className="text-gray-400 text-sm italic">{emptyText}</p>
      ) : (
        <ul className="space-y-2">
          {names.map((name) => (
            <li key={name}>
              <Link
                to={`/developers/${encodeURIComponent(name)}`}
                className={`block border rounded-lg px-4 py-3 font-medium hover:opacity-75 transition ${colorClasses[color]}`}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}