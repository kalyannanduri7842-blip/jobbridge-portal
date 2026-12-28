import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PublicLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-white">
      <header className="jb-navbar">
        <nav className="container navbar navbar-expand-lg navbar-dark py-2">
          <Link to="/" className="navbar-brand fw-bold fs-5 text-white text-decoration-none">
            Job<span style={{ color: '#E5A000' }}>Bridge</span>
          </Link>
          <div className="d-flex flex-wrap align-items-center gap-1 ms-auto">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
            <NavLink to="/jobs" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Browse Jobs</NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
            {isAuthenticated && user ? (
              <>
                <Link
                  to={user.role === 'ADMIN' ? '/admin' : '/job-seeker'}
                  className="btn btn-sm btn-jb-primary ms-2"
                >
                  Dashboard
                </Link>
                <button type="button" onClick={handleLogout} className="btn btn-sm btn-outline-light ms-1">
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Login</NavLink>
                <Link to="/register" className="btn btn-sm btn-jb-primary ms-2">Register</Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="jb-footer py-4 mt-5">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <strong>JobBridge</strong> — Java Full Stack Job Recruitment Portal
          </div>
          <div className="small">
            <Link to="/jobs" className="text-decoration-none text-light me-3">Browse Jobs</Link>
            <Link to="/about" className="text-decoration-none text-light me-3">About</Link>
            <Link to="/contact" className="text-decoration-none text-light">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
