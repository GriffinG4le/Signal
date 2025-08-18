// Enhanced scroll reveal with fade-in animations
const revealOnScroll = () => {
    const elements = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    elements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        const threshold = windowHeight * 0.85;
        
        if (rect.top < threshold) {
            // Add staggered delay for better visual effect
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 100);
        }
    });
};

// Throttle scroll events for better performance
let ticking = false;
const handleScroll = () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            revealOnScroll();
            ticking = false;
        });
        ticking = true;
    }
};

window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('load', revealOnScroll);
window.addEventListener('resize', revealOnScroll);

// Email form handling
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('emailForm');
    const messageDiv = document.getElementById('message');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const submitBtn = form.querySelector('button[type="submit"]');
        
        // Disable form during submission
        submitBtn.disabled = true;
        submitBtn.textContent = 'Joining...';
        messageDiv.textContent = '';
        messageDiv.className = 'message';
        
        try {
            const response = await fetch('/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email })
            });
            
            const data = await response.json();
            
            if (data.success) {
                messageDiv.textContent = 'Thanks! You\'re on the waitlist.';
                messageDiv.className = 'message success';
                form.reset();
            } else {
                messageDiv.textContent = data.error || 'Something went wrong. Please try again.';
                messageDiv.className = 'message error';
            }
        } catch (error) {
            messageDiv.textContent = 'Network error. Please try again.';
            messageDiv.className = 'message error';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Join the Waitlist';
        }
    });
});


