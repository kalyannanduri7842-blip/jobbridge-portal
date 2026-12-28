import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../../api/client';
import type { ApiEnvelope, EmploymentType, Job, JobStatus } from '../../types';

export default function AdminJobFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [category, setCategory] = useState('Software Development');
  const [location, setLocation] = useState('');
  const [requiredQualification, setRequiredQualification] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const [experienceRequired, setExperienceRequired] = useState('0-2 years');
  const [salaryRange, setSalaryRange] = useState('');
  const [employmentType, setEmploymentType] = useState<EmploymentType>('FULL_TIME');
  const [vacancies, setVacancies] = useState(1);
  const [applicationDeadline, setApplicationDeadline] = useState(
    new Date(Date.now() + 21 * 86400000).toISOString().slice(0, 10)
  );
  const [applicationMethod, setApplicationMethod] = useState('Portal Resume Apply');
  const [status, setStatus] = useState<JobStatus>('PUBLISHED');
  const [description, setDescription] = useState('');
  const [responsibilities, setResponsibilities] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    api
      .get<ApiEnvelope<Job>>(`/api/jobs/${id}`)
      .then((res) => {
        const j = res.data.data;
        setTitle(j.title);
        setCompanyName(j.companyName);
        setCategory(j.category);
        setLocation(j.location);
        setRequiredQualification(j.requiredQualification);
        setRequiredSkills(j.requiredSkills);
        setExperienceRequired(j.experienceRequired);
        setSalaryRange(j.salaryRange);
        setEmploymentType(j.employmentType);
        setVacancies(j.vacancies);
        setApplicationDeadline(j.applicationDeadline);
        setApplicationMethod(j.applicationMethod);
        setStatus(j.status);
        setDescription(j.description);
        setResponsibilities(j.responsibilities || '');
      })
      .catch((err) => setError(getErrorMessage(err)));
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    const payload = {
      title,
      companyName,
      category,
      location,
      requiredQualification,
      requiredSkills,
      experienceRequired,
      salaryRange,
      employmentType,
      vacancies: Number(vacancies),
      applicationDeadline,
      applicationMethod,
      status,
      description,
      responsibilities,
    };
    try {
      if (isEdit) {
        await api.put(`/api/jobs/${id}`, payload);
      } else {
        await api.post('/api/jobs', payload);
      }
      navigate('/admin/jobs');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to save job posting.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 fw-bold mb-0">{isEdit ? 'Edit Job Posting' : 'Post New Job'}</h2>
        <Link to="/admin/jobs" className="btn btn-sm btn-outline-secondary">Back to Jobs</Link>
      </div>

      {error && <div className="alert alert-danger py-2 px-3 small">{error}</div>}

      <form onSubmit={handleSubmit} className="jb-box p-4">
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">Job Title *</label>
            <input className="form-control form-control-sm" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">Company Name *</label>
            <input className="form-control form-control-sm" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1">Category *</label>
            <input className="form-control form-control-sm" value={category} onChange={(e) => setCategory(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1">Job Location *</label>
            <input className="form-control form-control-sm" value={location} onChange={(e) => setLocation(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1">Employment Type *</label>
            <select className="form-select form-select-sm" value={employmentType} onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}>
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="INTERNSHIP">Internship</option>
              <option value="CONTRACT">Contract</option>
              <option value="REMOTE">Remote</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1">Required Qualification *</label>
            <input className="form-control form-control-sm" value={requiredQualification} onChange={(e) => setRequiredQualification(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1">Experience Required *</label>
            <input className="form-control form-control-sm" value={experienceRequired} onChange={(e) => setExperienceRequired(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1">Salary Range *</label>
            <input className="form-control form-control-sm" value={salaryRange} onChange={(e) => setSalaryRange(e.target.value)} placeholder="e.g. 6 - 9 LPA" required />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">Required Skills *</label>
            <input className="form-control form-control-sm" value={requiredSkills} onChange={(e) => setRequiredSkills(e.target.value)} required />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Vacancies *</label>
            <input type="number" min={1} className="form-control form-control-sm" value={vacancies} onChange={(e) => setVacancies(Number(e.target.value))} required />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Deadline *</label>
            <input type="date" className="form-control form-control-sm" value={applicationDeadline} onChange={(e) => setApplicationDeadline(e.target.value)} required />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Publish Status</label>
            <select className="form-select form-select-sm" value={status} onChange={(e) => setStatus(e.target.value as JobStatus)}>
              <option value="PUBLISHED">PUBLISHED</option>
              <option value="DRAFT">DRAFT</option>
              <option value="CLOSED">CLOSED</option>
            </select>
          </div>
          <div className="col-md-12">
            <label className="form-label small fw-semibold mb-1">Application Method *</label>
            <input className="form-control form-control-sm" value={applicationMethod} onChange={(e) => setApplicationMethod(e.target.value)} required />
          </div>
          <div className="col-12">
            <label className="form-label small fw-semibold mb-1">Job Description *</label>
            <textarea className="form-control form-control-sm" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} required />
          </div>
          <div className="col-12">
            <label className="form-label small fw-semibold mb-1">Responsibilities</label>
            <textarea className="form-control form-control-sm" rows={3} value={responsibilities} onChange={(e) => setResponsibilities(e.target.value)} />
          </div>
          <div className="col-12">
            <button type="submit" disabled={saving} className="btn btn-sm btn-jb-primary px-4 py-2">
              {saving ? 'Saving...' : isEdit ? 'Update Job Posting' : 'Save Job Posting'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
