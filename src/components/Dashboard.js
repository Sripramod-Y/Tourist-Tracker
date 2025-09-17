import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, MapPin, Bell, Phone, Settings, AlertTriangle, CheckCircle, X } from 'lucide-react';
import { translations } from '../utils/translations';
import './Dashboard.css';

const Dashboard = ({ userData, selectedLanguage }) => {
  const navigate = useNavigate();
  const [isLocationSharing, setIsLocationSharing] = useState(false);
  const [safetyScore, setSafetyScore] = useState(85);
  const t = translations[selectedLanguage];

  const handlePanicButton = () => {
    // Simulate panic button activation
    alert('Emergency alert sent! Authorities and emergency contacts have been notified.');
  };

  const toggleLocationSharing = () => {
    setIsLocationSharing(!isLocationSharing);
  };

  const notifications = [
    {
      id: 1,
      type: 'warning',
      title: 'High-risk zone detected',
      message: 'You are approaching a high-risk area. Please exercise caution.',
      time: '2 minutes ago',
      icon: <AlertTriangle size={20} />
    },
    {
      id: 2,
      type: 'info',
      title: 'Location shared',
      message: 'Your location has been shared with emergency contacts.',
      time: '5 minutes ago',
      icon: <MapPin size={20} />
    },
    {
      id: 3,
      type: 'success',
      title: 'Safety check completed',
      message: 'Your safety status has been verified.',
      time: '1 hour ago',
      icon: <CheckCircle size={20} />
    }
  ];

  const emergencyContacts = [
    { name: 'Emergency Services', number: '911', type: 'emergency' },
    { name: 'Family Contact', number: '+1 234-567-8900', type: 'family' },
    { name: 'Local Police', number: '+1 555-0123', type: 'police' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-left">
            <h1 className="dashboard-title">{t.dashboard.title}</h1>
            <p className="dashboard-subtitle">Welcome back, {userData?.name || 'Tourist'}</p>
          </div>
          <div className="header-right">
            <button className="settings-btn" onClick={() => navigate('/')}>
              <Settings size={20} />
            </button>
          </div>
        </div>

        {/* Safety Score */}
        <div className="safety-score-card">
          <div className="score-header">
            <h3>{t.dashboard.safetyScore}</h3>
            <div className="score-value">{safetyScore}%</div>
          </div>
          <div className="score-circle">
            <div className="circle-progress" style={{ '--progress': safetyScore }}>
              <div className="circle-inner">
                <Shield size={40} />
              </div>
            </div>
          </div>
          <p className="score-description">
            Your safety score is based on location, time, and risk factors.
          </p>
        </div>

        {/* Panic Button */}
        <div className="panic-section">
          <button className="panic-button" onClick={handlePanicButton}>
            <AlertTriangle size={32} />
            <span>{t.dashboard.panicButton}</span>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <button 
            className={`action-btn ${isLocationSharing ? 'active' : ''}`}
            onClick={toggleLocationSharing}
          >
            <MapPin size={24} />
            <span>{t.dashboard.shareLocation}</span>
            <div className={`toggle ${isLocationSharing ? 'on' : 'off'}`}>
              <div className="toggle-slider"></div>
            </div>
          </button>
        </div>

        {/* Emergency Contacts */}
        <div className="emergency-contacts">
          <h3 className="section-title">{t.dashboard.emergencyContacts}</h3>
          <div className="contacts-grid">
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="contact-card">
                <div className="contact-info">
                  <div className="contact-name">{contact.name}</div>
                  <div className="contact-number">{contact.number}</div>
                </div>
                <button className="contact-btn">
                  <Phone size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="notifications-section">
          <h3 className="section-title">{t.dashboard.notifications}</h3>
          <div className="notifications-list">
            {notifications.map((notification) => (
              <div key={notification.id} className={`notification ${notification.type}`}>
                <div className="notification-icon">
                  {notification.icon}
                </div>
                <div className="notification-content">
                  <div className="notification-title">{notification.title}</div>
                  <div className="notification-message">{notification.message}</div>
                  <div className="notification-time">{notification.time}</div>
                </div>
                <button className="notification-close">
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

