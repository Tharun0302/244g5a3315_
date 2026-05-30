import axios from 'axios';
import { logApiError, logApiRequest, logApiResponse } from './logger';
import { sortNotificationsByPriority } from '../utils/prioritySort';

const API_ENDPOINT = '/notifications.json';
const TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyNDRnNWEzMzE1QGdtYWlsLmNvbSIsImV4cCI6MTc4MDEyMzA1NSwiaWF0IjoxNzgwMTIyMTU1LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYWE3NTdkNGUtNzM5ZC00OTEyLTkzYTktZTliZDEwY2IzZDQ1IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidGhhcnVuIiwic3ViIjoiODgwM2YyYmItMjEzNS00NDdmLTgxYzYtYjdlOTllNWViYWRhIn0sImVtYWlsIjoiMjQ0ZzVhMzMxNUBnbWFpbC5jb20iLCJuYW1lIjoidGhhcnVuIiwicm9sbE5vIjoiMjQ0ZzVhMzMxNSIsImFjY2Vzc0NvZGUiOiJTZGtqSkciLCJjbGllbnRJRCI6Ijg4MDNmMmJiLTIxMzUtNDQ3Zi04MWM2LWI3ZTk5ZTVlYmFkYSIsImNsaWVudFNlY3JldCI6ImFRcmdYZWttVkFuclBXQWgifQ.TrYWmwAK7sb4phkRZFbagc7SO1C-pGiuiyvONA5fpqk';

// Fetch notifications from the local JSON file and apply filters / pagination.
export async function getNotifications({ page = 1, limit = 50, notificationType = 'all' } = {}) {
  logApiRequest('Fetching notifications', { page, limit, notificationType });

  try {
    const response = await axios.get(API_ENDPOINT, {
      headers: {
        Authorization: TOKEN,
      },
      params: {
        page,
        limit,
        notification_type: notificationType !== 'all' ? notificationType : undefined,
      },
    });

    const payload = response.data;
    logApiResponse('Notifications fetched successfully', { status: response.status, payload });

    if (!payload || !Array.isArray(payload.notifications)) {
      return [];
    }

    let items = payload.notifications;

    if (notificationType && notificationType !== 'all') {
      items = items.filter((notification) => notification.type === notificationType);
    }

    const startIndex = (page - 1) * limit;
    const pagedItems = items.slice(startIndex, startIndex + limit);

    return pagedItems;
  } catch (error) {
    logApiError('Failed to fetch notifications', error);
    throw error;
  }
}

export async function getNotificationsByType({ notificationType = 'all', page = 1, limit = 50 } = {}) {
  return getNotifications({ page, limit, notificationType });
}

export async function getPriorityNotifications({ page = 1, limit = 10 } = {}) {
  logApiRequest('Fetching priority notifications', { page, limit });

  try {
    const allNotifications = await getNotifications({ page: 1, limit: 100, notificationType: 'all' });
    const sortedNotifications = sortNotificationsByPriority(allNotifications);
    const startIndex = (page - 1) * limit;
    const pagedItems = sortedNotifications.slice(startIndex, startIndex + limit);

    logApiResponse('Priority notifications sorted successfully', {
      count: pagedItems.length,
      page,
      limit,
    });

    return pagedItems;
  } catch (error) {
    logApiError('Failed to fetch priority notifications', error);
    throw error;
  }
}
