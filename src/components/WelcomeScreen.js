import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Shield, MapPin, Bell, Smartphone, Camera, ArrowRight, CheckCircle } from 'lucide-react';
import { translations } from '../utils/translations';
import './WelcomeScreen.css';

const WelcomeScreen = ({ onLanguageSelect, selectedLanguage }) => {
  const navigate = useNavigate();
  const [showScanner, setShowScanner] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const t = translations[selectedLanguage];

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
  ];

  const features = [
    {
      icon: <Shield className="feature-icon" />,
      title: t.welcome.features.safety,
      description: "AI-powered monitoring keeps you safe"
    },
    {
      icon: <MapPin className="feature-icon" />,
      title: t.welcome.features.tracking,
      description: "Share your location with trusted contacts"
    },
    {
      icon: <Bell className="feature-icon" />,
      title: t.welcome.features.alerts,
      description: "Get instant alerts about potential risks"
    },
    {
      icon: <Smartphone className="feature-icon" />,
      title: t.welcome.features.emergency,
      description: "One-tap emergency response system"
    }
  ];

  const handleGetStarted = () => {
    navigate('/kyc');
  };

  const handleScanId = () => {
    setShowScanner(true);
    // Simulate scanning process
    setTimeout(() => {
      setScannedData({
        id: 'TT' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        name: 'John Doe',
        verified: true
      });
    }, 2000);
  };

  const handleScannerClose = () => {
    setShowScanner(false);
    setScannedData(null);
  };

  const handleScannerSuccess = () => {
    setShowScanner(false);
    // Navigate to dashboard with scanned data
    navigate('/dashboard');
  };

  return (
    <div className="welcome-screen">
      {/* Language Selector */}
      <div className="language-selector">
        <div className="language-dropdown">
          <button className="language-btn">
            <Globe size={16} />
            <span>{languages.find(lang => lang.code === selectedLanguage)?.flag}</span>
            <span>{languages.find(lang => lang.code === selectedLanguage)?.name}</span>
          </button>
          <div className="language-options">
            {languages.map(lang => (
              <button
                key={lang.code}
                className={`language-option ${selectedLanguage === lang.code ? 'active' : ''}`}
                onClick={() => onLanguageSelect(lang.code)}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="welcome-container">
        <div className="welcome-content">
          {/* Hero Section */}
          <div className="hero-section fade-in">
            <div className="hero-icon">
              <Shield size={80} />
            </div>
            <h1 className="hero-title">{t.welcome.title}</h1>
            <p className="hero-subtitle">{t.welcome.subtitle}</p>
            <p className="hero-description">{t.welcome.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons slide-in">
            <button className="btn btn-primary btn-large" onClick={handleGetStarted}>
              <span>{t.welcome.getStarted}</span>
              <ArrowRight size={20} />
            </button>
            <button className="btn btn-secondary btn-large" onClick={handleScanId}>
              <Camera size={20} />
              <span>{t.welcome.scanId}</span>
            </button>
          </div>

          {/* Features Grid */}
          <div className="features-section">
            <h2 className="features-title">{t.welcome.features.title}</h2>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="feature-icon-container">
                    {feature.icon}
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scanner Modal */}
      {showScanner && (
        <div className="scanner-modal">
          <div className="scanner-content">
            <div className="scanner-header">
              <h3>Scan Tourist ID</h3>
              <button className="scanner-close" onClick={handleScannerClose}>
                ×
              </button>
            </div>
            
            <div className="scanner-body">
              {!scannedData ? (
                <div className="scanner-animation">
                  <div className="scanner-frame">
                    <div className="scanner-line"></div>
                    <div className="scanner-corners">
                      <div className="corner top-left"></div>
                      <div className="corner top-right"></div>
                      <div className="corner bottom-left"></div>
                      <div className="corner bottom-right"></div>
                    </div>
                  </div>
                  <p className="scanner-text">Position the QR code within the frame</p>
                  <div className="scanner-loading">
                    <div className="loading-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="scan-result">
                  <div className="scan-success">
                    <CheckCircle size={60} className="success-icon" />
                    <h4>ID Scanned Successfully!</h4>
                    <div className="scanned-info">
                      <p><strong>ID:</strong> {scannedData.id}</p>
                      <p><strong>Name:</strong> {scannedData.name}</p>
                      <p><strong>Status:</strong> <span className="verified">Verified</span></p>
                    </div>
                    <button className="btn btn-primary" onClick={handleScannerSuccess}>
                      Continue to Dashboard
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WelcomeScreen;

