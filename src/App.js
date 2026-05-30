import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import AllNotifications from './pages/AllNotifications';
import PriorityInbox from './pages/PriorityInbox';
import FilterNotifications from './pages/FilterNotifications';
import './App.css';
import { logPageVisit } from './services/logger';

function App() {
  logPageVisit('App Root');

  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/all-notifications" replace />} />
            <Route path="/all-notifications" element={<AllNotifications />} />
            <Route path="/priority-inbox" element={<PriorityInbox />} />
            <Route path="/filter-notifications" element={<FilterNotifications />} />
            <Route path="*" element={<Navigate to="/all-notifications" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
