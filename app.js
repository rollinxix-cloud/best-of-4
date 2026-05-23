document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('tournamentForm');
    const feedback = document.getElementById('formFeedback');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Extract registration parameters
        const ign = document.getElementById('username').value.trim();
        const contact = document.getElementById('discord').value.trim();

        // Basic front-end validation
        if (!ign || !contact) {
            showFeedback('Please fill out all required fields.', 'error');
            return;
        }

        // Simulate asynchronous API payload deployment
        try {
            setSubmittingState(true);
            
            // Mock network latency
            await new Promise(resolve => setTimeout(resolve, 1200));
            
            // Production deployment note: Integrate backend webhook here (e.g., Formspree, Netlify Forms, or custom API Node)
            console.log('Registration Payload:', { ign, contact, timestamp: new Date() });
            
            showFeedback('Slot reserved successfully! Join the Facebook group to track brackets.', 'success');
            form.reset();
        } catch (error) {
            showFeedback('An error occurred. Please try again or contact support.', 'error');
        } finally {
            setSubmittingState(false);
        }
    });

    function showFeedback(message, status) {
        feedback.textContent = message;
        feedback.className = `status ${status}`;
        feedback.classList.remove('hidden');
    }

    function setSubmittingState(isSubmitting) {
        const btn = form.querySelector('.btn-submit');
        if (isSubmitting) {
            btn.disabled = true;
            btn.textContent = 'Processing Application...';
            btn.style.opacity = '0.7';
        } else {
            btn.disabled = false;
            btn.textContent = 'Submit Registration';
            btn.style.opacity = '1';
        }
    }
});