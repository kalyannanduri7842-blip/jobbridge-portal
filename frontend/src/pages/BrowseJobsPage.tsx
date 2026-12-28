import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api, { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { ApiEnvelope, Job } from '../types';

export default function BrowseJobsPage({ insidePortal = false }: { insidePortal?: boolean }) {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [employmentType, setEmploymentType] = useState('');
  const [experience, setExperience] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadJobs = async () => {
    setLoading(true);
    setMessage('');
    try {
      const params: Record<string, string> = {};
      if (q.trim()) params.q = q.trim();
      if (location.trim()) params.location = location.trim();
      if (category.trim()) params.category = category.trim();
      if (employmentType) params.employmentType = employmentType;
      if (experience.trim()) params.experience = experience.trim();
      const res = await api.get<ApiEnvelope<Job[]>>('/api/jobs', { params });
      setJobs(res.data.data || []);
    } catch (err) {
      setMessage(getErrorMessage(err, 'Failed to fetch jobs.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, [employmentType]);

  const toggleSave = async (job: Job) => {
    try {
      if (job.savedByCurrentUser) {
        await api.delete(`/api/saved-jobs/${job.id}`);
      } else {
        await api.post(`/api/saved-jobs/${job.id}`);
      }
      await loadJobs();
    } catch (err) {
      setMessage(getErrorMessage(err, 'Unable to update saved job.'));
    }
  };

  const detailBase = insidePortal ? '/job-seeker/jobs' : '/jobs';

  return (
    <div className={insidePortal ? '' : 'container py-4'}>
      <h2 className="h4 fw-bold mb-1">Browse Open Jobs</h2>
      <p className="text-muted small mb-3">
        Showing published openings sorted by latest release date.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          loadJobs();
        }}
        className="jb-box p-3 mb-3"
        style={{ backgroundColor: '#F5F5F5' }}
      >
        <div className="row g-2 align-items-end">
          <div className="col-md-3">
            <label className="form-label small fw-semibold mb-1">Title / Company / Skill</label>
            <input className="form-control form-control-sm" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search keyword..." />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Location</label>
            <input className="form-control form-control-sm" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City or Remote" />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Employment Type</label>
            <select className="form-select form-select-sm" value={employmentType} onChange={(e) => setEmploymentType(e.target.value)}>
              <option value="">All Types</option>
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="INTERNSHIP">Internship</option>
              <option value="CONTRACT">Contract</option>
              <option value="REMOTE">Remote</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Experience</label>
            <input className="form-control form-control-sm" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="e.g. Fresher, 0-2" />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Category</label>
            <input className="form-control form-control-sm" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Optional category" />
          </div>
          <div className="col-md-1">
            <button type="submit" className="btn btn-sm btn-jb-primary w-100">Filter</button>
          </div>
        </div>
      </form>

      {message && <div className="alert alert-danger py-2 px-3 small">{message}</div>}

      <div className="jb-box table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>Job Title &amp; Company</th>
              <th>Location</th>
              <th>Type</th>
              <th>Experience</th>
              <th>Salary Range</th>
              <th>Deadline</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="text-center text-muted py-4 small">Loading jobs...</td></tr>
            ) : jobs.length === 0 ? (
              <tr><td colSpan={7} className="text-center text-muted py-4 small">No matching published jobs found.</td></tr>
            ) : (
              jobs.map((job) => (
                <tr key={job.id}>
                  <td>
                    <div className="fw-semibold">{job.title}</div>
                    <div className="text-muted small">{job.companyName} · {job.category}</div>
                  </td>
                  <td>{job.location}</td>
                  <td><span className="jb-tag">{job.employmentType}</span></td>
                  <td>{job.experienceRequired}</td>
                  <td>{job.salaryRange}</td>
                  <td>{job.applicationDeadline}</td>
                  <td className="text-end text-nowrap">
                    <div className="d-inline-flex gap-1">
                      {user?.role === 'JOB_SEEKER' && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => toggleSave(job)}
                        >
                          {job.savedByCurrentUser ? 'Saved' : 'Save'}
                        </button>
                      )}
                      <Link to={`${detailBase}/${job.id}`} className="btn btn-sm btn-jb-primary">
                        {job.appliedByCurrentUser ? 'Applied / View' : 'View & Apply'}
                      </Link>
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
