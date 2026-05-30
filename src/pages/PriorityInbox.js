import React, { useEffect, useState } from 'react';
import NotificationCard from '../components/NotificationCard';
import Loader from '../components/Loader';
import { getPriorityNotifications } from '../services/api';
import { logPageVisit } from '../services/logger';

function PriorityInbox() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    logPageVisit('Priority Inbox');

    async function fetchData() {
      setLoading(true);
      setError('');

      try {
        const data = await getPriorityNotifications({ page: 1, limit: 10 });
        setNotifications(data);
      } catch (fetchError) {
        setError('Unable to load the priority inbox right now. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div>
      <h1 className="page-heading">Priority Inbox</h1>
      <p className="page-description">
        The priority inbox shows the top 10 campus notifications sorted by priority and latest timestamp.
      </p>

      {loading && <Loader />}

      {error && (
        <div className="status-panel">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && notifications.length === 0 && (
        <div className="empty-state">
          <strong>No priority notifications available.</strong>
          <p>There are no items ranked for the priority inbox at the moment.</p>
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

export default PriorityInbox;
