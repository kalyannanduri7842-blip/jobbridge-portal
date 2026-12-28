import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { getErrorMessage } from '../api/client';
import type { ApiEnvelope, NotificationItem, NotificationsPayload } from '../types';

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get<ApiEnvelope<NotificationsPayload>>('/api/notifications');
      setItems(res.data.data.items || []);
      setUnreadCount(res.data.data.unreadCount || 0);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id: number) => {
    await api.patch(`/api/notifications/${id}/read`);
    await load();
  };

  const markAll = async () => {
    await api.patch('/api/notifications/read-all');
    await load();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h4 fw-bold mb-0">Notifications</h2>
          <div className="small text-muted">Unread notifications: {unreadCount}</div>
        </div>
        <button type="button" className="btn btn-sm btn-jb-dark" onClick={markAll}>
          Mark All as Read
        </button>
      </div>

      {error && <div className="alert alert-danger py-2 px-3 small">{error}</div>}

      <div className="jb-box table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>Status</th>
              <th>Category</th>
              <th>Message</th>
              <th>Timestamp</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="text-center text-muted small py-4">Loading notifications...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="text-center text-muted small py-4">No notifications found.</td></tr>
            ) : (
              items.map((n) => (
                <tr key={n.id} style={{ backgroundColor: n.read ? '#FFFFFF' : '#FFFDF5' }}>
                  <td>
                    <span className={`jb-tag ${n.read ? '' : 'jb-tag-amber'}`}>
                      {n.read ? 'READ' : 'UNREAD'}
                    </span>
                  </td>
                  <td><span className="jb-tag">{n.category}</span></td>
                  <td>
                    <div className="fw-semibold">{n.title}</div>
                    <div className="small text-muted">{n.message}</div>
                  </td>
                  <td className="small text-muted text-nowrap">{new Date(n.createdAt).toLocaleString()}</td>
                  <td className="text-end text-nowrap">
                    {!n.read && (
                      <button type="button" className="btn btn-sm btn-outline-secondary me-1" onClick={() => markRead(n.id)}>
                        Mark Read
                      </button>
                    )}
                    {n.relatedRoute && (
                      <button
                        type="button"
                        className="btn btn-sm btn-jb-primary"
                        onClick={async () => {
                          if (!n.read) await markRead(n.id);
                          navigate(n.relatedRoute!);
                        }}
                      >
                        Open
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
