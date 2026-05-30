import React, { useEffect, useMemo, useState } from 'react';
import NotificationCard from '../components/NotificationCard';
import Loader from '../components/Loader';
import { getNotifications } from '../services/api';
import { logPageVisit } from '../services/logger';

const filterOptions = ['All', 'Placement', 'Result', 'Event'];

function FilterNotifications() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    logPageVisit('Filter Notifications');

    async function fetchData() {
      setLoading(true);
      setError('');

      try {
        const data = await getNotifications({ page: 1, limit: 25, notificationType: 'all' });
        setNotifications(data);
      } catch (fetchError) {
        setError('Failed to load notifications for filtering. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredNotifications = useMemo(() => {
    if (activeFilter === 'All') {
      return notifications;
    }

    return notifications.filter((item) => item.type === activeFilter);
  }, [activeFilter, notifications]);

  return (
    <div>
      <h1 className="page-heading">Filter Notifications</h1>
      <p className="page-description">
        Choose a notification type to narrow results without reloading the page.
      </p>

      <div className="button-group">
        {filterOptions.map((option) => (
          <button
            key={option}
            type="button"
            className={activeFilter === option ? 'active' : ''}
            onClick={() => setActiveFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {loading && <Loader />}

      {error && (
        <div className="status-panel">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && filteredNotifications.length === 0 && (
        <div className="empty-state">
          <strong>No notifications matched your filter.</strong>
          <p>Try a different filter or return to the All Notifications page.</p>
        </div>
      )}

      {!loading && !error && filteredNotifications.length > 0 && (
        <div className="card-grid">
          {filteredNotifications.map((notification) => (
            <NotificationCard key={notification.id} notification={notification} />
          ))}
        </div>
      )}
    </div>
  );
}

export default FilterNotifications;
