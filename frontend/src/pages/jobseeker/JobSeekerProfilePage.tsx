import { useEffect, useState } from 'react';
import api, { downloadAuthorizedPdf, getErrorMessage } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import type { ApiEnvelope, ProfileData } from '../../types';

export default function JobSeekerProfilePage() {
  const { updateName } = useAuth();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState('');
  const [skills, setSkills] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'danger'; text: string } | null>(null);

  const load = async () => {
    const res = await api.get<ApiEnvelope<ProfileData>>('/api/profile');
    const p = res.data.data;
    setProfile(p);
    setFullName(p.fullName);
    setMobileNumber(p.mobileNumber);
    setCity(p.city);
    setQualification(p.qualification);
    setSkills(p.skills);
    setExperienceLevel(p.experienceLevel);
  };

  useEffect(() => {
    load().catch((err) => setAlert({ type: 'danger', text: getErrorMessage(err) }));
  }, []);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    try {
      const res = await api.put<ApiEnvelope<ProfileData>>('/api/profile', {
        fullName,
        mobileNumber,
        city,
        qualification,
        skills,
        experienceLevel,
      });
      setProfile(res.data.data);
      updateName(res.data.data.fullName);
      setAlert({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err) {
      setAlert({ type: 'danger', text: getErrorMessage(err) });
    }
  };

  const uploadResume = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    if (!file) {
      setAlert({ type: 'danger', text: 'Please select a PDF file first.' });
      return;
    }
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await api.post<ApiEnvelope<ProfileData>>('/api/profile/resume', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProfile(res.data.data);
      setFile(null);
      setAlert({ type: 'success', text: 'Default PDF resume updated. Prior submitted applications keep their original resume snapshot.' });
    } catch (err) {
      setAlert({ type: 'danger', text: getErrorMessage(err) });
    }
  };

  if (!profile) return <div className="small text-muted">Loading profile...</div>;

  return (
    <div>
      <h2 className="h4 fw-bold mb-1">My Profile &amp; Resume</h2>
      <p className="small text-muted mb-3">Update your qualifications, skills, and default PDF resume.</p>

      {alert && <div className={`alert alert-${alert.type} py-2 px-3 small`}>{alert.text}</div>}

      <div className="row g-4">
        <div className="col-lg-7">
          <form onSubmit={saveProfile} className="jb-box p-4">
            <h3 className="h6 fw-bold mb-3">Personal &amp; Career Information</h3>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1">Full Name *</label>
                <input className="form-control form-control-sm" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1">Email (Read Only)</label>
                <input className="form-control form-control-sm bg-light" value={profile.email} readOnly />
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
                <input className="form-control form-control-sm" value={qualification} onChange={(e) => setQualification(e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1">Experience Level *</label>
                <input className="form-control form-control-sm" value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)} required />
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold mb-1">Skills *</label>
                <input className="form-control form-control-sm" value={skills} onChange={(e) => setSkills(e.target.value)} required />
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-sm btn-jb-primary px-4">Save Profile</button>
              </div>
            </div>
          </form>
        </div>

        <div className="col-lg-5">
          <div className="jb-box p-4" style={{ backgroundColor: '#F5F5F5' }}>
            <h3 className="h6 fw-bold mb-2">Resume Management (PDF Only, Max 5 MB)</h3>
            {profile.activeResume ? (
              <div className="jb-box p-3 mb-3 small">
                <div className="fw-semibold">{profile.activeResume.originalFileName}</div>
                <div className="text-muted mb-2">
                  Size: {(profile.activeResume.fileSize / 1024).toFixed(1)} KB · Uploaded {new Date(profile.activeResume.uploadedAt).toLocaleDateString()}
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-jb-dark"
                  onClick={() => downloadAuthorizedPdf(`/api/profile/resume/${profile.activeResume!.id}`, profile.activeResume!.originalFileName)}
                >
                  Download Active Resume
                </button>
              </div>
            ) : (
              <div className="alert alert-warning py-2 px-3 small">No resume uploaded yet.</div>
            )}

            <form onSubmit={uploadResume}>
              <label className="form-label small fw-semibold mb-1">Upload / Replace Resume (.pdf)</label>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="form-control form-control-sm mb-2"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <button type="submit" className="btn btn-sm btn-jb-primary w-100">Upload PDF Resume</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
