import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Bookmark,
  Briefcase,
  ClipboardList,
  FilePlus2,
  LayoutDashboard,
  LogOut,
  Search,
  User,
  Users,
} from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { ApiEnvelope, NotificationsPayload } from '../types';

export default function PortalShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  const isAdmin = user?.role === 'ADMIN';

  const navLinks = isAdmin
    ? [
        { to: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={15} />, end: true },
        { to: '/admin/jobs', label: 'Manage Jobs', icon: <Briefcase size={15} /> },
        { to: '/admin/jobs/new', label: 'Post New Job', icon: <FilePlus2 size={15} /> },
        { to: '/admin/applications', label: 'Applications', icon: <ClipboardList size={15} /> },
        { to: '/admin/job-seekers', label: 'Job Seekers', icon: <Users size={15} /> },
        { to: '/admin/notifications', label: 'Notifications', icon: <Bell size={15} /> },
      ]
    : [
        { to: '/job-seeker', label: 'Dashboard', icon: <LayoutDashboard size={15} />, end: true },
        { to: '/job-seeker/jobs', label: 'Browse Jobs', icon: <Search size={15} /> },
        { to: '/job-seeker/applications', label: 'My Applications', icon: <ClipboardList size={15} /> },
        { to: '/job-seeker/saved', label: 'Saved Jobs', icon: <Bookmark size={15} /> },
        { to: '/job-seeker/profile', label: 'My Profile', icon: <User size={15} /> },
        { to: '/job-seeker/notifications', label: 'Notifications', icon: <Bell size={15} /> },
      ];

  useEffect(() => {
    api
      .get<ApiEnvelope<NotificationsPayload>>('/api/notifications')
      .then((res) => setUnreadCount(res.data.data?.unreadCount || 0))
      .catch(() => {});
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-white">
      <aside className="jb-sidebar d-flex flex-column">
        <div className="px-3 py-3 border-bottom" style={{ borderColor: '#3F3F3F' }}>
          <Link to="/" className="text-decoration-none text-white fw-bold fs-5">
            Job<span style={{ color: '#E5A000' }}>Bridge</span>
          </Link>
          <div className="small text-secondary" style={{ fontSize: '11.5px' }}>
            {isAdmin ? 'Administrator Portal' : 'Job Seeker Portal'}
          </div>
        </div>

        <nav className="py-2 flex-grow-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `jb-sidebar-link ${isActive ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.label === 'Notifications' && unreadCount > 0 && (
                <span className="badge ms-auto" style={{ backgroundColor: '#E5A000', color: '#222222' }}>
                  {unreadCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-top py-2" style={{ borderColor: '#3F3F3F' }}>
          <button type="button" onClick={handleLogout} className="jb-sidebar-link text-warning">
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-grow-1 d-flex flex-column min-w-0 bg-white">
        <header className="px-4 py-2 border-bottom d-flex justify-content-between align-items-center" style={{ borderColor: '#DDDDDD', backgroundColor: '#F5F5F5' }}>
          <div className="small">
            <Link to="/" className="text-decoration-none text-dark fw-semibold">Public Site</Link>
            <span className="mx-2 text-muted">/</span>
            <span>{isAdmin ? 'Admin Portal' : 'Job Seeker Portal'}</span>
          </div>
          <div className="d-flex align-items-center gap-3 small">
            <Link
              to={isAdmin ? '/admin/notifications' : '/job-seeker/notifications'}
              className="text-decoration-none text-dark d-inline-flex align-items-center gap-1"
            >
              <Bell size={14} />
              <span>Alerts ({unreadCount})</span>
            </Link>
            <span className="fw-semibold">{user?.fullName}</span>
            <span className="jb-tag">{user?.role}</span>
          </div>
        </header>

        <main className="p-4 flex-grow-1 bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
