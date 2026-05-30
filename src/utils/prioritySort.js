const PRIORITY_MAP = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function getNotificationPriority(notification) {
  return PRIORITY_MAP[notification.type] || 0;
}

export function sortNotificationsByPriority(notifications) {
  return [...notifications].sort((first, second) => {
    const firstPriority = getNotificationPriority(first);
    const secondPriority = getNotificationPriority(second);

    if (firstPriority !== secondPriority) {
      return secondPriority - firstPriority;
    }

    const firstTime = new Date(first.timestamp).getTime();
    const secondTime = new Date(second.timestamp).getTime();
    return secondTime - firstTime;
  });
}
