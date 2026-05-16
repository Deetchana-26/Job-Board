import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getJobApplications, updateApplicationStatus } from '../api';

const statuses = ['pending', 'reviewed', 'shortlisted', 'rejected'];

const statusClass = {
  pending: 'status-badge status-pending',
  reviewed: 'status-badge status-reviewed',
  shortlisted: 'status-badge status-shortlisted',
  rejected: 'status-badge status-rejected',
};

export default function JobApplications() {
  const { jobId } = useParams();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getJobApplications(jobId)
      .then(({ data }) => setApps(data))
      .finally(() => setLoading(false));
  }, [jobId]);

  const handleStatusChange = async (appId, status) => {
    try {
      const { data } = await updateApplicationStatus(appId, status);
      setApps((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status: data.status } : a))
      );
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (loading) return <p>Loading applications...</p>;

  return (
    <div>
      <div className="page-header">
        <h2>Applications Received ({apps.length})</h2>
      </div>
      {apps.length === 0 ? (
        <p>No applications yet for this job.</p>
      ) : (
        <div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Email</th>
                  <th>Applied</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {apps.map((app) => (
                  <tr key={app._id}>
                    <td
                      style={{ cursor: 'pointer', color: '#e94560' }}
                      onClick={() => setSelected(selected?._id === app._id ? null : app)}
                    >
                      {app.applicant.name}
                    </td>
                    <td>{app.applicant.email}</td>
                    <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span className={statusClass[app.status]}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app._id, e.target.value)}
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {selected && (
            <div style={{
              marginTop: '1.5rem',
              background: 'white',
              borderRadius: '12px',
              padding: '1.5rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}>
              <h3 style={{ marginBottom: '0.5rem' }}>
                Cover Letter — {selected.applicant.name}
              </h3>
              {selected.phone && (
                <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  📞 {selected.phone}
                </p>
              )}
              <p style={{ lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                {selected.coverLetter}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}