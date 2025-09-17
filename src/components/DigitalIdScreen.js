import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { Download, ArrowRight, ArrowLeft, QrCode, User, Calendar, Shield } from 'lucide-react';
import { translations } from '../utils/translations';
import './DigitalIdScreen.css';

const DigitalIdScreen = ({ userData, selectedLanguage }) => {
  const navigate = useNavigate();
  const [qrValue, setQrValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(true);
  const t = translations[selectedLanguage];

  useEffect(() => {
    // Simulate QR code generation
    setTimeout(() => {
      const qrData = {
        id: userData?.id || 'TT' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        name: 'John Doe',
        documentType: userData?.documentType || 'passport',
        verified: true,
        generatedAt: new Date().toISOString(),
        type: 'tourist_digital_id'
      };
      setQrValue(JSON.stringify(qrData));
      setIsGenerating(false);
    }, 2000);
  }, [userData]);

  const handleDownload = () => {
    // Create a canvas to generate the QR code as image
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const qrElement = document.getElementById('qr-code');
    
    if (qrElement) {
      const svg = qrElement.querySelector('svg');
      if (svg) {
        const svgData = new XMLSerializer().serializeToString(svg);
        const img = new Image();
        img.onload = () => {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          
          const link = document.createElement('a');
          link.download = `tourist-id-${userData?.id || 'unknown'}.png`;
          link.href = canvas.toDataURL();
          link.click();
        };
        img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
      }
    }
  };

  const handleContinue = () => {
    navigate('/dashboard');
  };

  const handleBack = () => {
    navigate('/kyc');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(selectedLanguage === 'hi' ? 'hi-IN' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="digital-id-screen">
      <div className="digital-id-container">
        <div className="digital-id-header">
          <button className="back-btn" onClick={handleBack}>
            <ArrowLeft size={20} />
            <span>{t.digitalId.continue}</span>
          </button>
          <div className="progress-indicator">
            <div className="progress-step completed">1</div>
            <div className="progress-line completed"></div>
            <div className="progress-step completed">2</div>
            <div className="progress-line completed"></div>
            <div className="progress-step active">3</div>
          </div>
        </div>

        <div className="digital-id-content">
          <div className="id-title-section">
            <div className="id-icon">
              <Shield size={60} />
            </div>
            <h1 className="id-title">{t.digitalId.title}</h1>
            <p className="id-subtitle">{t.digitalId.subtitle}</p>
          </div>

          <div className="id-card">
            <div className="id-header">
              <div className="id-logo">
                <Shield size={32} />
                <span>Tourist Tracker</span>
              </div>
              <div className="id-status">
                <div className="status-badge verified">Verified</div>
              </div>
            </div>

            <div className="id-body">
              <div className="id-info">
                <div className="info-section">
                  <div className="info-item">
                    <User size={20} />
                    <div className="info-content">
                      <span className="info-label">Name</span>
                      <span className="info-value">John Doe</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <QrCode size={20} />
                    <div className="info-content">
                      <span className="info-label">{t.digitalId.idNumber}</span>
                      <span className="info-value">{userData?.id || 'TT' + Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <Calendar size={20} />
                    <div className="info-content">
                      <span className="info-label">{t.digitalId.generated}</span>
                      <span className="info-value">{formatDate(new Date())}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="qr-section">
                <h3 className="qr-title">{t.digitalId.qrCode}</h3>
                <div className="qr-container">
                  {isGenerating ? (
                    <div className="qr-loading">
                      <div className="loading-spinner"></div>
                      <p>Generating QR Code...</p>
                    </div>
                  ) : (
                    <div id="qr-code" className="qr-code">
                      <QRCode
                        value={qrValue}
                        size={200}
                        level="M"
                        includeMargin={true}
                      />
                    </div>
                  )}
                </div>
                <p className="qr-description">
                  Scan this QR code to verify your tourist identity
                </p>
              </div>
            </div>

            <div className="id-footer">
              <div className="security-features">
                <div className="security-item">
                  <Shield size={16} />
                  <span>Encrypted</span>
                </div>
                <div className="security-item">
                  <Shield size={16} />
                  <span>Verified</span>
                </div>
                <div className="security-item">
                  <Shield size={16} />
                  <span>Secure</span>
                </div>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn btn-secondary" onClick={handleDownload} disabled={isGenerating}>
              <Download size={20} />
              <span>{t.digitalId.download}</span>
            </button>
            <button className="btn btn-primary btn-large" onClick={handleContinue}>
              <span>{t.digitalId.continue}</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalIdScreen;

