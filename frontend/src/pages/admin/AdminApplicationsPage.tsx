import { useEffect, useState } from 'react';
import api, { downloadAuthorizedPdf, getErrorMessage } from '../../api/client';
import type { ApiEnvelope, ApplicationItem, ApplicationStatus, Job } from '../../types';

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobId, setJobId] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState<ApplicationItem | null>(null);
  const [nextStatus, setNextStatus] = useState<ApplicationStatus>('UNDER_REVIEW');
  const [remarks, setRemarks] = useState('');
  const [feedback, setFeedback] = useState('');

  const load = async () => {
    try {
      const params: Record<string, string> = {};
      if (jobId) params.jobId = jobId;
      if (statusFilter) params.status = statusFilter;
      if (q.trim()) params.q = q.trim();
      const res = await api.get<ApiEnvelope<ApplicationItem[]>>('/api/applications', { params });
      setApplications(res.data.data || []);
    } catch (err) {
      setFeedback(getErrorMessage(err));
    }
  };

  useEffect(() => {
    api.get<ApiEnvelope<Job[]>>('/api/jobs').then((r) => setJobs(r.data.data || [])).catch(() => {});
  }, []);

  useEffect(() => {
    load();
  }, [jobId, statusFilter]);

  const openReview = (app: ApplicationItem) => {
    setSelected(app);
    setNextStatus(app.status === 'APPLIED' ? 'UNDER_REVIEW' : app.status);
    setRemarks(app.adminRemarks || '');
  };

  const handleStatusSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    try {
      const res = await api.patch<ApiEnvelope<ApplicationItem>>(`/api/applications/${selected.id}/status`, {
        status: nextStatus,
        remarks,
      });
      setSelected(res.data.data);
      setFeedback(`Updated application ${selected.referenceNumber} to ${nextStatus}.`);
      await load();
    } catch (err) {
      setFeedback(getErrorMessage(err));
    }
  };

  return (
    <div>
      <div className="mb-3">
        <h2 className="h4 fw-bold mb-0">Candidate Applications</h2>
        <div className="small text-muted">Review candidate profiles, download submitted PDF resumes, and update recruitment stages.</div>
      </div>

      <div className="jb-box p-3 mb-3" style={{ backgroundColor: '#F5F5F5' }}>
        <div className="row g-2 align-items-end">
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1">Filter by Job</label>
            <select className="form-select form-select-sm" value={jobId} onChange={(e) => setJobId(e.target.value)}>
              <option value="">All Jobs</option>
              {jobs.map((j) => <option key={j.id} value={j.id}>{j.title} ({j.companyName})</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-semibold mb-1">Application Status</label>
            <select className="form-select form-select-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              <option value="APPLIED">APPLIED</option>
              <option value="UNDER_REVIEW">UNDER_REVIEW</option>
              <option value="SHORTLISTED">SHORTLISTED</option>
              <option value="INTERVIEW">INTERVIEW</option>
              <option value="SELECTED">SELECTED</option>
              <option value="REJECTED">REJECTED</option>
            </select>
          </div>
          <div className="col-md-5">
            <label className="form-label small fw-semibold mb-1">Search Candidate or Reference</label>
            <div className="input-group input-group-sm">
              <input className="form-control" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, email, or JB-..." />
              <button type="button" className="btn btn-jb-dark" onClick={load}>Search</button>
            </div>
          </div>
        </div>
      </div>

      {feedback && <div className="alert alert-info py-2 px-3 small">{feedback}</div>}

      <div className="jb-box table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Candidate</th>
              <th>Job Posting</th>
              <th>Resume</th>
              <th>Status</th>
              <th>Applied Date</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr><td colSpan={7} className="text-center text-muted small py-4">No applications found.</td></tr>
            ) : (
              applications.map((app) => (
                <tr key={app.id}>
                  <td className="small fw-semibold">{app.referenceNumber}</td>
                  <td>
                    <div className="fw-medium">{app.candidateName}</div>
                    <div className="small text-muted">{app.candidateEmail} · {app.candidateMobile}</div>
                  </td>
                  <td className="small">
                    <div className="fw-medium">{app.jobTitle}</div>
                    <div className="text-muted">{app.companyName}</div>
                  </td>
                  <td className="small">
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-decoration-none"
                      onClick={() => downloadAuthorizedPdf(`/api/applications/${app.id}/resume`, app.resumeFileName)}
                    >
                      Download ({app.resumeFileName})
                    </button>
                  </td>
                  <td>
                    <span className={`jb-tag ${
                      app.status === 'SELECTED' || app.status === 'SHORTLISTED' ? 'jb-tag-success'
                        : app.status === 'REJECTED' ? 'jb-tag-danger' : 'jb-tag-amber'
                    }`}>{app.status}</span>
                  </td>
                  <td className="small text-muted">{new Date(app.appliedAt).toLocaleDateString()}</td>
                  <td className="text-end">
                    <button type="button" className="btn btn-sm btn-jb-primary" onClick={() => openReview(app)}>
                      Review / Update
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.45)' }} role="dialog">
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title h6 fw-bold">Application Review — {selected.referenceNumber}</h5>
                <button type="button" className="btn-close" onClick={() => setSelected(null)} />
              </div>
              <div className="modal-body small">
                <div className="row g-2 mb-3 pb-3 border-bottom">
                  <div className="col-sm-6"><strong>Candidate:</strong> {selected.candidateName}</div>
                  <div className="col-sm-6"><strong>Email:</strong> {selected.candidateEmail}</div>
                  <div className="col-sm-6"><strong>Mobile:</strong> {selected.candidateMobile}</div>
                  <div className="col-sm-6"><strong>City:</strong> {selected.candidateCity}</div>
                  <div className="col-sm-6"><strong>Qualification:</strong> {selected.candidateQualification}</div>
                  <div className="col-sm-6"><strong>Experience:</strong> {selected.candidateExperienceLevel}</div>
                  <div className="col-12"><strong>Skills:</strong> {selected.candidateSkills}</div>
                  {selected.coverNote && <div className="col-12"><strong>Cover Note:</strong> {selected.coverNote}</div>}
                  <div className="col-12">
                    <strong>Submitted Resume:</strong>{' '}
                    <button
                      type="button"
                      className="btn btn-sm btn-jb-dark py-0 px-2 ms-1"
                      onClick={() => downloadAuthorizedPdf(`/api/applications/${selected.id}/resume`, selected.resumeFileName)}
                    >
                      Download PDF ({selected.resumeFileName})
                    </button>
                  </div>
                </div>

                <form onSubmit={handleStatusSave} className="p-3 border mb-3" style={{ backgroundColor: '#F5F5F5' }}>
                  <div className="row g-2 align-items-end">
                    <div className="col-md-4">
                      <label className="form-label fw-semibold mb-1">Update Status</label>
                      <select className="form-select form-select-sm" value={nextStatus} onChange={(e) => setNextStatus(e.target.value as ApplicationStatus)}>
                        <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                        <option value="SHORTLISTED">SHORTLISTED</option>
                        <option value="INTERVIEW">INTERVIEW</option>
                        <option value="SELECTED">SELECTED</option>
                        <option value="REJECTED">REJECTED</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold mb-1">Admin Remarks</label>
                      <input className="form-control form-control-sm" value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Interview details or feedback..." />
                    </div>
                    <div className="col-md-2">
                      <button type="submit" className="btn btn-sm btn-jb-primary w-100">Save</button>
                    </div>
                  </div>
                </form>

                <h6 className="fw-bold mb-2">Status Change Audit History</h6>
                <ul className="list-group list-group-flush">
                  {selected.history.map((h) => (
                    <li key={h.id} className="list-group-item px-0 py-1">
                      <strong>{h.status}</strong> — {h.remarks} <span className="text-muted">({h.changedByName}, {new Date(h.changedAt).toLocaleString()})</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setSelected(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
