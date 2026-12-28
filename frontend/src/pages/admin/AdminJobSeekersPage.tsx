import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../../api/client';
import type { ApiEnvelope, ProfileData } from '../../types';

export default function AdminJobSeekersPage() {
  const [seekers, setSeekers] = useState<ProfileData[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState('');
  const [skills, setSkills] = useState('');
  const [password, setPassword] = useState('Jobseeker@123');
  const [feedback, setFeedback] = useState('');

  const load = async () => {
    try {
      const res = await api.get<ApiEnvelope<ProfileData[]>>('/api/admin/job-seekers');
      setSeekers(res.data.data || []);
    } catch (err) {
      setFeedback(getErrorMessage(err));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createSeeker = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');
    try {
      await api.post('/api/admin/job-seekers', {
        fullName,
        email,
        mobileNumber,
        password,
        confirmPassword: password,
        city,
        qualification,
        skills,
      });
      setShowAdd(false);
      setFullName('');
      setEmail('');
      setMobileNumber('');
      setCity('');
      setQualification('');
      setSkills('');
      setFeedback('Job Seeker account created successfully.');
      await load();
    } catch (err) {
      setFeedback(getErrorMessage(err));
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h4 fw-bold mb-0">Registered Job Seekers</h2>
          <div className="small text-muted">View candidate directory or provision a new Job Seeker account.</div>
        </div>
        <button type="button" className="btn btn-sm btn-jb-primary" onClick={() => setShowAdd((v) => !v)}>
          {showAdd ? 'Close Form' : 'Create Job Seeker'}
        </button>
      </div>

      {feedback && <div className="alert alert-info py-2 px-3 small">{feedback}</div>}

      {showAdd && (
        <form onSubmit={createSeeker} className="jb-box p-3 mb-3" style={{ backgroundColor: '#F5F5F5' }}>
          <div className="row g-2">
            <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Full Name *" value={fullName} onChange={(e) => setFullName(e.target.value)} required /></div>
            <div className="col-md-4"><input type="email" className="form-control form-control-sm" placeholder="Email *" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Mobile *" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control form-control-sm" placeholder="City *" value={city} onChange={(e) => setCity(e.target.value)} required /></div>
            <div className="col-md-3"><input className="form-control form-control-sm" placeholder="Qualification *" value={qualification} onChange={(e) => setQualification(e.target.value)} required /></div>
            <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Skills *" value={skills} onChange={(e) => setSkills(e.target.value)} required /></div>
            <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Initial Password *" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
            <div className="col-12"><button type="submit" className="btn btn-sm btn-jb-primary">Save Job Seeker Account</button></div>
          </div>
        </form>
      )}

      <div className="jb-box table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>City</th>
              <th>Qualification</th>
              <th>Skills</th>
              <th>Active Resume</th>
            </tr>
          </thead>
          <tbody>
            {seekers.map((s) => (
              <tr key={s.userId}>
                <td className="fw-medium">{s.fullName}</td>
                <td className="small">{s.email}</td>
                <td className="small">{s.mobileNumber}</td>
                <td className="small">{s.city}</td>
                <td className="small">{s.qualification}</td>
                <td className="small">{s.skills}</td>
                <td className="small">{s.activeResume ? s.activeResume.originalFileName : 'None uploaded'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
