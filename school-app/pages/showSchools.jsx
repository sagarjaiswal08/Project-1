import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/schools');
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Failed to fetch');
        setSchools(json.data || []);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>Schools</h1>
        <Link className="link" href="/addSchool">+ Add School</Link>
      </div>

      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="grid">
          {schools.map((s) => (
            <article key={s.id} className="card">
              <img src={s.image} alt={s.name} />
              <h3 style={{ marginTop: '.6rem', marginBottom: '.1rem' }}>{s.name}</h3>
              <p className="small">{s.address}</p>
              <p className="small" style={{ opacity: .8 }}>{s.city}</p>
            </article>
          ))}
          {schools.length === 0 && (
            <div className="card">
              <p>No schools yet. <Link className="link" href="/addSchool">Add one?</Link></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
