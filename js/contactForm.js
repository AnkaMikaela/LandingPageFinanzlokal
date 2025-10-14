/**
 * Modern Lead Generator Form - Finanzlokal
 * Enhanced form handling with validation and UX improvements
 */

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("lead-contact-form");
  const submitBtn = document.getElementById("submit-btn");
  const progressBar = document.getElementById("form-progress");

  if (!form) return;

  // Form validation rules
  const validationRules = {
    vorname: {
      required: true,
      minLength: 2,
      pattern: /^[a-zA-ZäöüÄÖÜß\s-]+$/,
      message: "Bitte geben Sie einen gültigen Vornamen ein",
    },
    nachname: {
      required: true,
      minLength: 2,
      pattern: /^[a-zA-ZäöüÄÖÜß\s-]+$/,
      message: "Bitte geben Sie einen gültigen Nachnamen ein",
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
    },
    telefon: {
      required: false,
      pattern: /^[\+]?[0-9\s\-\(\)]+$/,
      message: "Bitte geben Sie eine gültige Telefonnummer ein",
    },
    betreff: {
      required: true,
      message: "Bitte wählen Sie ein Anliegen aus",
    },
    nachricht: {
      required: true,
      minLength: 10,
      maxLength: 1000,
      message: "Ihre Nachricht sollte zwischen 10 und 1000 Zeichen lang sein",
    },
    datenschutz: {
      required: true,
      message: "Bitte akzeptieren Sie die Datenschutzerklärung",
    },
  };

  // Initialize form
  initializeForm();

  function initializeForm() {
    // Add real-time validation
    const inputs = form.querySelectorAll("input, select, textarea");
    inputs.forEach((input) => {
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        clearFieldError(input);
        updateProgress();
      });
    });

    // Form submission
    form.addEventListener("submit", handleSubmit);

    // Progress bar initialization
    updateProgress();
  }

  function validateField(field) {
    const name = field.name;
    const value = field.value.trim();
    const rules = validationRules[name];

    if (!rules) return true;

    // Clear previous errors
    clearFieldError(field);

    // Required field check
    if (rules.required && !value) {
      showFieldError(field, `${getFieldLabel(field)} ist erforderlich`);
      return false;
    }

    // Skip further validation if field is empty and not required
    if (!value && !rules.required) return true;

    // Checkbox validation
    if (field.type === "checkbox" && rules.required && !field.checked) {
      showFieldError(field, rules.message);
      return false;
    }

    // Length validation
    if (rules.minLength && value.length < rules.minLength) {
      showFieldError(
        field,
        `${getFieldLabel(field)} muss mindestens ${
          rules.minLength
        } Zeichen lang sein`
      );
      return false;
    }

    if (rules.maxLength && value.length > rules.maxLength) {
      showFieldError(
        field,
        `${getFieldLabel(field)} darf maximal ${
          rules.maxLength
        } Zeichen lang sein`
      );
      return false;
    }

    // Pattern validation
    if (rules.pattern && !rules.pattern.test(value)) {
      showFieldError(field, rules.message);
      return false;
    }

    return true;
  }

  function showFieldError(field, message) {
    field.classList.add("error");

    // Remove existing error message
    const existingError = field.parentNode.querySelector(".field-error");
    if (existingError) {
      existingError.remove();
    }

    // Add error message
    const errorDiv = document.createElement("div");
    errorDiv.className = "field-error";
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);

    // Add error styles
    field.style.borderColor = "#ef4444";
    field.style.boxShadow = "0 0 0 3px rgba(239, 68, 68, 0.1)";
  }

  function clearFieldError(field) {
    field.classList.remove("error");

    const errorDiv = field.parentNode.querySelector(".field-error");
    if (errorDiv) {
      errorDiv.remove();
    }

    // Reset styles
    field.style.borderColor = "";
    field.style.boxShadow = "";
  }

  function getFieldLabel(field) {
    const label = field.parentNode.querySelector("label");
    return label ? label.textContent.replace(" *", "") : field.name;
  }

  function updateProgress() {
    const totalFields = Object.keys(validationRules).length;
    let completedFields = 0;

    Object.keys(validationRules).forEach((fieldName) => {
      const field = form.querySelector(`[name="${fieldName}"]`);
      if (field) {
        const value =
          field.type === "checkbox" ? field.checked : field.value.trim();
        if (value) completedFields++;
      }
    });

    const progress = (completedFields / totalFields) * 100;
    progressBar.style.width = `${progress}%`;

    if (progress > 0) {
      progressBar.classList.add("active");
    } else {
      progressBar.classList.remove("active");
    }
  }

  function validateForm() {
    let isValid = true;
    const inputs = form.querySelectorAll("input, select, textarea");

    inputs.forEach((input) => {
      if (!validateField(input)) {
        isValid = false;
      }
    });

    return isValid;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      showFormMessage("Bitte korrigieren Sie die markierten Felder.", "error");
      return;
    }

    // Show loading state
    setSubmitButtonLoading(true);

    try {
      // Get form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Simulate API call (replace with actual endpoint)
      await simulateFormSubmission(data);

      // Success handling
      showFormMessage(
        "Vielen Dank! Wir haben Ihre Anfrage erhalten und melden uns innerhalb von 24 Stunden bei Ihnen.",
        "success"
      );
      form.reset();
      updateProgress();

      // Optional: Redirect or track conversion
      // window.location.href = '/danke';
      // gtag('event', 'form_submit', { event_category: 'lead_generation' });
    } catch (error) {
      console.error("Form submission error:", error);
      showFormMessage(
        "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt.",
        "error"
      );
    } finally {
      setSubmitButtonLoading(false);
    }
  }

  function setSubmitButtonLoading(isLoading) {
    if (isLoading) {
      submitBtn.classList.add("loading");
      submitBtn.disabled = true;
    } else {
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
    }
  }

  function showFormMessage(message, type) {
    // Remove existing messages
    const existingMessage = form.querySelector(".form-message");
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create message element
    const messageDiv = document.createElement("div");
    messageDiv.className = `form-message form-${type}`;
    messageDiv.textContent = message;

    // Insert at top of form
    form.insertBefore(messageDiv, form.firstChild);

    // Auto-remove after 5 seconds for error messages
    if (type === "error") {
      setTimeout(() => {
        if (messageDiv.parentNode) {
          messageDiv.remove();
        }
      }, 5000);
    }
  }

  async function simulateFormSubmission(data) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Log form data (replace with actual API call)
    console.log("Form submission data:", data);

    // Simulate success (replace with actual API response handling)
    return { success: true, message: "Form submitted successfully" };
  }

  // Add dynamic styles for error states
  const style = document.createElement("style");
  style.textContent = `
        .field-error {
            color: #ef4444;
            font-size: 0.85rem;
            margin-top: 0.4rem;
            font-weight: 500;
        }

        .form-message {
            padding: 1rem 1.5rem;
            border-radius: 12px;
            margin-bottom: 1.5rem;
            font-weight: 500;
            text-align: center;
        }

        .form-success {
            background: linear-gradient(135deg, #22c55e, #16a34a);
            color: #ffffff;
        }

        .form-error {
            background: linear-gradient(135deg, #ef4444, #dc2626);
            color: #ffffff;
        }

        .form-input.error,
        .form-select.error,
        .form-textarea.error {
            border-color: #ef4444 !important;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
        }
    `;
  document.head.appendChild(style);
});

// Export for potential external use
window.FinanzlokalForm = {
  validateEmail: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  validatePhone: (phone) => /^[\+]?[0-9\s\-\(\)]+$/.test(phone),
  validateName: (name) =>
    /^[a-zA-ZäöüÄÖÜß\s-]+$/.test(name) && name.length >= 2,
};
