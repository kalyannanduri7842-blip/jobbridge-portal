import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../../api/client';
import type { ApiEnvelope, Job } from '../../types';

export default function JobSeekerSavedJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get<ApiEnvelope<Job[]>>('/api/saved-jobs');
      setJobs(res.data.data || []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const removeSaved = async (jobId: number) => {
    await api.delete(`/api/saved-jobs/${jobId}`);
    await load();
  };

  return (
    <div>
      <h2 className="h4 fw-bold mb-1">Saved Jobs</h2>
      <p className="small text-muted mb-3">Quickly access bookmarked job postings and submit applications before the deadline.</p>

      {error && <div className="alert alert-danger py-2 px-3 small">{error}</div>}

      <div className="jb-box table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>Salary</th>
              <th>Deadline</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="text-center text-muted small py-4">Loading saved jobs...</td></tr>
            ) : jobs.length === 0 ? (
              <tr><td colSpan={6} className="text-center text-muted small py-4">No saved jobs yet.</td></tr>
            ) : (
              jobs.map((j) => (
                <tr key={j.id}>
                  <td className="fw-medium">{j.title}</td>
                  <td>{j.companyName}</td>
                  <td>{j.location}</td>
                  <td>{j.salaryRange}</td>
                  <td>{j.applicationDeadline}</td>
                  <td className="text-end text-nowrap">
                    <Link to={`/job-seeker/jobs/${j.id}`} className="btn btn-sm btn-jb-primary me-1">
                      {j.appliedByCurrentUser ? 'Applied' : 'View & Apply'}
                    </Link>
                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeSaved(j.id)}>
                      Remove
                    </button>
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
