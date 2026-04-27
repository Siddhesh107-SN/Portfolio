    /* ── SCROLL REVEAL ────────────────────────────────────── */
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((e, idx) => {
        if (e.isIntersecting) {
          // stagger children of grids
          const delay = e.target.dataset.delay || 0;
          setTimeout(() => e.target.classList.add('visible'), delay);
          reveal.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });

    // Hobby cards — stagger by index
    document.querySelectorAll('.hobby-card').forEach((el, i) => {
      el.dataset.delay = i * 90;
      reveal.observe(el);
    });

    // Timeline items
    document.querySelectorAll('.timeline-item').forEach((el, i) => {
      el.dataset.delay = i * 140;
      reveal.observe(el);
    });

    // Leadership cards
    document.querySelectorAll('.l-card').forEach((el, i) => {
      el.dataset.delay = i * 100;
      reveal.observe(el);
    });

    /* ── SMOOTH SCROLL FOR ANCHOR ─────────────────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
      });
    });

    /* ── NAV BACKGROUND ON SCROLL ────────────────────────── */
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
      nav.style.background = window.scrollY > 40
        ? 'rgba(2,4,8,0.92)'
        : 'rgba(2,4,8,0.6)';
    }, { passive: true });

    /* ── RANDOM ELEMENT BLINK ────────────────────────────── */
    (function randomBlinker() {
      const selectors = [
        '.hero-title', '.hero-badge', 'em', 
        '.card-icon', '.card-title', '.card-tag', 
        '.section-title span', '.timeline-year', '.timeline-heading',
        '.l-icon'
      ];
      
      const elements = document.querySelectorAll(selectors.join(', '));
      if (elements.length === 0) return;

      function triggerBlink() {
        const el = elements[Math.floor(Math.random() * elements.length)];
        el.classList.add('glitch-blink');
        
        setTimeout(() => {
          el.classList.remove('glitch-blink');
        }, 300);

        const nextTime = Math.random() * 2500 + 500; // Next blink between 0.5s and 3s
        setTimeout(triggerBlink, nextTime);
      }

      setTimeout(triggerBlink, 2000);
    })();

    /* ── CINEMATIC TEXT REVEAL ────────────────────────────── */
    (function initCinematicText() {
      const titles = document.querySelectorAll('.hero-title');
      titles.forEach(title => {
        const text = title.innerHTML;
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = text;
        
        let newHtml = '';
        let charIndex = 0;
        
        function processNode(node) {
          if (node.nodeType === Node.TEXT_NODE) {
            const words = node.textContent.split(/(\s+)/);
            words.forEach(word => {
              if (word.trim().length === 0) {
                newHtml += word; // Keep spaces
                return;
              }
              newHtml += '<span class="cinematic-word">';
              for (let i = 0; i < word.length; i++) {
                newHtml += `<span class="cinematic-letter" style="animation-delay: ${charIndex * 0.04}s">${word[i]}</span>`;
                charIndex++;
              }
              newHtml += '</span>';
            });
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            if (node.tagName === 'BR') {
              newHtml += '<br/>';
            } else {
              newHtml += `<${node.tagName.toLowerCase()}>`;
              node.childNodes.forEach(processNode);
              newHtml += `</${node.tagName.toLowerCase()}>`;
            }
          }
        }
        
        tempDiv.childNodes.forEach(processNode);
        
        title.innerHTML = newHtml;
        title.classList.add('cinematic-text');
        
        const totalDuration = (charIndex * 0.04) * 1000 + 800; 
        setTimeout(() => {
          title.classList.add('glow-active');
        }, totalDuration);
      });
    })();

    /* ── DELAYED VIDEO PLAYBACK ─────────────────────────── */
    window.addEventListener('load', () => {
      const bgVideo = document.querySelector('.video-bg video');
      if (bgVideo) {
        setTimeout(() => {
          bgVideo.play().catch(err => console.log("Auto-play blocked:", err));
        }, 800); // 0.8s delay
      }
    });
