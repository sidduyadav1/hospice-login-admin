import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { setStoredToken } from '@/lib/auth';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const LoginForm = ({
  onModeChange
}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async e => {
    e.preventDefault();
    setAlert(null);
    if (!validateForm()) return;
    setIsLoading(true);
    
    try {
      // API call to backend server
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setStoredToken(data.token);
        setAlert({
          type: 'success',
          message: `Welcome back, ${data.user.name}! Redirecting to dashboard...`
        });
        
        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 2000);
      } else {
        setAlert({
          type: 'error',
          message: data.message || 'Invalid credentials. Please try again.'
        });
      }
    } catch (error) {
      setAlert({
        type: 'error',
        message: 'Login failed. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };
  const handleInputChange = e => {
    const {
      name,
      value
    } = e.target;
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
  return /*#__PURE__*/_jsxs("form", {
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
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx(Label, {
          htmlFor: "email",
          className: "text-sm font-medium text-foreground",
          children: "Email Address"
        }), /*#__PURE__*/_jsxs("div", {
          className: "relative mt-1",
          children: [/*#__PURE__*/_jsx(Mail, {
            className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
          }), /*#__PURE__*/_jsx(Input, {
            id: "email",
            name: "email",
            type: "email",
            autoComplete: "email",
            value: formData.email,
            onChange: handleInputChange,
            className: `pl-10 ${errors.email ? 'border-destructive focus:border-destructive' : ''}`,
            placeholder: "Enter your email",
            "aria-describedby": errors.email ? 'email-error' : undefined
          })]
        }), errors.email && /*#__PURE__*/_jsx("p", {
          id: "email-error",
          className: "mt-1 text-sm text-destructive",
          role: "alert",
          children: errors.email
        })]
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx(Label, {
          htmlFor: "password",
          className: "text-sm font-medium text-foreground",
          children: "Password"
        }), /*#__PURE__*/_jsxs("div", {
          className: "relative mt-1",
          children: [/*#__PURE__*/_jsx(Lock, {
            className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
          }), /*#__PURE__*/_jsx(Input, {
            id: "password",
            name: "password",
            type: showPassword ? 'text' : 'password',
            autoComplete: "current-password",
            value: formData.password,
            onChange: handleInputChange,
            className: `pl-10 pr-10 ${errors.password ? 'border-destructive focus:border-destructive' : ''}`,
            placeholder: "Enter your password",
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
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "flex items-center justify-between",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "flex items-center",
        children: [/*#__PURE__*/_jsx("input", {
          id: "remember-me",
          name: "remember-me",
          type: "checkbox",
          className: "h-4 w-4 rounded border-border text-primary focus:ring-primary focus:ring-offset-0"
        }), /*#__PURE__*/_jsx(Label, {
          htmlFor: "remember-me",
          className: "ml-2 text-sm text-muted-foreground",
          children: "Remember me"
        })]
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        onClick: () => onModeChange('forgot-password'),
        className: "text-sm font-medium text-primary hover:text-primary-hover transition-colors",
        children: "Forgot your password?"
      })]
    }), /*#__PURE__*/_jsx(Button, {
      type: "submit",
      disabled: isLoading,
      className: "w-full bg-gradient-primary hover:opacity-90 transition-opacity",
      children: isLoading ? /*#__PURE__*/_jsxs("div", {
        className: "flex items-center",
        children: [/*#__PURE__*/_jsx("div", {
          className: "animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2"
        }), "Signing In..."]
      }) : /*#__PURE__*/_jsxs("div", {
        className: "flex items-center",
        children: [/*#__PURE__*/_jsx(LogIn, {
          className: "w-4 h-4 mr-2"
        }), "Sign In"]
      })
    })]
  });
};
export default LoginForm;