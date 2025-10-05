import React, { useState } from 'react';
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const ForgotPasswordForm = ({
  onModeChange
}) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const validateEmail = email => {
    return /\S+@\S+\.\S+/.test(email);
  };
  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setIsLoading(true);
    try {
      // API call to backend server
      const response = await fetch('http://localhost:3001/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email
        })
      });
      const data = await response.json();
      if (response.ok) {
        setIsSubmitted(true);
        // Redirect to OTP verification page after 2 seconds
        setTimeout(() => {
          const token = data.token; // Token from backend response
          window.location.href = `/verify-otp?token=${token}`;
        }, 2000);
      } else {
        setError(data.message || 'Failed to send reset email. Please try again.');
      }
    } catch (error) {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };
  if (isSubmitted) {
    return /*#__PURE__*/_jsxs("div", {
      className: "text-center space-y-6",
      children: [/*#__PURE__*/_jsx("div", {
        className: "flex justify-center",
        children: /*#__PURE__*/_jsx("div", {
          className: "w-16 h-16 bg-success/10 rounded-full flex items-center justify-center",
          children: /*#__PURE__*/_jsx(CheckCircle, {
            className: "w-8 h-8 text-success"
          })
        })
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("h3", {
          className: "text-lg font-semibold text-foreground mb-2",
          children: "Reset Link Sent!"
        }), /*#__PURE__*/_jsxs("p", {
          className: "text-sm text-muted-foreground mb-4",
          children: ["We've sent a password reset link to", ' ', /*#__PURE__*/_jsx("span", {
            className: "font-medium text-foreground",
            children: email
          })]
        }), /*#__PURE__*/_jsx("p", {
          className: "text-xs text-muted-foreground",
          children: "Don't see the email? Check your spam folder or try again with a different email address."
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "space-y-3",
        children: [/*#__PURE__*/_jsx(Button, {
          onClick: () => {
            setIsSubmitted(false);
            setEmail('');
          },
          variant: "outline",
          className: "w-full",
          children: "Send Another Reset Link"
        }), /*#__PURE__*/_jsxs(Button, {
          onClick: () => onModeChange('login'),
          className: "w-full bg-gradient-primary hover:opacity-90 transition-opacity",
          children: [/*#__PURE__*/_jsx(ArrowLeft, {
            className: "w-4 h-4 mr-2"
          }), "Back to Sign In"]
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "text-center",
        children: /*#__PURE__*/_jsxs("p", {
          className: "text-xs text-muted-foreground",
          children: ["Remember your password?", ' ', /*#__PURE__*/_jsx("button", {
            onClick: () => onModeChange('login'),
            className: "font-medium text-primary hover:text-primary-hover transition-colors",
            children: "Sign in instead"
          })]
        })
      })]
    });
  }
  return /*#__PURE__*/_jsxs("form", {
    onSubmit: handleSubmit,
    className: "space-y-6",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "text-center mb-6",
      children: [/*#__PURE__*/_jsx("div", {
        className: "w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4",
        children: /*#__PURE__*/_jsx(Mail, {
          className: "w-6 h-6 text-primary"
        })
      }), /*#__PURE__*/_jsx("p", {
        className: "text-sm text-muted-foreground",
        children: "Enter your email address and we'll send you a link to reset your password."
      })]
    }), error && /*#__PURE__*/_jsx(Alert, {
      variant: "destructive",
      className: "border-l-4",
      children: /*#__PURE__*/_jsx(AlertDescription, {
        children: error
      })
    }), /*#__PURE__*/_jsxs("div", {
      children: [/*#__PURE__*/_jsx(Label, {
        htmlFor: "reset-email",
        className: "text-sm font-medium text-foreground",
        children: "Email Address"
      }), /*#__PURE__*/_jsxs("div", {
        className: "relative mt-1",
        children: [/*#__PURE__*/_jsx(Mail, {
          className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
        }), /*#__PURE__*/_jsx(Input, {
          id: "reset-email",
          name: "email",
          type: "email",
          autoComplete: "email",
          value: email,
          onChange: e => setEmail(e.target.value),
          className: `pl-10 ${error ? 'border-destructive focus:border-destructive' : ''}`,
          placeholder: "Enter your email address",
          required: true
        })]
      })]
    }), /*#__PURE__*/_jsx(Button, {
      type: "submit",
      disabled: isLoading,
      className: "w-full bg-gradient-primary hover:opacity-90 transition-opacity",
      children: isLoading ? /*#__PURE__*/_jsxs("div", {
        className: "flex items-center",
        children: [/*#__PURE__*/_jsx("div", {
          className: "animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2"
        }), "Sending Reset Link..."]
      }) : /*#__PURE__*/_jsxs("div", {
        className: "flex items-center",
        children: [/*#__PURE__*/_jsx(Send, {
          className: "w-4 h-4 mr-2"
        }), "Send Reset Link"]
      })
    }), /*#__PURE__*/_jsx("div", {
      className: "text-center",
      children: /*#__PURE__*/_jsxs("button", {
        type: "button",
        onClick: () => onModeChange('login'),
        className: "inline-flex items-center text-sm font-medium text-primary hover:text-primary-hover transition-colors",
        children: [/*#__PURE__*/_jsx(ArrowLeft, {
          className: "w-4 h-4 mr-1"
        }), "Back to Sign In"]
      })
    }), /*#__PURE__*/_jsx("div", {
      className: "text-center",
      children: /*#__PURE__*/_jsxs("p", {
        className: "text-sm text-muted-foreground",
        children: ["Don't have an account?", ' ', /*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: () => onModeChange('register'),
          className: "font-medium text-primary hover:text-primary-hover transition-colors",
          children: "Sign up for HospiceConnect"
        })]
      })
    })]
  });
};
export default ForgotPasswordForm;