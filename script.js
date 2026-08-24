document.addEventListener('DOMContentLoaded', () => {
  const scrollTopButton = document.querySelector('.scroll-top');

  if (scrollTopButton) {
    const toggleVisibility = () => {
      if (window.scrollY > 250) {
        scrollTopButton.classList.add('visible');
      } else {
        scrollTopButton.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    scrollTopButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    const status = contactForm.querySelector('.form-status');

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const name = (formData.get('name') || '').toString().trim();
      const email = (formData.get('email') || '').toString().trim();
      const message = (formData.get('message') || '').toString().trim();

      if (!name || !email || !message) {
        status.textContent = 'Please fill in all required fields.';
        status.style.color = '#b42318';
        return;
      }

      const submitButton = contactForm.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      status.textContent = 'Sending your message...';
      status.style.color = '#5b6472';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
          throw new Error('Message submission failed');
        }

        status.textContent = 'Your message has been sent. Thank you for contacting us!';
        status.style.color = '#0d7b5f';
        contactForm.reset();
      } catch (error) {
        status.textContent = 'We could not send your message. Please email us directly.';
        status.style.color = '#b42318';
      } finally {
        submitButton.disabled = false;
      }
    });
  }
});
