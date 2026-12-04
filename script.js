(function () {
  // ---------- DOM references ----------
  const fullNameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');
  const orderNoInput = document.getElementById('order-no');
  const productCodeInput = document.getElementById('product-code');
  const quantityInput = document.getElementById('quantity');

  const complaintsGroup = document.getElementById('complaints-group');
  const otherComplaint = document.getElementById('other-complaint');
  const complaintDescription = document.getElementById('complaint-description');

  const solutionsGroup = document.getElementById('solutions-group');
  const otherSolution = document.getElementById('other-solution');
  const solutionDescription = document.getElementById('solution-description');

  const form = document.getElementById('form');
  const clearBtn = document.getElementById('clear-btn');
  const messageBox = document.getElementById('message-box');

  // ---------- validateForm ----------
  function validateForm() {
    const fullNameValid = fullNameInput.value.trim() !== '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailValid = emailRegex.test(emailInput.value.trim());

    // exactly 10 digits starting with 2024 -> 2024 + 6 digits
    const orderNoValid = /^2024\d{6}$/.test(orderNoInput.value.trim());

    // XX##-X###-XX# : letters and digits, case insensitive
    const productCodeValid = /^[A-Za-z]{2}\d{2}-[A-Za-z]\d{3}-[A-Za-z]{2}\d$/.test(productCodeInput.value.trim());

    const quantityVal = quantityInput.value.trim();
    const quantityValid = quantityVal !== '' && Number.isInteger(Number(quantityVal)) && Number(quantityVal) > 0;

    // group checks
    const checkedComplaints = complaintsGroup.querySelectorAll('input[type="checkbox"]:checked');
    const complaintsGroupValid = checkedComplaints.length > 0;

    const selectedSolution = solutionsGroup.querySelector('input[type="radio"]:checked');
    const solutionsGroupValid = selectedSolution !== null;

    // conditional fields
    const complaintDescriptionValid = !otherComplaint.checked || complaintDescription.value.length >= 20;
    const solutionDescriptionValid = !otherSolution.checked || solutionDescription.value.length >= 20;

    return {
      'full-name': fullNameValid,
      'email': emailValid,
      'order-no': orderNoValid,
      'product-code': productCodeValid,
      'quantity': quantityValid,
      'complaints-group': complaintsGroupValid,
      'complaint-description': complaintDescriptionValid,
      'solutions-group': solutionsGroupValid,
      'solution-description': solutionDescriptionValid
    };
  }

  // ---------- isValid ----------
  function isValid(validationObject) {
    return Object.values(validationObject).every(Boolean);
  }

  // ---------- border helpers ----------
  function setBorderColor(element, isValid) {
    if (!element) return;
    element.style.borderColor = isValid ? 'green' : 'red';
    if (element.tagName === 'FIELDSET' || element.id === 'complaints-group' || element.id === 'solutions-group') {
      element.style.borderWidth = '2px';
      element.style.borderStyle = 'solid';
    }
  }

  function updateFieldBorder(fieldId) {
    const result = validateForm();
    const isValidField = result[fieldId];

    switch (fieldId) {
      case 'full-name':
        setBorderColor(fullNameInput, isValidField);
        break;
      case 'email':
        setBorderColor(emailInput, isValidField);
        break;
      case 'order-no':
        setBorderColor(orderNoInput, isValidField);
        break;
      case 'product-code':
        setBorderColor(productCodeInput, isValidField);
        break;
      case 'quantity':
        setBorderColor(quantityInput, isValidField);
        break;
      case 'complaints-group':
        setBorderColor(complaintsGroup, isValidField);
        if (otherComplaint.checked) {
          setBorderColor(complaintDescription, complaintDescription.value.length >= 20);
        }
        break;
      case 'solutions-group':
        setBorderColor(solutionsGroup, isValidField);
        if (otherSolution.checked) {
          setBorderColor(solutionDescription, solutionDescription.value.length >= 20);
        }
        break;
      case 'complaint-description':
        if (otherComplaint.checked) {
          setBorderColor(complaintDescription, isValidField);
        }
        break;
      case 'solution-description':
        if (otherSolution.checked) {
          setBorderColor(solutionDescription, isValidField);
        }
        break;
      default:
        break;
    }
  }

  // ---------- EVENT LISTENERS ----------
  const textInputs = [fullNameInput, emailInput, orderNoInput, productCodeInput, quantityInput];
  textInputs.forEach(input => {
    input.addEventListener('change', () => {
      updateFieldBorder(input.id);
    });
  });

  complaintsGroup.addEventListener('change', () => {
    const checked = complaintsGroup.querySelectorAll('input[type="checkbox"]:checked');
    setBorderColor(complaintsGroup, checked.length > 0);

    if (otherComplaint.checked) {
      setBorderColor(complaintDescription, complaintDescription.value.length >= 20);
    } else {
      complaintDescription.style.borderColor = '#bcccdc';
    }
  });

  solutionsGroup.addEventListener('change', () => {
    const selected = solutionsGroup.querySelector('input[type="radio"]:checked');
    setBorderColor(solutionsGroup, selected !== null);

    if (otherSolution.checked) {
      setBorderColor(solutionDescription, solutionDescription.value.length >= 20);
    } else {
      solutionDescription.style.borderColor = '#bcccdc';
    }
  });

  complaintDescription.addEventListener('change', () => {
    if (otherComplaint.checked) {
      setBorderColor(complaintDescription, complaintDescription.value.length >= 20);
    } else {
      complaintDescription.style.borderColor = '#bcccdc';
    }
  });

  solutionDescription.addEventListener('change', () => {
    if (otherSolution.checked) {
      setBorderColor(solutionDescription, solutionDescription.value.length >= 20);
    } else {
      solutionDescription.style.borderColor = '#bcccdc';
    }
  });

  otherComplaint.addEventListener('change', () => {
    if (otherComplaint.checked) {
      setBorderColor(complaintDescription, complaintDescription.value.length >= 20);
    } else {
      complaintDescription.style.borderColor = '#bcccdc';
    }
  });

  otherSolution.addEventListener('change', () => {
    if (otherSolution.checked) {
      setBorderColor(solutionDescription, solutionDescription.value.length >= 20);
    } else {
      solutionDescription.style.borderColor = '#bcccdc';
    }
  });

  // ---------- Form Submission ----------
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const validationResult = validateForm();

    if (!isValid(validationResult)) {
      if (!validationResult['full-name']) setBorderColor(fullNameInput, false);
      if (!validationResult['email']) setBorderColor(emailInput, false);
      if (!validationResult['order-no']) setBorderColor(orderNoInput, false);
      if (!validationResult['product-code']) setBorderColor(productCodeInput, false);
      if (!validationResult['quantity']) setBorderColor(quantityInput, false);

      if (!validationResult['complaints-group']) {
        setBorderColor(complaintsGroup, false);
      }
      if (!validationResult['solutions-group']) {
        setBorderColor(solutionsGroup, false);
      }

      if (!validationResult['complaint-description']) {
        setBorderColor(complaintDescription, false);
      }
      if (!validationResult['solution-description']) {
        setBorderColor(solutionDescription, false);
      }

      messageBox.textContent = 'Please fix the highlighted fields.';
      messageBox.style.color = '#c0392b';
    } else {
      messageBox.textContent = '✓ Form is valid! (Demo – no submission)';
      messageBox.style.color = '#1e6b3b';
    }
  });

  // Clear button resets everything
  clearBtn.addEventListener('click', () => {
    form.reset();
    const allInputs = [fullNameInput, emailInput, orderNoInput, productCodeInput, quantityInput,
      complaintDescription, solutionDescription, complaintsGroup, solutionsGroup];
    allInputs.forEach(el => {
      if (el) el.style.borderColor = '#bcccdc';
    });
    complaintsGroup.style.borderColor = '#d9e2ec';
    solutionsGroup.style.borderColor = '#d9e2ec';
    messageBox.textContent = '';
  });

  // Expose to window for testing
  window.validateForm = validateForm;
  window.isValid = isValid;
})();