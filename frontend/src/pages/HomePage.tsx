import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client';
import type { ApiEnvelope, PublicHomeData } from '../types';

export default function HomePage() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [data, setData] = useState<PublicHomeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<ApiEnvelope<PublicHomeData>>('/api/dashboard/public')
      .then((res) => setData(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set('q', keyword.trim());
    if (location.trim()) params.set('location', location.trim());
    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div>
      <section className="jb-secondary-band py-5">
        <div className="container">
          <h1 className="h3 fw-bold mb-2">Find Your Next Career Opportunity on JobBridge</h1>
          <p className="text-muted mb-4" style={{ maxWidth: 680 }}>
            Browse verified job postings published by hiring administrators, upload your PDF resume, and track every step of your application status in real time.
          </p>

          <form onSubmit={handleSearch} className="jb-box p-3">
            <div className="row g-2 align-items-end">
              <div className="col-md-5">
                <label htmlFor="home-q" className="form-label small fw-semibold mb-1">Job Title, Skills, or Company</label>
                <input
                  id="home-q"
                  className="form-control form-control-sm"
                  placeholder="e.g. Java Developer, React, Spring Boot"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <label htmlFor="home-loc" className="form-label small fw-semibold mb-1">Location</label>
                <input
                  id="home-loc"
                  className="form-control form-control-sm"
                  placeholder="e.g. Bengaluru, Hyderabad, Remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <button type="submit" className="btn btn-sm btn-jb-primary w-100 py-2">
                  Search Jobs
                </button>
              </div>
            </div>
          </form>

          {data && (
            <div className="mt-3 small text-muted">
              Currently <strong>{data.openJobsCount}</strong> published opening(s) across{' '}
              <strong>{data.companiesCount}</strong> hiring company/companies.
            </div>
          )}
        </div>
      </section>

      <section className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 fw-bold mb-0">Recently Published Jobs</h2>
          <Link to="/jobs" className="btn btn-sm btn-jb-dark">View All Jobs</Link>
        </div>

        {loading ? (
          <div className="text-muted small py-3">Loading published jobs...</div>
        ) : !data || data.recentJobs.length === 0 ? (
          <div className="jb-box p-4 text-center text-muted small">No open jobs available right now.</div>
        ) : (
          <div className="table-responsive jb-box">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Experience</th>
                  <th>Salary</th>
                  <th>Deadline</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.recentJobs.map((job) => (
                  <tr key={job.id}>
                    <td className="fw-semibold">{job.title}</td>
                    <td>{job.companyName}</td>
                    <td>{job.location}</td>
                    <td><span className="jb-tag">{job.employmentType}</span></td>
                    <td>{job.experienceRequired}</td>
                    <td>{job.salaryRange}</td>
                    <td>{job.applicationDeadline}</td>
                    <td className="text-end">
                      <Link to={`/jobs/${job.id}`} className="btn btn-sm btn-jb-primary">
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="jb-secondary-band py-4">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <h2 className="h5 fw-bold mb-3">Popular Job Categories</h2>
              <div className="row g-2">
                {(data?.popularCategories || []).map((cat) => (
                  <div key={cat.category} className="col-sm-6">
                    <Link
                      to={`/jobs?category=${encodeURIComponent(cat.category)}`}
                      className="jb-box p-2 px-3 d-flex justify-content-between align-items-center text-decoration-none text-dark"
                    >
                      <span className="fw-medium">{cat.category}</span>
                      <span className="jb-tag">{cat.count} open</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <h2 className="h5 fw-bold mb-3">How JobBridge Works</h2>
              <div className="jb-box p-3">
                <ol className="mb-0 ps-3 small">
                  <li className="mb-2">
                    <strong>Create Your Job Seeker Profile:</strong> Register with your qualification, city, and core skills, and upload your PDF resume.
                  </li>
                  <li className="mb-2">
                    <strong>Search &amp; Apply:</strong> Filter live job openings by location, employment type, or experience, and submit applications with one click.
                  </li>
                  <li>
                    <strong>Track Application Progress:</strong> Receive instant notifications whenever Admin reviews, shortlists, or schedules interviews.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
