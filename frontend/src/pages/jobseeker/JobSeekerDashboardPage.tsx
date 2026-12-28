import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import type { ApiEnvelope, JobSeekerDashboardData } from '../../types';

export default function JobSeekerDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<JobSeekerDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<ApiEnvelope<JobSeekerDashboardData>>('/api/dashboard/job-seeker')
      .then((res) => setData(res.data.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="small text-muted">Loading Job Seeker dashboard...</div>;
  if (error || !data) return <div className="alert alert-danger small">{error || 'Unable to load dashboard.'}</div>;

  const stats = [
    { label: 'Available Jobs', value: data.availableJobsCount },
    { label: 'Applied Jobs', value: data.appliedJobsCount },
    { label: 'Pending Applications', value: data.pendingApplicationsCount },
    { label: 'Shortlisted / Interview', value: data.shortlistedApplicationsCount },
    { label: 'Saved Jobs', value: data.savedJobsCount },
  ];

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h2 className="h4 fw-bold mb-0">Welcome, {user?.fullName}</h2>
          <div className="small text-muted">Track your applications and apply for published opportunities.</div>
        </div>
        <div className="d-flex gap-2">
          <Link to="/job-seeker/jobs" className="btn btn-sm btn-jb-primary">Browse Open Jobs</Link>
          <Link to="/job-seeker/profile" className="btn btn-sm btn-jb-dark">Update Profile &amp; Resume</Link>
        </div>
      </div>

      <div className="row g-3 mb-4">
        {stats.map((s) => (
          <div key={s.label} className="col-6 col-md-4 col-xl">
            <div className="jb-stat">
              <div className="jb-stat-label">{s.label}</div>
              <div className="jb-stat-num">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="jb-box">
            <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center" style={{ backgroundColor: '#F5F5F5' }}>
              <h3 className="h6 fw-bold mb-0">Recently Published Jobs</h3>
              <Link to="/job-seeker/jobs" className="small text-decoration-none text-dark fw-semibold">Browse all</Link>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentJobs.map((j) => (
                    <tr key={j.id}>
                      <td className="fw-medium">{j.title}</td>
                      <td className="small">{j.companyName}</td>
                      <td className="small">{j.location}</td>
                      <td className="text-end">
                        <Link to={`/job-seeker/jobs/${j.id}`} className="btn btn-sm btn-jb-primary">
                          {j.appliedByCurrentUser ? 'Applied' : 'View'}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="jb-box">
            <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center" style={{ backgroundColor: '#F5F5F5' }}>
              <h3 className="h6 fw-bold mb-0">My Recent Applications</h3>
              <Link to="/job-seeker/applications" className="small text-decoration-none text-dark fw-semibold">View all</Link>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Ref #</th>
                    <th>Job Title</th>
                    <th>Status</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentApplications.length === 0 ? (
                    <tr><td colSpan={4} className="text-center text-muted small py-3">No applications yet.</td></tr>
                  ) : (
                    data.recentApplications.map((a) => (
                      <tr key={a.id}>
                        <td className="small fw-semibold">{a.referenceNumber}</td>
                        <td className="small">{a.jobTitle}</td>
                        <td><span className="jb-tag jb-tag-amber">{a.status}</span></td>
                        <td className="small text-muted">{a.adminRemarks || '—'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
