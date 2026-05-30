const timestamp = () => new Date().toISOString();

function formatLog(message, details) {
  const lines = [`[LOG]`, timestamp(), message];
  if (details) {
    lines.push(`Details: ${JSON.stringify(details, null, 2)}`);
  }
  return lines.join('\n');
}

export function logApiRequest(message, details) {
  console.log(formatLog(`API Request: ${message}`, details));
}

export function logApiResponse(message, details) {
  console.log(formatLog(`API Response: ${message}`, details));
}

export function logApiError(message, error) {
  console.error(formatLog(`API Error: ${message}`, {
    message: error.message,
    code: error.code || 'UNKNOWN',
  }));
}

export function logPageVisit(pageName) {
  console.log(formatLog(`Page Visit: ${pageName}`));
}
