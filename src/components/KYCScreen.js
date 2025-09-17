import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, CreditCard, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { translations } from '../utils/translations';
import './KYCScreen.css';

const KYCScreen = ({ selectedLanguage, onComplete }) => {
  const navigate = useNavigate();
  const [selectedDocument, setSelectedDocument] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const t = translations[selectedLanguage];

  const documentTypes = [
    {
      id: 'passport',
      name: t.kyc.passport,
      icon: <FileText size={24} />,
      description: 'International travel document'
    },
    {
      id: 'aadhaar',
      name: t.kyc.aadhaar,
      icon: <CreditCard size={24} />,
      description: 'Indian government ID'
    }
  ];

  const handleDocumentSelect = (docType) => {
    setSelectedDocument(docType);
    setUploadedFile(null);
    setIsVerified(false);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setIsUploading(true);
      // Simulate upload process
      setTimeout(() => {
        setUploadedFile(file);
        setIsUploading(false);
        // Simulate verification
        setTimeout(() => {
          setIsVerified(true);
        }, 1500);
      }, 2000);
    }
  };

  const handleContinue = () => {
    if (isVerified) {
      const userData = {
        documentType: selectedDocument,
        fileName: uploadedFile.name,
        verified: true,
        id: 'TT' + Math.random().toString(36).substr(2, 9).toUpperCase()
      };
      onComplete(userData);
      navigate('/digital-id');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="kyc-screen">
      <div className="kyc-container">
        <div className="kyc-header">
          <button className="back-btn" onClick={handleBack}>
            <ArrowLeft size={20} />
            <span>{t.kyc.back}</span>
          </button>
          <div className="progress-indicator">
            <div className="progress-step active">1</div>
            <div className="progress-line"></div>
            <div className="progress-step">2</div>
            <div className="progress-line"></div>
            <div className="progress-step">3</div>
          </div>
        </div>

        <div className="kyc-content">
          <div className="kyc-title-section">
            <h1 className="kyc-title">{t.kyc.title}</h1>
            <p className="kyc-subtitle">{t.kyc.subtitle}</p>
          </div>

          <div className="document-selection">
            <h3 className="section-title">Select Document Type</h3>
            <div className="document-types">
              {documentTypes.map((doc) => (
                <div
                  key={doc.id}
                  className={`document-type ${selectedDocument === doc.id ? 'selected' : ''}`}
                  onClick={() => handleDocumentSelect(doc.id)}
                >
                  <div className="document-icon">
                    {doc.icon}
                  </div>
                  <div className="document-info">
                    <h4>{doc.name}</h4>
                    <p>{doc.description}</p>
                  </div>
                  {selectedDocument === doc.id && (
                    <div className="selected-indicator">
                      <CheckCircle size={20} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {selectedDocument && (
            <div className="upload-section">
              <h3 className="section-title">Upload Document</h3>
              <div className="upload-area">
                {!uploadedFile ? (
                  <div className="upload-placeholder">
                    <Upload size={48} className="upload-icon" />
                    <h4>Upload your {documentTypes.find(doc => doc.id === selectedDocument)?.name}</h4>
                    <p>Drag and drop your file here, or click to browse</p>
                    <input
                      type="file"
                      id="file-upload"
                      accept="image/*,.pdf"
                      onChange={handleFileUpload}
                      className="file-input"
                    />
                    <label htmlFor="file-upload" className="upload-btn">
                      Choose File
                    </label>
                  </div>
                ) : (
                  <div className="upload-result">
                    {isUploading ? (
                      <div className="uploading">
                        <div className="upload-spinner"></div>
                        <p>Uploading and verifying document...</p>
                      </div>
                    ) : isVerified ? (
                      <div className="upload-success">
                        <CheckCircle size={48} className="success-icon" />
                        <h4>Document Verified Successfully!</h4>
                        <p>File: {uploadedFile.name}</p>
                        <div className="verification-details">
                          <div className="detail-item">
                            <span className="detail-label">Document Type:</span>
                            <span className="detail-value">{documentTypes.find(doc => doc.id === selectedDocument)?.name}</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">Status:</span>
                            <span className="detail-value verified">Verified</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="upload-pending">
                        <div className="pending-icon">
                          <FileText size={48} />
                        </div>
                        <h4>Document Uploaded</h4>
                        <p>File: {uploadedFile.name}</p>
                        <p className="verifying-text">Verifying document...</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {isVerified && (
            <div className="continue-section">
              <button className="btn btn-primary btn-large" onClick={handleContinue}>
                <span>{t.kyc.next}</span>
                <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KYCScreen;

