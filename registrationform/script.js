
        const form = document.getElementById('registrationForm');
        const progressFill = document.getElementById('progressFill');
        const successMessage = document.getElementById('successMessage');

        // Update progress bar based on filled fields
        function updateProgress() {
            const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="date"], select, textarea');
            const filledFields = Array.from(inputs).filter(input => input.value.trim() !== '').length;
            const progress = (filledFields / inputs.length) * 100;
            progressFill.style.width = progress + '%';
        }

        // Validation rules
        const validators = {
            name: (value) => value.trim().length >= 3 || 'Name must be at least 3 characters',
            email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Please enter a valid email',
            phone: (value) => /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/.test(value) || 'Please enter a valid phone number',
            course: (value) => value !== '' || 'Please select a course',
            address: (value) => value.trim().length >= 10 || 'Please provide a complete address',
            dob: (value) => value !== '' || 'Please select your date of birth',
            gender: (value) => value !== '' || 'Please select your gender',
            terms: (checked) => checked || 'You must agree to the terms'
        };

        // Validate single field
        function validateField(field) {
            const value = field.type === 'checkbox' ? field.checked : field.value;
            const validator = validators[field.name];
            const errorElement = document.getElementById(field.name + 'Error');

            if (validator) {
                const result = validator(value);
                const isValid = result === true;

                if (!isValid) {
                    field.classList.add('error');
                    if (errorElement) errorElement.textContent = result;
                } else {
                    field.classList.remove('error');
                    if (errorElement) errorElement.textContent = '';
                }

                return isValid;
            }

            return true;
        }

        // Real-time validation
        form.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('change', () => {
                validateField(field);
                updateProgress();
            });
            field.addEventListener('input', updateProgress);
        });

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const fields = form.querySelectorAll('input, select, textarea');
            let isValid = true;

            fields.forEach(field => {
                if (!validateField(field)) {
                    isValid = false;
                }
            });

            if (isValid) {
                // Show success message
                form.style.display = 'none';
                successMessage.style.display = 'block';

                // Log form data
                console.log('Form submitted successfully:', {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    gender: document.querySelector('input[name="gender"]:checked')?.value,
                    course: document.getElementById('course').value,
                    address: document.getElementById('address').value,
                    dob: document.getElementById('dob').value,
                });
            } else {
                alert('Please fix the errors in the form');
            }
        });

        // Reset form
        form.addEventListener('reset', () => {
            form.querySelectorAll('input, select, textarea').forEach(field => {
                field.classList.remove('error');
                document.getElementById(field.name + 'Error').textContent = '';
            });
            updateProgress();
        });

        // Initialize progress
        updateProgress();
