// Appended for Homepage
document.addEventListener('DOMContentLoaded', () => {
    console.log("Cris Works Homepage Loaded");
    // Add smooth scrolling or intersection observers here
});

// Appended for About Page
// Placeholder for future animation logic (e.g., ScrollReveal)
console.log("About page loaded");

// Appended for Products Page
document.getElementById('inquiryForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your inquiry has been submitted successfully.');
    bootstrap.Offcanvas.getInstance(document.getElementById('inquiryOffcanvas')).hide();
});

// Appended for Gallery Page
document.querySelectorAll('.gallery-card').forEach(card => {
    card.addEventListener('click', () => {
        // Simple placeholder for Lightbox logic
        alert('Displaying high-resolution image preview');
    });
});

document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', function() {
        document.querySelector('[data-filter].active').classList.remove('active');
        this.classList.add('active');
        // Logic to filter .gallery-item elements would go here
    });
});

// Appended for FAQ Page
// Accordion is handled by Bootstrap JS
console.log("FAQ page initialized");

// Appended for Inquiry Page
document.getElementById('inquiryMainForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry. We will get back to you shortly.');
    e.target.reset();
});

// Appended for Contact Page
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent! We will respond as soon as possible.');
    e.target.reset();
});