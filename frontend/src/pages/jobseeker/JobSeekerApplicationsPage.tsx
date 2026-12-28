import { useEffect, useState } from 'react';
import api, { downloadAuthorizedPdf, getErrorMessage } from '../../api/client';
import type { ApiEnvelope, ApplicationItem } from '../../types';

export default function JobSeekerApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get<ApiEnvelope<ApplicationItem[]>>('/api/applications/my')
      .then((res) => setApplications(res.data.data || []))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 className="h4 fw-bold mb-1">My Applications</h2>
      <p className="small text-muted mb-3">Track status updates, Admin remarks, and exact PDF resume submitted per application.</p>

      {error && <div className="alert alert-danger py-2 px-3 small">{error}</div>}

      <div className="jb-box table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>Reference #</th>
              <th>Job Title &amp; Company</th>
              <th>Applied Date</th>
              <th>Resume Snapshot</th>
              <th>Status</th>
              <th>Admin Remarks</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="text-center text-muted small py-4">Loading applications...</td></tr>
            ) : applications.length === 0 ? (
              <tr><td colSpan={7} className="text-center text-muted small py-4">You have not applied to any jobs yet.</td></tr>
            ) : (
              applications.map((app) => (
                <tr key={app.id}>
                  <td className="small fw-semibold">{app.referenceNumber}</td>
                  <td>
                    <div className="fw-medium">{app.jobTitle}</div>
                    <div className="small text-muted">{app.companyName} · {app.jobLocation}</div>
                  </td>
                  <td className="small">{new Date(app.appliedAt).toLocaleDateString()}</td>
                  <td className="small">
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-decoration-none"
                      onClick={() => downloadAuthorizedPdf(`/api/applications/${app.id}/resume`, app.resumeFileName)}
                    >
                      {app.resumeFileName}
                    </button>
                  </td>
                  <td>
                    <span className={`jb-tag ${
                      app.status === 'SELECTED' || app.status === 'SHORTLISTED' ? 'jb-tag-success'
                        : app.status === 'REJECTED' ? 'jb-tag-danger' : 'jb-tag-amber'
                    }`}>{app.status}</span>
                  </td>
                  <td className="small">{app.adminRemarks || '—'}</td>
                  <td className="small text-muted">{new Date(app.updatedAt).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
