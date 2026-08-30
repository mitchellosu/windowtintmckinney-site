tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: '#00B6E8',
            primaryDark: '#001F3D',
            navy: '#002B45',
            accent: '#38E1FF'
          },
          fontFamily: {
            sans: ['Montserrat', 'Arial', 'sans-serif']
          },
          boxShadow: {
            soft: '0 4px 24px 0 rgba(0,57,93,0.10)',
            button: '0 2px 8px 0 rgba(0,182,232,0.15)'
          }
        }
      }
    };

// ===== MOBILE MENU TOGGLE =====
    // Function: Toggle mobile navigation menu
    // Triggers: Click on hamburger menu button
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
      });
    });
    
    // ===== FAQ ACCORDION =====
    // Function: Expand/collapse FAQ answers
    // Triggers: Click on FAQ question button
    const faqButtons = document.querySelectorAll('.faq-button');
    
    faqButtons.forEach(button => {
      button.addEventListener('click', () => {
        const content = button.nextElementSibling;
        const icon = button.querySelector('.faq-icon');
        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        
        // Close all other FAQs
        faqButtons.forEach(otherButton => {
          if (otherButton !== button) {
            otherButton.setAttribute('aria-expanded', 'false');
            otherButton.nextElementSibling.style.maxHeight = '0';
            otherButton.querySelector('.faq-icon').style.transform = 'rotate(0deg)';
          }
        });
        
        // Toggle current FAQ
        if (isExpanded) {
          button.setAttribute('aria-expanded', 'false');
          content.style.maxHeight = '0';
          icon.style.transform = 'rotate(0deg)';
        } else {
          button.setAttribute('aria-expanded', 'true');
          content.style.maxHeight = content.scrollHeight + 'px';
          icon.style.transform = 'rotate(180deg)';
        }
      });
    });