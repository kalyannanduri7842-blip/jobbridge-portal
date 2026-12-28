import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../api/client';
import type { ApiEnvelope } from '../types';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post<ApiEnvelope<{ message: string; resetToken: string | null }>>(
        '/api/auth/forgot-password',
        { email: email.trim() }
      );
      setMsg(res.data.data.message);
      if (res.data.data.resetToken) setToken(res.data.data.resetToken);
      setStep('reset');
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/api/auth/reset-password', { token: token.trim(), newPassword });
      setStep('done');
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container py-5">
      <div className="jb-box p-4 mx-auto" style={{ maxWidth: 440 }}>
        <h1 className="h4 fw-bold mb-2">Forgot Password</h1>
        {error && <div className="alert alert-danger py-2 px-3 small">{error}</div>}
        {msg && <div className="alert alert-success py-2 px-3 small">{msg}</div>}

        {step === 'request' && (
          <form onSubmit={handleRequest}>
            <div className="mb-3">
              <label className="form-label small fw-semibold mb-1">Registered Email *</label>
              <input type="email" className="form-control form-control-sm" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-sm btn-jb-primary w-100 py-2">Generate Reset Token</button>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleReset}>
            <div className="mb-2">
              <label className="form-label small fw-semibold mb-1">Reset Token *</label>
              <input className="form-control form-control-sm" value={token} onChange={(e) => setToken(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label small fw-semibold mb-1">New Password (min 6 chars) *</label>
              <input type="password" className="form-control form-control-sm" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-sm btn-jb-primary w-100 py-2">Update Password</button>
          </form>
        )}

        {step === 'done' && (
          <div className="small">
            <div className="alert alert-success py-2 px-3">Password updated successfully.</div>
            <Link to="/login" className="btn btn-sm btn-jb-primary w-100 py-2">Go to Login</Link>
          </div>
        )}

        <div className="mt-3 text-center small">
          <Link to="/login" className="text-decoration-none text-dark">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}
