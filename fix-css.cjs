const fs = require('fs');

const classesToPrefix = [
  'back-to-top', 'notes-badge', 'notes-title', 'notes-subtitle', 'note-card', 'note-video', 'note-video-media', 'note-top', 'icon-box', 'icon-blue', 'icon-cyan', 'icon-purple', 'icon-orange', 'premium-badge', 'free-badge', 'note-title', 'note-desc', 'note-btn', 'header-carousel', 'page-header', 'page-header-inner', 'section-title', 'service-item', 'course-item', 'category', 'team-item', 'testimonial-carousel', 'testimonial-text', 'footer', 'copyright', 'footer-menu', 'feature-card', 'contact-form-card', 'input-group-icon', 'input-group-icon-left', 'contact-info-list', 'contact-info-item', 'contact-info-icon', 'contact-info-body', 'contact-info-title', 'contact-info-text', 'contact-info-sub', 'newsletter-compact', 'newsletter-compact-title', 'newsletter-compact-desc', 'newsletter-compact-form', 'newsletter-compact-input', 'newsletter-compact-btn', 'contact-section-row', 'footer-container', 'footer-grid', 'footer-logo', 'footer-logo-img', 'footer-logo-text', 'footer-brand-edu', 'footer-brand-nova', 'footer-description', 'footer-heading', 'footer-links', 'footer-link', 'footer-link-text', 'footer-link-underline', 'footer-contact-list', 'footer-contact-item', 'footer-contact-icon', 'social-links', 'footer-bottom', 'footer-divider', 'footer-bottom-content', 'footer-copyright', 'footer-bottom-links', 'footer-bottom-link', 'footer-bottom-separator', 'footer-brand', 'btn-social'
];
// Sort longest first to avoid partial matches
classesToPrefix.sort((a, b) => b.length - a.length);

let css = fs.readFileSync('../E-Learning-Website-HTML-CSS/css/style.css', 'utf8');

classesToPrefix.forEach(cls => {
    // We only want to replace class definitions in CSS.
    // CSS classes start with a dot. So we look for \.cls
    const regex = new RegExp(`\\\.(${cls})\\b`, 'g');
    css = css.replace(regex, '.edunova-$1');
});

// Also fix image paths from relative to absolute for Vite
css = css.replace(/\.\.\/img\//g, '/img/');

fs.writeFileSync('src/styles/style.css', css);
console.log('Fixed style.css perfectly!');
