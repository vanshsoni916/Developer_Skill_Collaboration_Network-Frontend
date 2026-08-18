import { useEffect, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

export default function Connect() {
  const [developers, setDevelopers] = useState([]);
  const [personA, setPersonA] = useState('');
  const [personB, setPersonB] = useState('');
  const [path, setPath] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/developers').then((res) => setDevelopers(res.data.developers)).catch(() => {});
  }, []);

  async function handleConnect(e) {
    e.preventDefault();
    setError('');
    setPath(null);

    if (!personA || !personB) return;
    if (personA === personB) {
      setError('Pick two different people.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.get('/connect', { params: { a: personA, b: personB } });
      setPath(res.data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? 'No connection found between these two people.'
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Connect two people</h1>
        <p className="text-gray-500 text-sm mb-4">
          Finds the shortest chain of relationships between them — even indirect ones.
        </p>

        <form onSubmit={handleConnect} className="space-y-3 mb-6">
          <PersonSelect label="Person A" value={personA} onChange={setPersonA} options={developers} />
          <PersonSelect label="Person B" value={personB} onChange={setPersonB} options={developers} />

          <button
            type="submit"
            disabled={!personA || !personB || loading}
            className="w-full bg-blue-600 text-white font-semibold rounded-md py-3 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? 'Finding path...' : 'Find connection'}
          </button>
        </form>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3">
            {error}
          </div>
        )}

        {path && !loading && <PathDisplay path={path} />}
      </div>
    </div>
  );
}

function PersonSelect({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-3 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select a person...</option>
        {options.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>
    </div>
  );
}

// Renders the path as: Node --[RELATIONSHIP]--> Node --[RELATIONSHIP]--> Node
function PathDisplay({ path }) {
  const hops = path.relationships.length;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <p className="text-sm text-gray-500 mb-4">
        {hops} {hops === 1 ? 'hop' : 'hops'} apart
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {path.nodes.map((node, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
              {node}
            </span>
            {i < path.relationships.length && (
              <span className="text-gray-400 text-xs font-mono whitespace-nowrap">
                --[{path.relationships[i]}]--&gt;
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}