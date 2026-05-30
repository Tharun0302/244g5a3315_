# AffordMed Campus Notifications Microservice

## Project Overview

This React application is built for the AffordMed Campus Hiring Evaluation. It is a beginner-friendly campus notifications microservice frontend that displays notification data, supports priority sorting, filtering, and pagination logic using a clean React architecture.

The app includes:
- All Notifications page
- Priority Inbox page
- Filter Notifications page
- API service layer using Axios
- Logger middleware for requests, responses, errors, and page views
- Simple CSS styling with responsive card layout

## Installation Steps

1. Open a terminal in the project folder.
2. Run `npm install`.
3. Start the app with `npm start`.
4. Open `http://localhost:3000` in your browser.

## Folder Structure

```
public/
  index.html
  notifications.json
src/
  components/
    Loader.js
    Navbar.js
    NotificationCard.js
  pages/
    AllNotifications.js
    FilterNotifications.js
    PriorityInbox.js
  services/
    api.js
    logger.js
  utils/
    prioritySort.js
  App.css
  App.js
  index.css
  index.js
package.json
README.md
```

## Features

- Fetch notifications with Axios and Bearer token headers
- Load all notifications, priority inbox, and filtered views
- Custom logger identifies page visits, API requests, responses, and errors
- Responsive UI with clean cards and button controls
- Client-side pagination support with `page`, `limit`, and `notification_type` parameters
- User-friendly loading, error, and empty state handling

## Priority Sorting Logic

Notifications are sorted by type priority first:

- `Placement` = 3
- `Result` = 2
- `Event` = 1

If two notifications share the same priority, the later timestamp appears first. The Priority Inbox page displays only the top 10 sorted notifications.

## Logging Middleware Explanation

The app includes a logger utility in `src/services/logger.js`.

Logger functions:
- `logPageVisit(pageName)` logs page navigation
- `logApiRequest(description, details)` logs outgoing API calls
- `logApiResponse(description, details)` logs API responses
- `logError(description, error)` logs failures and exceptions

Each log uses a consistent timestamped format.

## Screenshots

- Screenshot 1: All Notifications page
- Screenshot 2: Priority Inbox page
- Screenshot 3: Filter Notifications page

## How to Run Project

1. Install dependencies: `npm install`
2. Run development server: `npm start`
3. Open browser at `http://localhost:3000`

---

## Notes

- The application uses a local static JSON file as the API endpoint for a no-backend beginner-friendly demo.
- The service layer simulates pagination and filtering to satisfy stage 2 requirements.


  #Screen Shots of UI/UX 

<img width="1919" height="867" alt="Screenshot 2026-05-30 125554" src="https://github.com/user-attachments/assets/9e4c8554-4ff0-4e1b-9a02-622d7baf642d" />


<img width="1919" height="865" alt="Screenshot 2026-05-30 125609" src="https://github.com/user-attachments/assets/ecae83f5-2a52-4aef-8d7c-70473df831ea" />

<img width="1919" height="859" alt="image" src="https://github.com/user-attachments/assets/f6b11156-1027-449b-8a90-2d54fc8142b8" />




