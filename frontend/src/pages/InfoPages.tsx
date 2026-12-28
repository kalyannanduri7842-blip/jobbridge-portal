import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="container py-4">
      <div className="jb-box p-4" style={{ maxWidth: 820 }}>
        <h1 className="h4 fw-bold mb-2">About JobBridge</h1>
        <p className="small text-muted">
          JobBridge is a Java Full Stack Job Recruitment Portal built with React, Bootstrap 5, Java 17, Spring Boot 3, Spring Security JWT, and MySQL 8.
        </p>
        <hr />
        <h2 className="h6 fw-bold">Two Focused Portals</h2>
        <ul className="small mb-3">
          <li><strong>Administrator Portal:</strong> Publish, edit, close, or manage job openings, review candidate applications, inspect PDF resumes, and update recruitment statuses.</li>
          <li><strong>Job Seeker Portal:</strong> Register with your profile and skills, search verified openings, save jobs, upload PDF resumes, apply once per opening, and track application status updates.</li>
        </ul>
        <Link to="/jobs" className="btn btn-sm btn-jb-primary">Browse Open Jobs</Link>
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="container py-4">
      <div className="jb-box p-4" style={{ maxWidth: 720 }}>
        <h1 className="h4 fw-bold mb-2">Contact Recruitment Support</h1>
        <p className="small text-muted mb-3">
          For employer job posting verification, candidate support, or portal administration inquiries, contact our support desk:
        </p>
        <table className="table table-bordered small mb-0">
          <tbody>
            <tr>
              <th style={{ width: '35%', backgroundColor: '#F5F5F5' }}>Support Email</th>
              <td>support@jobbridge.local</td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F5F5F5' }}>Administration Desk</th>
              <td>admin@gmail.com</td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F5F5F5' }}>Operating Hours</th>
              <td>Monday – Friday, 09:00 AM – 06:00 PM IST</td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F5F5F5' }}>Location</th>
              <td>Bengaluru Tech Park, India</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
