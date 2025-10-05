import React, { useState } from 'react';
import { Heart, Shield, Users } from 'lucide-react';
import LoginForm from './LoginForm';
import ForgotPasswordForm from './ForgotPasswordForm';

const LoginPage = () => {
  const [mode, setMode] = useState('login');

  const handleModeChange = (newMode) => {
    setMode(newMode);
  };

  const renderForm = () => {
    switch (mode) {
      case 'forgot-password':
        return <ForgotPasswordForm onModeChange={handleModeChange} />;
      case 'login':
      default:
        return <LoginForm onModeChange={handleModeChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-soft flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center items-center space-x-2 mt-4 mb-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-primary">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">HospiceConnect</h1>
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-1">
            {mode === 'forgot-password' ? "Reset your password" : "Sign in with your administrator credentials"}
          </h2>
        </div>
        
        {mode === 'login' && (
          <div className="flex justify-center space-x-6 py-4">
            <div className="flex items-center space-x-2 text-muted-foreground text-xs">
              <Shield className="w-4 h-4" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center space-x-2 text-muted-foreground text-xs">
              <Users className="w-4 h-4" />
              <span>Trusted by 500+ Agencies</span>
            </div>
          </div>
        )}
        
        <div className="bg-card rounded-2xl shadow-card p-8 border border-border">
          {renderForm()}
        </div>
        
        <div className="text-center text-xs text-muted-foreground">
          <p>© 2024 HospiceConnect. Secure healthcare referral platform.</p>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;