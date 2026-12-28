import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../../api/client';
import type { AdminDashboardData, ApiEnvelope } from '../../types';

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<ApiEnvelope<AdminDashboardData>>('/api/dashboard/admin')
      .then((res) => setData(res.data.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="small text-muted">Loading admin dashboard...</div>;
  if (error || !data) return <div className="alert alert-danger small">{error || 'Unable to load dashboard.'}</div>;

  const stats = [
    { label: 'Total Jobs', value: data.totalJobs },
    { label: 'Published Jobs', value: data.publishedJobs },
    { label: 'Draft Jobs', value: data.draftJobs },
    { label: 'Total Applications', value: data.totalApplications },
    { label: 'Pending Applications', value: data.pendingApplications },
    { label: 'Shortlisted Candidates', value: data.shortlistedCandidates },
  ];

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h2 className="h4 fw-bold mb-0">Admin Dashboard</h2>
          <div className="small text-muted">Live recruitment overview fetched directly from MySQL.</div>
        </div>
        <div className="d-flex gap-2">
          <Link to="/admin/jobs/new" className="btn btn-sm btn-jb-primary">Post New Job</Link>
          <Link to="/admin/applications" className="btn btn-sm btn-jb-dark">Review Applications</Link>
        </div>
      </div>

      <div className="row g-3 mb-4">
        {stats.map((s) => (
          <div key={s.label} className="col-6 col-md-4 col-xl-2">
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
              <h3 className="h6 fw-bold mb-0">Recent Job Postings</h3>
              <Link to="/admin/jobs" className="small text-decoration-none text-dark fw-semibold">Manage Jobs</Link>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Company</th>
                    <th>Status</th>
                    <th>Apps</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentJobs.map((j) => (
                    <tr key={j.id}>
                      <td className="fw-medium">{j.title}</td>
                      <td className="small">{j.companyName}</td>
                      <td>
                        <span className={`jb-tag ${
                          j.status === 'PUBLISHED' ? 'jb-tag-success' : j.status === 'CLOSED' ? 'jb-tag-danger' : ''
                        }`}>{j.status}</span>
                      </td>
                      <td>{j.applicationCount}</td>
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
              <h3 className="h6 fw-bold mb-0">Recent Applications</h3>
              <Link to="/admin/applications" className="small text-decoration-none text-dark fw-semibold">View All</Link>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Ref #</th>
                    <th>Candidate</th>
                    <th>Job</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentApplications.map((a) => (
                    <tr key={a.id}>
                      <td className="small fw-semibold">{a.referenceNumber}</td>
                      <td>{a.candidateName}</td>
                      <td className="small">{a.jobTitle}</td>
                      <td><span className="jb-tag jb-tag-amber">{a.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
