// Character counter
document.getElementById('message').addEventListener('input', function() {
  document.getElementById('charCount').textContent = this.value.length;
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  const successMessage = document.getElementById('successMessage');
  const successEmail = document.getElementById('successEmail');
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  
  // Validate inputs
  if (!name) {
    alert('Please enter your name');
    return;
  }
  
  if (!email) {
    alert('Please enter your email address');
    return;
  }
  
  // Email validation - must contain @ and a proper domain
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address (e.g., example@gmail.com)');
    return;
  }
  
  if (!subject) {
    alert('Please enter a subject');
    return;
  }
  
  if (!message) {
    alert('Please enter your message');
    return;
  }
  
  if (message.length > 1000) {
    alert('Message must be 1000 characters or less');
    return;
  }
  
  // Show sending state
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  
  // Simulate sending with a delay
  setTimeout(() => {
    // Show success message banner
    successEmail.textContent = 'We\'ll get back to you soon at ' + email;
    successMessage.style.display = 'block';
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Reset form
    document.getElementById('contactForm').reset();
    document.getElementById('charCount').textContent = '0';
    submitBtn.textContent = 'Message sent! ✓';
    
    // Reset button after 3 seconds
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 2000);
    }, 3000);
  }, 1000);
});
