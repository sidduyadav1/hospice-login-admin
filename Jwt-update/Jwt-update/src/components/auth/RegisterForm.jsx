import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Phone, Building, Lock, UserPlus, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PasswordStrengthIndicator from './PasswordStrengthIndicator';
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const RegisterForm = ({
  onModeChange
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    organization: '',
    organizationType: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const organizationTypes = ['Hospice Agency', 'Hospital', 'Skilled Nursing Facility', 'Home Health Agency', 'Physician Practice', 'Insurance Company', 'Other Healthcare Provider'];
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.mobile) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\+?[\d\s\-\(\)]+$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid mobile number';
    }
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
    if (!formData.organization.trim()) {
      newErrors.organization = 'Organization name is required';
    }
    if (!formData.organizationType) {
      newErrors.organizationType = 'Organization type is required';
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
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For admin-only system, registration is not allowed
      setAlert({
        type: 'error',
        message: 'Registration is not available. This is an admin-only system. Please contact your administrator for access.'
      });
    } catch (error) {
      setAlert({
        type: 'error',
        message: 'Registration failed. Please try again.'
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
  const handleSelectChange = value => {
    setFormData(prev => ({
      ...prev,
      organizationType: value
    }));
    if (errors.organizationType) {
      setErrors(prev => ({
        ...prev,
        organizationType: ''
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
      className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx(Label, {
          htmlFor: "name",
          className: "text-sm font-medium text-foreground",
          children: "Full Name"
        }), /*#__PURE__*/_jsxs("div", {
          className: "relative mt-1",
          children: [/*#__PURE__*/_jsx(User, {
            className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
          }), /*#__PURE__*/_jsx(Input, {
            id: "name",
            name: "name",
            type: "text",
            autoComplete: "name",
            value: formData.name,
            onChange: handleInputChange,
            className: `pl-10 ${errors.name ? 'border-destructive focus:border-destructive' : ''}`,
            placeholder: "Enter your full name",
            "aria-describedby": errors.name ? 'name-error' : undefined
          })]
        }), errors.name && /*#__PURE__*/_jsx("p", {
          id: "name-error",
          className: "mt-1 text-sm text-destructive",
          role: "alert",
          children: errors.name
        })]
      }), /*#__PURE__*/_jsxs("div", {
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
      })]
    }), /*#__PURE__*/_jsxs("div", {
      children: [/*#__PURE__*/_jsx(Label, {
        htmlFor: "mobile",
        className: "text-sm font-medium text-foreground",
        children: "Mobile Number"
      }), /*#__PURE__*/_jsxs("div", {
        className: "relative mt-1",
        children: [/*#__PURE__*/_jsx(Phone, {
          className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
        }), /*#__PURE__*/_jsx(Input, {
          id: "mobile",
          name: "mobile",
          type: "tel",
          autoComplete: "tel",
          value: formData.mobile,
          onChange: handleInputChange,
          className: `pl-10 ${errors.mobile ? 'border-destructive focus:border-destructive' : ''}`,
          placeholder: "Enter your mobile number",
          "aria-describedby": errors.mobile ? 'mobile-error' : undefined
        })]
      }), errors.mobile && /*#__PURE__*/_jsx("p", {
        id: "mobile-error",
        className: "mt-1 text-sm text-destructive",
        role: "alert",
        children: errors.mobile
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx(Label, {
          htmlFor: "organization",
          className: "text-sm font-medium text-foreground",
          children: "Organization Name"
        }), /*#__PURE__*/_jsxs("div", {
          className: "relative mt-1",
          children: [/*#__PURE__*/_jsx(Building, {
            className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
          }), /*#__PURE__*/_jsx(Input, {
            id: "organization",
            name: "organization",
            type: "text",
            autoComplete: "organization",
            value: formData.organization,
            onChange: handleInputChange,
            className: `pl-10 ${errors.organization ? 'border-destructive focus:border-destructive' : ''}`,
            placeholder: "Enter organization name",
            "aria-describedby": errors.organization ? 'organization-error' : undefined
          })]
        }), errors.organization && /*#__PURE__*/_jsx("p", {
          id: "organization-error",
          className: "mt-1 text-sm text-destructive",
          role: "alert",
          children: errors.organization
        })]
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx(Label, {
          htmlFor: "organizationType",
          className: "text-sm font-medium text-foreground",
          children: "Organization Type"
        }), /*#__PURE__*/_jsxs(Select, {
          value: formData.organizationType,
          onValueChange: handleSelectChange,
          children: [/*#__PURE__*/_jsx(SelectTrigger, {
            className: `mt-1 ${errors.organizationType ? 'border-destructive focus:border-destructive' : ''}`,
            children: /*#__PURE__*/_jsx(SelectValue, {
              placeholder: "Select organization type"
            })
          }), /*#__PURE__*/_jsx(SelectContent, {
            children: organizationTypes.map(type => /*#__PURE__*/_jsx(SelectItem, {
              value: type,
              children: type
            }, type))
          })]
        }), errors.organizationType && /*#__PURE__*/_jsx("p", {
          className: "mt-1 text-sm text-destructive",
          role: "alert",
          children: errors.organizationType
        })]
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
          autoComplete: "new-password",
          value: formData.password,
          onChange: handleInputChange,
          className: `pl-10 pr-10 ${errors.password ? 'border-destructive focus:border-destructive' : ''}`,
          placeholder: "Create a strong password",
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
      }), formData.password && /*#__PURE__*/_jsx("div", {
        className: "mt-2",
        children: /*#__PURE__*/_jsx(PasswordStrengthIndicator, {
          password: formData.password
        })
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
        children: "Confirm Password"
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
          placeholder: "Confirm your password",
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
    }), /*#__PURE__*/_jsxs("div", {
      className: "flex items-center",
      children: [/*#__PURE__*/_jsx("input", {
        id: "terms",
        name: "terms",
        type: "checkbox",
        required: true,
        className: "h-4 w-4 rounded border-border text-primary focus:ring-primary focus:ring-offset-0"
      }), /*#__PURE__*/_jsxs(Label, {
        htmlFor: "terms",
        className: "ml-2 text-sm text-muted-foreground",
        children: ["I agree to the", ' ', /*#__PURE__*/_jsx("a", {
          href: "/terms",
          className: "text-primary hover:text-primary-hover",
          children: "Terms of Service"
        }), ' ', "and", ' ', /*#__PURE__*/_jsx("a", {
          href: "/privacy",
          className: "text-primary hover:text-primary-hover",
          children: "Privacy Policy"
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
        }), "Creating Account..."]
      }) : /*#__PURE__*/_jsxs("div", {
        className: "flex items-center",
        children: [/*#__PURE__*/_jsx(UserPlus, {
          className: "w-4 h-4 mr-2"
        }), "Create Account"]
      })
    }), /*#__PURE__*/_jsx("div", {
      className: "text-center",
      children: /*#__PURE__*/_jsxs("p", {
        className: "text-sm text-muted-foreground",
        children: ["Already have an account?", ' ', /*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: () => onModeChange('login'),
          className: "font-medium text-primary hover:text-primary-hover transition-colors",
          children: "Sign in to HospiceConnect"
        })]
      })
    }), /*#__PURE__*/_jsx(AlertDialog, {
      open: isSuccessOpen,
      onOpenChange: setIsSuccessOpen,
      children: /*#__PURE__*/_jsxs(AlertDialogContent, {
        className: "sm:max-w-md",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "flex items-center space-x-3",
          children: [/*#__PURE__*/_jsx(CheckCircle2, {
            className: "w-6 h-6 text-green-600"
          }), /*#__PURE__*/_jsx(AlertDialogTitle, {
            children: "Your account is created"
          })]
        }),         /*#__PURE__*/_jsx(AlertDialogDescription, {
          children: "Registration is not available for this admin-only system."
        })]
      })
    })]
  });
};
export default RegisterForm;