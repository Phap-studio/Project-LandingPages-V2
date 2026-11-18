/**
 * Minimalist Document Portfolio - Interactions
 * - Dark (Default) & Light mode toggle
 * - Form validation and real submission via FormSubmit AJAX
 * - Smooth anchor scroll navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('ma_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', storedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('ma_theme', next);
    });
  }

  // 2. Contact Form Validation & Submission
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const validateEmail = (email) => {
      return String(email)
        .toLowerCase()
        .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    };

    const toggleError = (input, isError) => {
      const parent = input.closest('.form-group');
      if (isError) {
        parent.classList.add('has-error');
      } else {
        parent.classList.remove('has-error');
      }
    };

    const showFeedback = (type, message) => {
      if (!formFeedback) return;
      formFeedback.classList.remove('error', 'success');
      formFeedback.classList.add(type);
      formFeedback.textContent = message;
      if (type === 'success') {
        setTimeout(() => {
          formFeedback.classList.remove('success');
          formFeedback.textContent = '';
        }, 7000);
      }
    };

    // Cấu hình EmailJS chính xác theo template của bạn
    const EMAILJS_SERVICE_ID = 'service_upc63oj';
    const EMAILJS_TEMPLATE_ID = 'template_xkfjnm5';
    const EMAILJS_PUBLIC_KEY = 'jJdb-zEIN9rQr63mU';

    if (window.emailjs) {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    [nameInput, emailInput, messageInput].forEach(inp => {
      if (inp) {
        inp.addEventListener('input', () => toggleError(inp, false));
      }
    });

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      let hasError = false;
      if (!nameInput.value.trim()) { toggleError(nameInput, true); hasError = true; }
      if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) { toggleError(emailInput, true); hasError = true; }
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) { toggleError(messageInput, true); hasError = true; }
      
      if (hasError) {
        showFeedback('error', 'Vui lòng kiểm tra lại các trường thông tin.');
        return;
      }

      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      showFeedback('', '');

      // Tham số khớp chính xác với template EmailJS
      const templateParams = {
        email: 'vuongphap0990@gmail.com',
        from_name: nameInput.value.trim(),
        from_email: emailInput.value.trim(),
        rating: '5/5',
        message: messageInput.value.trim()
      };

      try {
        if (!window.emailjs) {
          throw new Error('EmailJS SDK chưa sẵn sàng');
        }

        const response = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
        console.log('Gửi email thành công:', response);
        
        contactForm.reset();
        showFeedback('success', '✓ Tin nhắn đã được gửi thành công về Gmail vuongphap0990@gmail.com!');
      } catch (error) {
        console.error('Lỗi khi gửi email:', error);
        showFeedback('error', 'Có lỗi xảy ra: ' + (error.text || error.message || 'Vui lòng thử lại'));
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }
});
