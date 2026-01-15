/**
 * Form Handler Module
 * Handles contact form submission and validation
 */

class FormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.formStatus = document.getElementById('formStatus');
        
        this.init();
    }
    
    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
        
        // Add real-time validation
        this.addRealTimeValidation();
    }
    
    addRealTimeValidation() {
        const nameInput = this.form.querySelector('input[name="name"]');
        const contactInput = this.form.querySelector('input[name="contact"]');
        
        if (nameInput) {
            nameInput.addEventListener('blur', () => this.validateName());
            nameInput.addEventListener('input', () => this.clearError('name'));
        }
        
        if (contactInput) {
            contactInput.addEventListener('blur', () => this.validateContact());
            contactInput.addEventListener('input', () => this.clearError('contact'));
        }
    }
    
    validateName() {
        // Use querySelector to get the input element with name="name" within the form
        const nameInput = this.form.querySelector('input[name="name"]');
        const nameError = document.getElementById('nameError');
        
        // Check if element exists
        if (!nameInput) {
            console.error('Form element with name="name" not found');
            return false;
        }
        
        // Check if value property exists
        if (nameInput.value === undefined || nameInput.value === null) {
            console.error('Form element "name" has no value property');
            return false;
        }
        
        const value = nameInput.value.trim();
        
        if (value.length < 2) {
            this.showError('name', window.languageSwitcher?.getCurrentLanguage() === 'en' 
                ? 'Name must be at least 2 characters' 
                : 'Имя должно содержать минимум 2 символа');
            return false;
        }
        
        if (value.length > 100) {
            this.showError('name', window.languageSwitcher?.getCurrentLanguage() === 'en' 
                ? 'Name must be less than 100 characters' 
                : 'Имя должно содержать менее 100 символов');
            return false;
        }
        
        this.clearError('name');
        return true;
    }
    
    validateContact() {
        // Use querySelector to get the input element with name="contact" within the form
        const contactInput = this.form.querySelector('input[name="contact"]');
        const contactError = document.getElementById('contactError');
        
        // Check if element exists
        if (!contactInput) {
            console.error('Form element with name="contact" not found');
            return false;
        }
        
        // Check if value property exists
        if (contactInput.value === undefined || contactInput.value === null) {
            console.error('Form element "contact" has no value property');
            console.error('[DEBUG] Element returned:', contactInput);
            console.error('[DEBUG] Element tagName:', contactInput.tagName);
            return false;
        }
        
        const value = contactInput.value.trim();
        
        if (value.length < 5) {
            this.showError('contact', window.languageSwitcher?.getCurrentLanguage() === 'en' 
                ? 'Contact must be at least 5 characters' 
                : 'Контакт должен содержать минимум 5 символов');
            return false;
        }
        
        // Validate email or phone
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        
        if (!emailRegex.test(value) && !phoneRegex.test(value)) {
            this.showError('contact', window.languageSwitcher?.getCurrentLanguage() === 'en' 
                ? 'Please enter a valid email or phone number' 
                : 'Пожалуйста, введите корректный email или телефон');
            return false;
        }
        
        this.clearError('contact');
        return true;
    }
    
    showError(field, message) {
        const errorElement = document.getElementById(`${field}Error`);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
    
    clearError(field) {
        const errorElement = document.getElementById(`${field}Error`);
        if (errorElement) {
            errorElement.textContent = '';
        }
    }
    
    async handleSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = this.validateName();
        const isContactValid = this.validateContact();
        
        if (!isNameValid || !isContactValid) {
            return;
        }
        
        // Get form data
        const formData = new FormData(this.form);
        const data = {
            name: formData.get('name'),
            contact: formData.get('contact'),
            message: formData.get('message') || ''
        };
        
        // Show loading state
        this.setLoading(true);
        
        try {
            // Send data to backend
            const response = await fetch('/api/lead', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok && result.success) {
                // Show success message
                this.showStatus('success', window.languageSwitcher?.getCurrentLanguage() === 'en' 
                    ? 'Request sent successfully! We will contact you soon.' 
                    : 'Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.');
                
                // Reset form
                this.form.reset();
            } else {
                // Show error message
                this.showStatus('error', result.error || (window.languageSwitcher?.getCurrentLanguage() === 'en' 
                    ? 'An error occurred. Please try again.' 
                    : 'Произошла ошибка. Пожалуйста, попробуйте снова.'));
            }
        } catch (error) {
            console.error('Form submission error:', error);
            
            // Show error message
            this.showStatus('error', window.languageSwitcher?.getCurrentLanguage() === 'en' 
                ? 'Network error. Please check your connection and try again.' 
                : 'Ошибка сети. Пожалуйста, проверьте подключение и попробуйте снова.');
        } finally {
            // Remove loading state
            this.setLoading(false);
        }
    }
    
    setLoading(isLoading) {
        if (this.submitBtn) {
            if (isLoading) {
                this.submitBtn.classList.add('btn--loading');
                this.submitBtn.disabled = true;
            } else {
                this.submitBtn.classList.remove('btn--loading');
                this.submitBtn.disabled = false;
            }
        }
    }
    
    showStatus(type, message) {
        if (this.formStatus) {
            this.formStatus.textContent = message;
            this.formStatus.className = 'contact-form__status';
            this.formStatus.classList.add(`contact-form__status--${type}`);
            
            // Hide status after 5 seconds
            setTimeout(() => {
                this.formStatus.style.display = 'none';
            }, 5000);
        }
    }
}

// Initialize form handler when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.formHandler = new FormHandler();
});
