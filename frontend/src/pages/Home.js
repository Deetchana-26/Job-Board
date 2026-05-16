import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getJobs } from '../api';

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (type) params.type = type;
      if (location) params.location = location;
      const { data } = await getJobs(params);
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const getTagClass = (jobType) => {
    if (jobType === 'Remote') return 'tag remote';
    if (jobType === 'Internship') return 'tag internship';
    return 'tag';
  };

  const timeAgo = (date) => {
    const diff = Math.floor((Date.now() - new Date(date)) / 1000 / 60 / 60 / 24);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return `${diff} days ago`;
  };

  return (
    <div>
      <div className="page-header">
        <h2>Browse Jobs ({jobs.length})</h2>
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search jobs, companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Remote</option>
          <option>Internship</option>
          <option>Contract</option>
        </select>
        <button type="submit">Search</button>
      </form>

      {loading ? (
        <p>Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p>No jobs found. Try different search terms.</p>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="job-card"
              onClick={() => navigate(`/jobs/${job._id}`)}
            >
              <h3>{job.title}</h3>
              <p className="company">
                {job.company} &bull; {job.location}
              </p>
              <div className="tags">
                <span className={getTagClass(job.type)}>{job.type}</span>
                {job.salary && <span className="tag">{job.salary}</span>}
                <span className="tag" style={{ marginLeft: 'auto', background: '#f9f9f9', color: '#999' }}>
                  {timeAgo(job.createdAt)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}