import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../../api/client';
import type { ApiEnvelope, Job } from '../../types';

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (statusFilter) params.status = statusFilter;
      if (q.trim()) params.q = q.trim();
      const res = await api.get<ApiEnvelope<Job[]>>('/api/jobs', { params });
      setJobs(res.data.data || []);
    } catch (err) {
      setFeedback(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [statusFilter]);

  const act = async (id: number, action: 'publish' | 'unpublish' | 'close' | 'delete') => {
    if (action === 'delete' && !window.confirm('Delete this job posting and its applications?')) return;
    try {
      if (action === 'delete') {
        await api.delete(`/api/jobs/${id}`);
      } else {
        await api.patch(`/api/jobs/${id}/${action}`);
      }
      await load();
    } catch (err) {
      setFeedback(getErrorMessage(err));
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h4 fw-bold mb-0">Manage Jobs</h2>
          <div className="small text-muted">Publish, unpublish, edit, close, or delete job postings.</div>
        </div>
        <Link to="/admin/jobs/new" className="btn btn-sm btn-jb-primary">Post New Job</Link>
      </div>

      <div className="jb-box p-3 mb-3 d-flex flex-wrap gap-2 align-items-end" style={{ backgroundColor: '#F5F5F5' }}>
        <div>
          <label className="form-label small fw-semibold mb-1">Status</label>
          <select className="form-select form-select-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="PUBLISHED">PUBLISHED</option>
            <option value="DRAFT">DRAFT</option>
            <option value="CLOSED">CLOSED</option>
          </select>
        </div>
        <div className="flex-grow-1" style={{ maxWidth: 320 }}>
          <label className="form-label small fw-semibold mb-1">Search</label>
          <div className="input-group input-group-sm">
            <input className="form-control" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Title or company..." />
            <button type="button" className="btn btn-jb-dark" onClick={load}>Search</button>
          </div>
        </div>
      </div>

      {feedback && <div className="alert alert-danger py-2 px-3 small">{feedback}</div>}

      <div className="jb-box table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Location &amp; Type</th>
              <th>Deadline</th>
              <th>Status</th>
              <th>Apps</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="text-center text-muted small py-4">Loading jobs...</td></tr>
            ) : jobs.length === 0 ? (
              <tr><td colSpan={7} className="text-center text-muted small py-4">No jobs found.</td></tr>
            ) : (
              jobs.map((j) => (
                <tr key={j.id}>
                  <td className="fw-semibold">{j.title}</td>
                  <td>{j.companyName}</td>
                  <td className="small">{j.location} · {j.employmentType}</td>
                  <td className="small">{j.applicationDeadline}</td>
                  <td>
                    <span className={`jb-tag ${
                      j.status === 'PUBLISHED' ? 'jb-tag-success' : j.status === 'CLOSED' ? 'jb-tag-danger' : ''
                    }`}>{j.status}</span>
                  </td>
                  <td>{j.applicationCount}</td>
                  <td className="text-end text-nowrap">
                    <div className="d-inline-flex gap-1">
                      <Link to={`/admin/jobs/${j.id}/edit`} className="btn btn-sm btn-outline-secondary">Edit</Link>
                      {j.status !== 'PUBLISHED' && (
                        <button type="button" className="btn btn-sm btn-jb-primary" onClick={() => act(j.id, 'publish')}>
                          Publish
                        </button>
                      )}
                      {j.status === 'PUBLISHED' && (
                        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => act(j.id, 'unpublish')}>
                          Unpublish
                        </button>
                      )}
                      {j.status !== 'CLOSED' && (
                        <button type="button" className="btn btn-sm btn-jb-dark" onClick={() => act(j.id, 'close')}>
                          Close
                        </button>
                      )}
                      <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => act(j.id, 'delete')}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
