import React, { useEffect, useState } from 'react';
import NotificationCard from '../components/NotificationCard';
import Loader from '../components/Loader';
import { getNotifications } from '../services/api';
import { logPageVisit } from '../services/logger';

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    logPageVisit('All Notifications');

    async function fetchData() {
      setLoading(true);
      setError('');

      try {
        const data = await getNotifications({ page: 1, limit: 25, notificationType: 'all' });
        setNotifications(data);
      } catch (fetchError) {
        setError('Unable to load notifications at this moment. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div>
      <h1 className="page-heading">All Notifications</h1>
      <p className="page-description">
        View every notification from the campus hiring notifications feed. The list is built using a reusable card component and a clean responsive layout.
      </p>

      {loading && <Loader />}

      {error && (
        <div className="status-panel">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && notifications.length === 0 && (
        <div className="empty-state">
          <strong>No notifications found.</strong>
          <p>There are currently no notifications available. Check back later for updates.</p>
        </div>
      )}

      {!loading && !error && notifications.length > 0 && (
        <div className="card-grid">
          {notifications.map((notification) => (
            <NotificationCard key={notification.id} notification={notification} />
          ))}
        </div>
      )}
    </div>
  );
}

export default AllNotifications;
