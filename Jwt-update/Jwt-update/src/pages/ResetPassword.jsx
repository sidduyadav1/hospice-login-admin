import React, { useState } from 'react';
import { Eye, EyeOff, Lock, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      // API call to backend server
      const response = await fetch('http://localhost:3001/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          password: formData.password,
          token: new URLSearchParams(window.location.search).get('token'),
          resetToken: localStorage.getItem('resetToken')
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setIsSuccess(true);
      } else {
        setAlert({
          type: 'error',
          message: data.message || 'Failed to reset password. Please try again.'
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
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
            children: "Password Reset Successful!"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-sm text-muted-foreground mb-6",
            children: "Your password has been successfully reset. You can now sign in with your new password."
          })]
        }), /*#__PURE__*/_jsx(Button, {
          onClick: () => window.location.href = '/',
          className: "w-full bg-gradient-primary hover:opacity-90 transition-opacity",
          children: /*#__PURE__*/_jsxs("div", {
            className: "flex items-center",
            children: [/*#__PURE__*/_jsx(ArrowLeft, {
              className: "w-4 h-4 mr-2"
            }), "Back to Sign In"]
          })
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
          children: /*#__PURE__*/_jsx(Lock, {
            className: "w-6 h-6 text-primary"
          })
        }), /*#__PURE__*/_jsx("h2", {
          className: "text-2xl font-bold text-foreground mb-2",
          children: "Reset Your Password"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-sm text-muted-foreground",
          children: "Enter your new password below."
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
            children: [/*#__PURE__*/_jsx(Label, {
              htmlFor: "password",
              className: "text-sm font-medium text-foreground",
              children: "New Password"
            }), /*#__PURE__*/_jsxs("div", {
              className: "relative mt-1",
              children: [/*#__PURE__*/_jsx(Lock, {
                className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
              }), /*#__PURE__*/_jsx(Input, {
                id: "password",
                name: "password",
                type: showPassword ? 'text' : 'password',
                autoComplete: "new-password",
                value: formData.password,
                onChange: handleInputChange,
                className: `pl-10 pr-10 ${errors.password ? 'border-destructive focus:border-destructive' : ''}`,
                placeholder: "Enter your new password",
                "aria-describedby": errors.password ? 'password-error' : undefined
              }), /*#__PURE__*/_jsx("button", {
                type: "button",
                onClick: () => setShowPassword(!showPassword),
                className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                "aria-label": showPassword ? 'Hide password' : 'Show password',
                children: showPassword ? /*#__PURE__*/_jsx(EyeOff, {
                  className: "w-4 h-4"
                }) : /*#__PURE__*/_jsx(Eye, {
                  className: "w-4 h-4"
                })
              })]
            }), errors.password && /*#__PURE__*/_jsx("p", {
              id: "password-error",
              className: "mt-1 text-sm text-destructive",
              role: "alert",
              children: errors.password
            })]
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx(Label, {
              htmlFor: "confirmPassword",
              className: "text-sm font-medium text-foreground",
              children: "Confirm New Password"
            }), /*#__PURE__*/_jsxs("div", {
              className: "relative mt-1",
              children: [/*#__PURE__*/_jsx(Lock, {
                className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
              }), /*#__PURE__*/_jsx(Input, {
                id: "confirmPassword",
                name: "confirmPassword",
                type: showConfirmPassword ? 'text' : 'password',
                autoComplete: "new-password",
                value: formData.confirmPassword,
                onChange: handleInputChange,
                className: `pl-10 pr-10 ${errors.confirmPassword ? 'border-destructive focus:border-destructive' : ''}`,
                placeholder: "Confirm your new password",
                "aria-describedby": errors.confirmPassword ? 'confirm-password-error' : undefined
              }), /*#__PURE__*/_jsx("button", {
                type: "button",
                onClick: () => setShowConfirmPassword(!showConfirmPassword),
                className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                "aria-label": showConfirmPassword ? 'Hide password' : 'Show password',
                children: showConfirmPassword ? /*#__PURE__*/_jsx(EyeOff, {
                  className: "w-4 h-4"
                }) : /*#__PURE__*/_jsx(Eye, {
                  className: "w-4 h-4"
                })
              })]
            }), errors.confirmPassword && /*#__PURE__*/_jsx("p", {
              id: "confirm-password-error",
              className: "mt-1 text-sm text-destructive",
              role: "alert",
              children: errors.confirmPassword
            })]
          }), /*#__PURE__*/_jsx(Button, {
            type: "submit",
            disabled: isLoading,
            className: "w-full bg-gradient-primary hover:opacity-90 transition-opacity",
            children: isLoading ? /*#__PURE__*/_jsxs("div", {
              className: "flex items-center",
              children: [/*#__PURE__*/_jsx("div", {
                className: "animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2"
              }), "Resetting Password..."]
            }) : /*#__PURE__*/_jsxs("div", {
              className: "flex items-center",
              children: [/*#__PURE__*/_jsx(Lock, {
                className: "w-4 h-4 mr-2"
              }), "Reset Password"]
            })
          })]
        })
      })]
    })
  });
};

export default ResetPassword;

