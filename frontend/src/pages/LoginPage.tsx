import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Email and password are required.');
      return;
    }
    setSubmitting(true);
    try {
      const user = await login(email.trim(), password);
      navigate(user.role === 'ADMIN' ? '/admin' : '/job-seeker', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Invalid email or password.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="jb-box p-4 mx-auto" style={{ maxWidth: 430 }}>
        <h1 className="h4 fw-bold mb-1">Login to JobBridge</h1>
        <p className="small text-muted mb-3">Sign in as Administrator or Job Seeker.</p>

        {error && <div className="alert alert-danger py-2 px-3 small">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="jb-email" className="form-label small fw-semibold mb-1">Email *</label>
            <input
              id="jb-email"
              type="email"
              className="form-control form-control-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="jb-password" className="form-label small fw-semibold mb-1">Password *</label>
            <input
              id="jb-password"
              type="password"
              className="form-control form-control-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          <div className="d-flex justify-content-between align-items-center mb-3 small">
            <Link to="/forgot-password" className="text-decoration-none text-dark">Forgot password?</Link>
            <Link to="/register" className="text-decoration-none text-dark">New Job Seeker? Register</Link>
          </div>
          <button type="submit" disabled={submitting} className="btn btn-sm btn-jb-primary w-100 py-2">
            {submitting ? 'Signing In...' : 'Login'}
          </button>
        </form>

        <div className="mt-4 pt-3 border-top small" style={{ borderColor: '#DDDDDD' }}>
          <div className="fw-semibold mb-2">Demo Accounts</div>
          <div className="d-flex justify-content-between align-items-center p-2 mb-2 border" style={{ backgroundColor: '#F5F5F5' }}>
            <span><strong>Admin:</strong> admin@gmail.com / Admin@123</span>
            <button
              type="button"
              className="btn btn-sm btn-jb-dark py-0 px-2"
              onClick={() => { setEmail('admin@gmail.com'); setPassword('Admin@123'); setError(''); }}
            >
              Fill
            </button>
          </div>
          <div className="d-flex justify-content-between align-items-center p-2 border" style={{ backgroundColor: '#F5F5F5' }}>
            <span><strong>Job Seeker:</strong> jobseeker@gmail.com / Jobseeker@123</span>
            <button
              type="button"
              className="btn btn-sm btn-jb-dark py-0 px-2"
              onClick={() => { setEmail('jobseeker@gmail.com'); setPassword('Jobseeker@123'); setError(''); }}
            >
              Fill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
