import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomeScreen from './components/WelcomeScreen';
import KYCScreen from './components/KYCScreen';
import DigitalIdScreen from './components/DigitalIdScreen';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [userData, setUserData] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/" 
            element={
              <WelcomeScreen 
                onLanguageSelect={setSelectedLanguage}
                selectedLanguage={selectedLanguage}
              />
            } 
          />
          <Route 
            path="/kyc" 
            element={
              <KYCScreen 
                selectedLanguage={selectedLanguage}
                onComplete={(data) => setUserData(data)}
              />
            } 
          />
          <Route 
            path="/digital-id" 
            element={
              <DigitalIdScreen 
                userData={userData}
                selectedLanguage={selectedLanguage}
              />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <Dashboard 
                userData={userData}
                selectedLanguage={selectedLanguage}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

