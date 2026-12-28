import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { ApiEnvelope, Job, ProfileData } from '../types';

export default function JobDetailPage({ insidePortal = false }: { insidePortal?: boolean }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidateMobile, setCandidateMobile] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [submitError, setSubmitError] = useState('');

  const loadJob = async () => {
    setLoading(true);
    try {
      const res = await api.get<ApiEnvelope<Job>>(`/api/jobs/${id}`);
      setJob(res.data.data);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load job details.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJob();
    if (user?.role === 'JOB_SEEKER') {
      api
        .get<ApiEnvelope<ProfileData>>('/api/profile')
        .then((res) => {
          const p = res.data.data;
          setProfile(p);
          setCandidateName(p.fullName);
          setCandidateEmail(p.email);
          setCandidateMobile(p.mobileNumber);
        })
        .catch(() => {});
    }
  }, [id, user?.role]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!job) return;

    setSubmitError('');
    setSubmitSuccess('');
    if (resumeFile) {
      if (!resumeFile.name.toLowerCase().endsWith('.pdf')) {
        setSubmitError('Only PDF resume files (.pdf) are allowed.');
        return;
      }
      if (resumeFile.size > 5 * 1024 * 1024) {
        setSubmitError('Resume size must not exceed 5 MB.');
        return;
      }
    } else if (!profile?.activeResume) {
      setSubmitError('Please attach a PDF resume file.');
      return;
    }

    const formData = new FormData();
    formData.append('jobId', String(job.id));
    formData.append('candidateName', candidateName.trim());
    formData.append('candidateEmail', candidateEmail.trim());
    formData.append('candidateMobile', candidateMobile.trim());
    if (coverNote.trim()) formData.append('coverNote', coverNote.trim());
    if (resumeFile) formData.append('resume', resumeFile);

    setSubmitting(true);
    try {
      const res = await api.post<ApiEnvelope<{ referenceNumber: string }>>('/api/applications', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSubmitSuccess(`Application submitted successfully. Reference Number: ${res.data.data.referenceNumber}`);
      await loadJob();
    } catch (err) {
      setSubmitError(getErrorMessage(err, 'Application submission failed.'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="container py-4 small text-muted">Loading job details...</div>;
  if (error || !job) return <div className="container py-4"><div className="alert alert-danger small">{error || 'Job not found'}</div></div>;

  return (
    <div className={insidePortal ? '' : 'container py-4'}>
      <div className="mb-3">
        <Link to={insidePortal ? '/job-seeker/jobs' : '/jobs'} className="small text-decoration-none text-dark">
          &larr; Back to Browse Jobs
        </Link>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="jb-box p-4">
            <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
              <div>
                <h1 className="h4 fw-bold mb-1">{job.title}</h1>
                <div className="fw-semibold text-muted">{job.companyName} · {job.location}</div>
              </div>
              <span className={`jb-tag ${job.openForApplication ? 'jb-tag-success' : 'jb-tag-danger'}`}>
                {job.openForApplication ? 'OPEN' : job.status}
              </span>
            </div>

            <hr />
            <div className="row g-2 small mb-3">
              <div className="col-sm-6"><strong>Employment Type:</strong> {job.employmentType}</div>
              <div className="col-sm-6"><strong>Category:</strong> {job.category}</div>
              <div className="col-sm-6"><strong>Experience:</strong> {job.experienceRequired}</div>
              <div className="col-sm-6"><strong>Salary Range:</strong> {job.salaryRange}</div>
              <div className="col-sm-6"><strong>Qualification:</strong> {job.requiredQualification}</div>
              <div className="col-sm-6"><strong>Vacancies:</strong> {job.vacancies}</div>
              <div className="col-sm-6"><strong>Application Deadline:</strong> {job.applicationDeadline}</div>
              <div className="col-sm-6"><strong>Method:</strong> {job.applicationMethod}</div>
            </div>

            <div className="mb-3">
              <h2 className="h6 fw-bold">Required Skills</h2>
              <p className="small mb-0">{job.requiredSkills}</p>
            </div>

            <div className="mb-3">
              <h2 className="h6 fw-bold">Job Description</h2>
              <p className="small mb-0">{job.description}</p>
            </div>

            {job.responsibilities && (
              <div>
                <h2 className="h6 fw-bold">Key Responsibilities</h2>
                <p className="small mb-0">{job.responsibilities}</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="jb-box p-4" style={{ backgroundColor: '#F5F5F5' }}>
            <h2 className="h6 fw-bold mb-2">Apply Now</h2>
            {!isAuthenticated ? (
              <div className="small">
                <p className="text-muted">Please sign in as a Job Seeker to upload your resume and submit an application.</p>
                <Link to="/login" className="btn btn-sm btn-jb-primary me-2">Login to Apply</Link>
                <Link to="/register" className="btn btn-sm btn-jb-dark">Register</Link>
              </div>
            ) : user?.role !== 'JOB_SEEKER' ? (
              <div className="alert alert-secondary small mb-0">Signed in as Administrator. Switch to a Job Seeker account to apply.</div>
            ) : job.appliedByCurrentUser && !submitSuccess ? (
              <div className="alert alert-success small mb-0">
                You have already applied for this opening. Track updates in{' '}
                <Link to="/job-seeker/applications" className="fw-semibold text-dark">My Applications</Link>.
              </div>
            ) : !job.openForApplication ? (
              <div className="alert alert-danger small mb-0">Applications are closed for this posting.</div>
            ) : (
              <form onSubmit={handleApply}>
                {submitError && <div className="alert alert-danger py-2 px-3 small">{submitError}</div>}
                {submitSuccess && (
                  <div className="alert alert-success py-2 px-3 small">
                    {submitSuccess}{' '}
                    <Link to="/job-seeker/applications" className="fw-semibold text-dark">View My Applications</Link>
                  </div>
                )}

                <div className="mb-2">
                  <label className="form-label small fw-semibold mb-1">Candidate Name *</label>
                  <input className="form-control form-control-sm" value={candidateName} onChange={(e) => setCandidateName(e.target.value)} required />
                </div>
                <div className="mb-2">
                  <label className="form-label small fw-semibold mb-1">Email *</label>
                  <input type="email" className="form-control form-control-sm" value={candidateEmail} onChange={(e) => setCandidateEmail(e.target.value)} required />
                </div>
                <div className="mb-2">
                  <label className="form-label small fw-semibold mb-1">Mobile Number *</label>
                  <input className="form-control form-control-sm" value={candidateMobile} onChange={(e) => setCandidateMobile(e.target.value)} required />
                </div>
                <div className="mb-2">
                  <label className="form-label small fw-semibold mb-1">Upload Resume (PDF, max 5 MB)</label>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    className="form-control form-control-sm"
                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                  />
                  {profile?.activeResume && (
                    <div className="text-muted mt-1" style={{ fontSize: '11.5px' }}>
                      Leave empty to reuse saved resume: <strong>{profile.activeResume.originalFileName}</strong>
                    </div>
                  )}
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold mb-1">Cover Note (Optional)</label>
                  <textarea className="form-control form-control-sm" rows={3} value={coverNote} onChange={(e) => setCoverNote(e.target.value)} />
                </div>
                <button type="submit" disabled={submitting} className="btn btn-sm btn-jb-primary w-100 py-2">
                  {submitting ? 'Submitting Application...' : 'Apply Now'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
