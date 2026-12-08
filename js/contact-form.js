document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  const successMessage = document.getElementById('successMessage');
  const successEmail = document.getElementById('successEmail');
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  
  // Validate inputs
  if (!name || !email) {
    alert('Please fill in all fields');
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
