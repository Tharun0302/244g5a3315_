import React from 'react';
import './NotificationCard.css';

function NotificationCard({ notification }) {
  const { type, message, timestamp } = notification;
  const formattedDate = new Date(timestamp).toLocaleString();

  return (
    <article className="notification-card">
      <div className="notification-head">
        <span className={`notification-type badge-${type.toLowerCase()}`}>{type}</span>
        <span className="notification-time">{formattedDate}</span>
      </div>
      <p className="notification-message">{message}</p>
    </article>
  );
}

export default NotificationCard;
