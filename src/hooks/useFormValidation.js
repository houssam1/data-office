// src/hooks/useFormValidation.js
// Hook pour la validation en temps réel du formulaire de contact

import { useState, useCallback } from 'react';

const validators = {
  nom: (value) => {
    if (!value.trim()) return "Le nom est requis";
    if (value.trim().length < 2) return "Le nom doit contenir au moins 2 caractères";
    return "";
  },
  email: (value) => {
    if (!value.trim()) return "L'email est requis";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Format d'email invalide";
    return "";
  },
  service: (value) => {
    if (!value) return "Veuillez sélectionner un service";
    return "";
  },
  type: (value) => {
    if (!value) return "Veuillez sélectionner un type de demande";
    return "";
  },
  message: (value) => {
    if (!value.trim()) return "Le message est requis";
    if (value.trim().length < 10) return "Le message doit contenir au moins 10 caractères";
    return "";
  }
};

const initialFormState = {
  nom: "",
  email: "",
  service: "",
  type: "",
  message: ""
};

export function useFormValidation() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Validation en temps réel si le champ a été touché
    if (touched[field]) {
      setErrors(prev => ({ ...prev, [field]: validators[field](value) }));
    }
  }, [touched]);

  const handleBlur = useCallback((field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(prev => ({ ...prev, [field]: validators[field](formData[field]) }));
  }, [formData]);

  const validateAll = useCallback(() => {
    const newErrors = {};
    let isValid = true;
    Object.keys(validators).forEach(field => {
      const error = validators[field](formData[field]);
      newErrors[field] = error;
      if (error) isValid = false;
    });
    setErrors(newErrors);
    setTouched({ nom: true, email: true, service: true, type: true, message: true });
    return isValid;
  }, [formData]);

  const resetForm = useCallback(() => {
    setFormData(initialFormState);
    setErrors({});
    setTouched({});
  }, []);

  const isFormValid = Object.keys(validators).every(
    field => !validators[field](formData[field])
  );

  return {
    formData,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    resetForm,
    isFormValid
  };
}
