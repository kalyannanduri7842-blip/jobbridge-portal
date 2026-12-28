import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { registerSeeker } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState('');
  const [skills, setSkills] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !email.trim() || !mobileNumber.trim() || !city.trim() || !qualification.trim() || !skills.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await registerSeeker({
        fullName: fullName.trim(),
        email: email.trim(),
        mobileNumber: mobileNumber.trim(),
        password,
        confirmPassword,
        city: city.trim(),
        qualification: qualification.trim(),
        skills: skills.trim(),
      });
      navigate('/job-seeker', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Registration failed.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="jb-box p-4 mx-auto" style={{ maxWidth: 640 }}>
        <h1 className="h4 fw-bold mb-1">Job Seeker Registration</h1>
        <p className="small text-muted mb-3">
          Create your candidate account to search jobs, upload resumes, and track applications.
        </p>

        {error && <div className="alert alert-danger py-2 px-3 small">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small fw-semibold mb-1">Full Name *</label>
              <input className="form-control form-control-sm" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold mb-1">Email *</label>
              <input type="email" className="form-control form-control-sm" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold mb-1">Mobile Number *</label>
              <input className="form-control form-control-sm" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold mb-1">City *</label>
              <input className="form-control form-control-sm" value={city} onChange={(e) => setCity(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold mb-1">Qualification *</label>
              <input className="form-control form-control-sm" placeholder="e.g. B.Tech CSE, MCA" value={qualification} onChange={(e) => setQualification(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold mb-1">Skills *</label>
              <input className="form-control form-control-sm" placeholder="e.g. Java, Spring Boot, React, MySQL" value={skills} onChange={(e) => setSkills(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold mb-1">Password *</label>
              <input type="password" className="form-control form-control-sm" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold mb-1">Confirm Password *</label>
              <input type="password" className="form-control form-control-sm" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>
            <div className="col-12 d-flex justify-content-between align-items-center pt-1">
              <Link to="/login" className="small text-decoration-none text-dark">Already registered? Login</Link>
              <button type="submit" disabled={submitting} className="btn btn-sm btn-jb-primary px-4 py-2">
                {submitting ? 'Creating Account...' : 'Create Job Seeker Account'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
