
import React, { useState } from 'react';
import AuthOTP from '../components/AuthOTP';
import MainApp from '../components/MainApp';

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  return (
    <div className="min-h-screen">
      {isAuthenticated ? (
        <MainApp />
      ) : (
        <AuthOTP onAuthSuccess={handleAuthSuccess} />
      )}
    </div>
  );
};

export default Index;
