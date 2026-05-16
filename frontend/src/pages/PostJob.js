import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from '../api';

export default function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    salary: '',
    description: '',
    requirements: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await createJob(form);
      navigate(`/jobs/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card" style={{ maxWidth: '640px' }}>
      <h2>Post a New Job</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Job Title *</label>
          <input name="title" value={form.title} onChange={handleChange}
            placeholder="e.g. Frontend Developer" required />
        </div>
        <div className="form-group">
          <label>Company Name *</label>
          <input name="company" value={form.company} onChange={handleChange}
            placeholder="e.g. Acme Corp" required />
        </div>
        <div className="form-group">
          <label>Location *</label>
          <input name="location" value={form.location} onChange={handleChange}
            placeholder="e.g. Chennai / Remote" required />
        </div>
        <div className="form-group">
          <label>Job Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Remote</option>
            <option>Internship</option>
            <option>Contract</option>
          </select>
        </div>
        <div className="form-group">
          <label>Salary (optional)</label>
          <input name="salary" value={form.salary} onChange={handleChange}
            placeholder="e.g. ₹8-12 LPA" />
        </div>
        <div className="form-group">
          <label>Job Description *</label>
          <textarea name="description" value={form.description}
            onChange={handleChange} rows={6}
            placeholder="Describe the role and responsibilities..." required />
        </div>
        <div className="form-group">
          <label>Requirements (optional)</label>
          <textarea name="requirements" value={form.requirements}
            onChange={handleChange} rows={4}
            placeholder="Skills, qualifications, experience..." />
        </div>

        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Posting...' : 'Post Job'}
        </button>
      </form>
    </div>
  );
}