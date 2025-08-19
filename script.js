document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Carousel customization
    const carousel = document.querySelector('#servicesCarousel');
    if (carousel) {
        const carouselInstance = new bootstrap.Carousel(carousel, {
            interval: 5000,
            pause: 'hover'
        });
    }

    // Contact form submission handling
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = this.querySelector('input[aria-label="Name"]').value;
            const email = this.querySelector('input[aria-label="Email"]').value;
            const message = this.querySelector('textarea[aria-label="Message"]').value;

            if (name && email && message) {
                alert(`Thank you, ${name}! Your message has been sent. We will get back to you at ${email}.`);
                this.reset();
            } else {
                alert('Please fill out all fields.');
            }
        });
    }

    // WhatsApp icon click handling
    const whatsappIcon = document.querySelector('.whatsapp-icon a');
    if (whatsappIcon) {
        whatsappIcon.addEventListener('click', function (e) {
            e.preventDefault();
            window.open(this.href, '_blank');
        });
    }
});