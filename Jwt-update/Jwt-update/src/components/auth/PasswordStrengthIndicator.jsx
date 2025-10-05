import React from 'react';
import { Check, X } from 'lucide-react';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const PasswordStrengthIndicator = ({
  password
}) => {
  const criteria = [{
    label: 'At least 8 characters',
    test: pwd => pwd.length >= 8
  }, {
    label: 'Contains uppercase letter',
    test: pwd => /[A-Z]/.test(pwd)
  }, {
    label: 'Contains lowercase letter',
    test: pwd => /[a-z]/.test(pwd)
  }, {
    label: 'Contains number',
    test: pwd => /\d/.test(pwd)
  }, {
    label: 'Contains special character',
    test: pwd => /[!@#$%^&*(),.?":{}|<>]/.test(pwd)
  }];
  const metCriteria = criteria.filter(criterion => criterion.test(password));
  const strength = metCriteria.length;
  const getStrengthLabel = () => {
    if (strength === 0) return '';
    if (strength <= 2) return 'Weak';
    if (strength <= 3) return 'Fair';
    if (strength <= 4) return 'Good';
    return 'Strong';
  };
  const getStrengthColor = () => {
    if (strength <= 2) return 'text-destructive';
    if (strength <= 3) return 'text-warning';
    if (strength <= 4) return 'text-primary';
    return 'text-success';
  };
  const getProgressColor = () => {
    if (strength <= 2) return 'bg-destructive';
    if (strength <= 3) return 'bg-warning';
    if (strength <= 4) return 'bg-primary';
    return 'bg-success';
  };
  if (!password) return null;
  return /*#__PURE__*/_jsxs("div", {
    className: "space-y-3",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "flex items-center justify-between",
      children: [/*#__PURE__*/_jsx("span", {
        className: "text-xs text-muted-foreground",
        children: "Password strength:"
      }), /*#__PURE__*/_jsx("span", {
        className: `text-xs font-medium ${getStrengthColor()}`,
        children: getStrengthLabel()
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "w-full bg-muted rounded-full h-1.5",
      children: /*#__PURE__*/_jsx("div", {
        className: `h-1.5 rounded-full transition-all duration-300 ${getProgressColor()}`,
        style: {
          width: `${strength / criteria.length * 100}%`
        }
      })
    }), /*#__PURE__*/_jsx("div", {
      className: "space-y-1",
      children: criteria.map((criterion, index) => {
        const isMet = criterion.test(password);
        return /*#__PURE__*/_jsxs("div", {
          className: "flex items-center space-x-2",
          children: [/*#__PURE__*/_jsx("div", {
            className: `flex-shrink-0 w-3 h-3 rounded-full flex items-center justify-center ${isMet ? 'bg-success' : 'bg-muted'}`,
            children: isMet ? /*#__PURE__*/_jsx(Check, {
              className: "w-2 h-2 text-success-foreground"
            }) : /*#__PURE__*/_jsx(X, {
              className: "w-2 h-2 text-muted-foreground"
            })
          }), /*#__PURE__*/_jsx("span", {
            className: `text-xs ${isMet ? 'text-success' : 'text-muted-foreground'}`,
            children: criterion.label
          })]
        }, index);
      })
    })]
  });
};
export default PasswordStrengthIndicator;