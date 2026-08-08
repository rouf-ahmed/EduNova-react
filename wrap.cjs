const fs = require('fs');

let jsx = fs.readFileSync('src/components/raw_jsx.jsx', 'utf8');

const content = `import React, { useEffect } from 'react';
// Include any other necessary imports

const LandingPage = () => {
  useEffect(() => {
    // Initialize WOW.js if available on window
    if (window.WOW) {
      new window.WOW().init();
    }
    
    // Spinner logic
    const spinner = document.getElementById('spinner');
    if (spinner) {
        setTimeout(() => spinner.classList.remove('show'), 1);
    }

    // Video observer logic
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.play().catch(e => console.log('Autoplay prevented:', e));
            } else {
                entry.target.pause();
            }
        });
    }, { threshold: 0.5 });
    
    const videos = document.querySelectorAll('.edunova-note-video-media');
    videos.forEach(video => {
        video.pause();
        observer.observe(video);
    });
    
    return () => {
        videos.forEach(video => observer.unobserve(video));
    };
  }, []);

  return (
    <>
      ${jsx}
    </>
  );
};

export default LandingPage;`;

fs.writeFileSync('src/pages/LandingPage.jsx', content);
console.log('LandingPage.jsx created.');
