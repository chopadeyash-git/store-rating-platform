// Validation rules matching the README spec

export const validate = {
  name: (value) => {
    if (!value || value.trim().length < 20) return "Name must be at least 20 characters.";
    if (value.trim().length > 60) return "Name cannot exceed 60 characters.";
    return null;
  },
  email: (value) => {
    if (!value || !value.trim()) return "Email is required.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value.trim())) return "Please enter a valid email address.";
    return null;
  },
  password: (value) => {
    if (!value) return "Password is required.";
    if (value.length < 8) return "Password must be at least 8 characters.";
    if (value.length > 16) return "Password cannot exceed 16 characters.";
    if (!/[A-Z]/.test(value)) return "Password must contain at least one uppercase letter.";
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) return "Password must contain at least one special character.";
    return null;
  },
  address: (value) => {
    if (!value || !value.trim()) return "Address is required.";
    if (value.trim().length > 400) return "Address cannot exceed 400 characters.";
    return null;
  },
  storeName: (value) => {
    if (!value || value.trim().length < 20) return "Store name must be at least 20 characters.";
    if (value.trim().length > 60) return "Store name cannot exceed 60 characters.";
    return null;
  },
  rating: (value) => {
    const num = parseInt(value);
    if (isNaN(num) || num < 1 || num > 5) return "Rating must be between 1 and 5.";
    return null;
  },
};

export const validateForm = (fields) => {
  const errors = {};
  let hasErrors = false;
  for (const [key, value] of Object.entries(fields)) {
    if (validate[key]) {
      const error = validate[key](value);
      if (error) {
        errors[key] = error;
        hasErrors = true;
      }
    }
  }
  return { errors, hasErrors };
};
