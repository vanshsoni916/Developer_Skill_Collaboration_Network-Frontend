import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';

export default function DeveloperProfile() {
  const { name } = useParams(); // reads the :name part of the URL
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/developers/${encodeURIComponent(name)}`);
        setProfile(res.data);
      } catch (err) {
        setError(
          err.response?.status === 404
            ? 'Developer not found.'
            : 'Could not load profile. Is the server running?'
        );
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [name]); // re-fetch if the URL param changes (e.g. navigating between profiles)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6">
        <Link to="/developers" className="text-blue-600 text-sm font-medium hover:underline">
          &larr; Back to Developers
        </Link>

        {loading && <div className="text-gray-500 text-center py-10">Loading profile...</div>}

        {error && !loading && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3 mt-4">
            {error}
          </div>
        )}

        {!loading && !error && profile && (
          <div className="mt-4 bg-white rounded-xl shadow-sm p-6 space-y-5">
            <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>

            <ProfileSection title="Skills" items={profile.skills} emptyText="No skills listed" color="blue" />
            <ProfileSection title="Company" items={profile.companies} emptyText="No company listed" color="green" />
            <ProfileSection title="Project" items={profile.projects} emptyText="No project listed yet" color="purple" />
            <ProfileSection
              title="Collaborators"
              items={profile.collaborators}
              emptyText="No direct collaborators yet"
              color="gray"
              linkTo
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Small reusable block: a labeled section with a list of pill-style tags.
// linkTo makes each tag clickable (used for collaborators, to jump to their profile).
function ProfileSection({ title, items, emptyText, color, linkTo }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    purple: 'bg-purple-50 text-purple-700',
    gray: 'bg-gray-100 text-gray-700',
  };

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">{title}</h2>
      {items.length === 0 ? (
        <p className="text-gray-400 text-sm italic">{emptyText}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {items.map((item) =>
            linkTo ? (
              <Link
                key={item}
                to={`/developers/${encodeURIComponent(item)}`}
                className={`px-3 py-1.5 rounded-full text-sm font-medium ${colorClasses[color]} hover:opacity-75 transition`}
              >
                {item}
              </Link>
            ) : (
              <span key={item} className={`px-3 py-1.5 rounded-full text-sm font-medium ${colorClasses[color]}`}>
                {item}
              </span>
            )
          )}
        </div>
      )}
    </div>
  );
}