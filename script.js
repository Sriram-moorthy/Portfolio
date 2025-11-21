
document.addEventListener('DOMContentLoaded', function(){
  // Mailto fallback handler
  document.querySelectorAll('a.mail-button[href^="mailto:"]').forEach(function(a){
    a.addEventListener('click', function(e){
      setTimeout(function(){
        try { window.location.href = a.href; } catch (err) { /* ignore */ }
      }, 150);
    });
  });

  // Mobile menu handling
  const hamburger = document.querySelector('.hamburger');
  const rightSection = document.querySelector('.right-section');
  let menuOpen = false;

  function toggleMenu(force = null) {
    menuOpen = force !== null ? force : !menuOpen;
    rightSection.classList.toggle('active', menuOpen);
    hamburger.setAttribute('aria-expanded', menuOpen);
  }

  // Nav active-state handling
  const navSelector = '.home-button, .about-button, .projects-button, .process-button, .contact-button';
  const navLinks = Array.from(document.querySelectorAll(navSelector));

  function setActive(el){
    navLinks.forEach(l => l.classList.remove('active'));
    if(el) el.classList.add('active');
  }

  // Handle navigation click events
  navLinks.forEach(link => {
    link.addEventListener('click', function(e){
      setActive(this);
      if (window.innerWidth <= 768) {
        toggleMenu(false); // Close menu on mobile when link is clicked
      }
    });
  });

  // Toggle menu on hamburger click
  if(hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (menuOpen && !rightSection.contains(e.target)) {
        toggleMenu(false);
      }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuOpen) {
        toggleMenu(false);
      }
    });
  }

  // Set initial active state based on URL hash
  if(location.hash){
    const match = document.querySelector(`a[href="${location.hash}"]`);
    if(match) setActive(match);
  }

  // Handle window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && menuOpen) {
      toggleMenu(false);
    }
  });


	if(location.hash){
		const match = document.querySelector(`a[href="${location.hash}"]`);
		if(match) setActive(match);
	}

	// Scrollspy: observe sections and update active nav link based on visible section
	const sections = Array.from(document.querySelectorAll('section[id]'));

	function activateForSectionId(id){
		const link = document.querySelector(`a[href="#${id}"]`);
		if(link) setActive(link);
	}

	if('IntersectionObserver' in window){
		const observer = new IntersectionObserver((entries) => {
			// choose the entry with the largest intersectionRatio that is intersecting
			let visible = entries.filter(e => e.isIntersecting);
			if(visible.length){
				visible.sort((a,b) => b.intersectionRatio - a.intersectionRatio);
				const topEntry = visible[0];
				activateForSectionId(topEntry.target.id);
			}
		}, { root: null, rootMargin: '-30% 0px -40% 0px', threshold: [0.15, 0.3, 0.5] });

		sections.forEach(s => observer.observe(s));
	} else {
		// fallback: on scroll, find the section that covers the middle of the viewport
		const check = () => {
			const mid = window.innerHeight * 0.4;
			for(const s of sections){
				const r = s.getBoundingClientRect();
				if(r.top <= mid && r.bottom >= mid){
					activateForSectionId(s.id);
					return;
				}
			}
		};
		window.addEventListener('scroll', check, { passive: true });
		// run once to set initial state
		check();
	}
});


