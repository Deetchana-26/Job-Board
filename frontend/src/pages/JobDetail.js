import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { applyForJob, deleteJob, getJob } from '../api';
import { useAuth } from '../context/AuthContext';

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApply, setShowApply] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [phone, setPhone] = useState('');
  const [applyError, setApplyError] = useState('');
  const [applySuccess, setApplySuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getJob(id)
      .then(({ data }) => setJob(data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleApply = async (e) => {
    e.preventDefault();
    setApplyError('');
    setSubmitting(true);
    try {
      await applyForJob({ jobId: id, coverLetter, phone });
      setApplySuccess('Application submitted successfully!');
      setShowApply(false);
    } catch (err) {
      setApplyError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this job posting?')) return;
    try {
      await deleteJob(id);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!job) return <p>Job not found.</p>;

  const isOwner = user && job.postedBy._id === user._id;

  return (
    <div className="job-detail">
      <h1>{job.title}</h1>
      <div className="meta">
        <span>🏢 {job.company}</span>
        <span>📍 {job.location}</span>
        <span>💼 {job.type}</span>
        {job.salary && <span>💰 {job.salary}</span>}
      </div>

      <section>
        <h3>Job Description</h3>
        <p style={{ lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{job.description}</p>
      </section>

      {job.requirements && (
        <section>
          <h3>Requirements</h3>
          <p style={{ lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{job.requirements}</p>
        </section>
      )}

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
        {user && user.role === 'jobseeker' && !applySuccess && (
          <button
            className="btn btn-primary"
            onClick={() => setShowApply(!showApply)}
          >
            {showApply ? 'Cancel' : 'Apply Now'}
          </button>
        )}

        {isOwner && (
          <>
            <Link to={`/job-applications/${id}`} className="btn btn-secondary">
              View Applications
            </Link>
            <button className="btn btn-outline" onClick={handleDelete}>
              Delete Job
            </button>
          </>
        )}

        {!user && (
          <Link to="/login" className="btn btn-primary">Login to Apply</Link>
        )}
      </div>

      {applySuccess && (
        <p style={{ color: 'green', marginTop: '1rem' }}>{applySuccess}</p>
      )}

      {showApply && (
        <form
          onSubmit={handleApply}
          style={{
            marginTop: '1.5rem',
            background: '#f9f9f9',
            padding: '1.5rem',
            borderRadius: '10px',
          }}
        >
          <h3 style={{ marginBottom: '1rem' }}>Apply for {job.title}</h3>
          {applyError && <p className="error">{applyError}</p>}

          <div className="form-group">
            <label>Phone (optional)</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9876543210"
            />
          </div>

          <div className="form-group">
            <label>Cover Letter *</label>
            <textarea
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              rows={6}
              placeholder="Tell the employer why you are a great fit for this role..."
              required
            />
          </div>

          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      )}
    </div>
  );
}