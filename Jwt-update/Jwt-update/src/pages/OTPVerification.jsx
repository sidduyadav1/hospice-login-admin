import React, { useState, useRef, useEffect } from 'react';
import { Shield, ArrowLeft, CheckCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const OTPVerification = () => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    
    if (otp.length !== 6) {
      setAlert({
        type: 'error',
        message: 'Please enter a valid 6-digit OTP code.'
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      // API call to backend server
      const response = await fetch('http://localhost:3001/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          otp: otp,
          token: new URLSearchParams(window.location.search).get('token')
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setIsSuccess(true);
        // Store reset token for password reset page
        if (data.resetToken) {
          localStorage.setItem('resetToken', data.resetToken);
        }
      } else {
        setAlert({
          type: 'error',
          message: data.message || 'Invalid OTP code. Please try again.'
        });
      }
    } catch (error) {
      setAlert({
        type: 'error',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setAlert(null);
    setIsLoading(true);
    
    try {
      // API call to backend server
      const response = await fetch('http://localhost:3001/api/auth/resend-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          token: new URLSearchParams(window.location.search).get('token')
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setAlert({
          type: 'success',
          message: 'New OTP code has been sent to your email.'
        });
        setTimeLeft(300);
        setCanResend(false);
        setOtp('');
      } else {
        setAlert({
          type: 'error',
          message: data.message || 'Failed to resend OTP. Please try again.'
        });
      }
    } catch (error) {
      setAlert({
        type: 'error',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return /*#__PURE__*/_jsxs("div", {
      className: "min-h-screen bg-gradient-soft flex items-center justify-center px-4 sm:px-6 lg:px-8",
      children: /*#__PURE__*/_jsxs("div", {
        className: "max-w-md w-full space-y-8",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "text-center",
          children: [/*#__PURE__*/_jsx("div", {
            className: "flex justify-center",
            children: /*#__PURE__*/_jsx("div", {
              className: "w-16 h-16 bg-success/10 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/_jsx(CheckCircle, {
                className: "w-8 h-8 text-success"
              })
            })
          }), /*#__PURE__*/_jsxs("h2", {
            className: "text-2xl font-bold text-foreground mb-2",
            children: "Verification Successful!"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-sm text-muted-foreground mb-6",
            children: "Your email has been successfully verified. You can now proceed to reset your password."
          })]
        }), /*#__PURE__*/_jsx(Button, {
        onClick: () => {
          const resetToken = localStorage.getItem('resetToken');
          window.location.href = `/reset-password?token=${resetToken}`;
        },
          className: "w-full bg-gradient-primary hover:opacity-90 transition-opacity",
          children: "Continue to Reset Password"
        })]
      })
    });
  }

  return /*#__PURE__*/_jsxs("div", {
    className: "min-h-screen bg-gradient-soft flex items-center justify-center px-4 sm:px-6 lg:px-8",
    children: /*#__PURE__*/_jsxs("div", {
      className: "max-w-md w-full space-y-8",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "text-center",
        children: [/*#__PURE__*/_jsx("div", {
          className: "w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4",
          children: /*#__PURE__*/_jsx(Shield, {
            className: "w-6 h-6 text-primary"
          })
        }), /*#__PURE__*/_jsx("h2", {
          className: "text-2xl font-bold text-foreground mb-2",
          children: "Verify Your Email"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-sm text-muted-foreground",
          children: "We've sent a 6-digit verification code to your email address. Please enter it below."
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "bg-card rounded-2xl shadow-card p-8 border border-border",
        children: /*#__PURE__*/_jsxs("form", {
          onSubmit: handleSubmit,
          className: "space-y-6",
          children: [alert && /*#__PURE__*/_jsx(Alert, {
            variant: alert.type === 'error' ? 'destructive' : 'default',
            className: "border-l-4",
            children: /*#__PURE__*/_jsx(AlertDescription, {
              children: alert.message
            })
          }), /*#__PURE__*/_jsxs("div", {
            className: "space-y-4",
            children: [            /*#__PURE__*/_jsx(InputOTP, {
              value: otp,
              onChange: setOtp,
              maxLength: 6,
              className: "justify-center",
              children: /*#__PURE__*/_jsx(InputOTPGroup, {
                children: Array.from({ length: 6 }, (_, i) => /*#__PURE__*/_jsx(InputOTPSlot, {
                  index: i
                }, i))
              })
            }), /*#__PURE__*/_jsxs("div", {
              className: "text-center space-y-2",
              children: [/*#__PURE__*/_jsx("p", {
                className: "text-sm text-muted-foreground",
                children: canResend ? "Didn't receive the code?" : `Resend code in ${formatTime(timeLeft)}`
              }), canResend && /*#__PURE__*/_jsx(Button, {
                type: "button",
                variant: "outline",
                onClick: handleResendOTP,
                disabled: isLoading,
                className: "w-full",
                children: isLoading ? /*#__PURE__*/_jsxs("div", {
                  className: "flex items-center",
                  children: [/*#__PURE__*/_jsx("div", {
                    className: "animate-spin rounded-full h-4 w-4 border-2 border-muted-foreground border-t-transparent mr-2"
                  }), "Sending..."]
                }) : /*#__PURE__*/_jsxs("div", {
                  className: "flex items-center",
                  children: [/*#__PURE__*/_jsx(RotateCcw, {
                    className: "w-4 h-4 mr-2"
                  }), "Resend Code"]
                })
              })]
            })]
          }), /*#__PURE__*/_jsx(Button, {
            type: "submit",
            disabled: isLoading || otp.length !== 6,
            className: "w-full bg-gradient-primary hover:opacity-90 transition-opacity",
            children: isLoading ? /*#__PURE__*/_jsxs("div", {
              className: "flex items-center",
              children: [/*#__PURE__*/_jsx("div", {
                className: "animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2"
              }), "Verifying..."]
            }) : /*#__PURE__*/_jsxs("div", {
              className: "flex items-center",
              children: [/*#__PURE__*/_jsx(Shield, {
                className: "w-4 h-4 mr-2"
              }), "Verify Code"]
            })
          })]
        })
      }), /*#__PURE__*/_jsx("div", {
        className: "text-center",
        children: /*#__PURE__*/_jsxs("button", {
          type: "button",
          onClick: () => window.location.href = '/',
          className: "inline-flex items-center text-sm font-medium text-primary hover:text-primary-hover transition-colors",
          children: [/*#__PURE__*/_jsx(ArrowLeft, {
            className: "w-4 h-4 mr-1"
          }), "Back to Sign In"]
        })
      })]
    })
  });
};

export default OTPVerification;

