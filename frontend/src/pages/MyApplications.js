import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyApplications } from '../api';

const statusClass = {
  pending: 'status-badge status-pending',
  reviewed: 'status-badge status-reviewed',
  shortlisted: 'status-badge status-shortlisted',
  rejected: 'status-badge status-rejected',
};

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyApplications()
      .then(({ data }) => setApps(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading applications...</p>;

  return (
    <div>
      <div className="page-header">
        <h2>My Applications ({apps.length})</h2>
      </div>

      {apps.length === 0 ? (
        <p>
          You haven't applied to any jobs yet.{' '}
          <Link to="/">Browse jobs</Link>
        </p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Type</th>
                <th>Status</th>
                <th>Applied</th>
              </tr>
            </thead>
            <tbody>
              {apps.map((app) => (
                <tr key={app._id}>
                  <td>
                    <Link to={`/jobs/${app.job._id}`}>{app.job.title}</Link>
                  </td>
                  <td>{app.job.company}</td>
                  <td>{app.job.location}</td>
                  <td>{app.job.type}</td>
                  <td>
                    <span className={statusClass[app.status]}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </td>
                  <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}