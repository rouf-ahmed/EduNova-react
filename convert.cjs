const fs = require('fs');

let html = fs.readFileSync('../E-Learning-Website-HTML-CSS/index.html', 'utf8');

const classesToPrefix = [
  'back-to-top', 'notes-badge', 'notes-title', 'notes-subtitle', 'note-card', 'note-video', 'note-video-media', 'note-top', 'icon-box', 'icon-blue', 'icon-cyan', 'icon-purple', 'icon-orange', 'premium-badge', 'free-badge', 'note-title', 'note-desc', 'note-btn', 'header-carousel', 'page-header', 'page-header-inner', 'section-title', 'service-item', 'course-item', 'category', 'team-item', 'testimonial-carousel', 'testimonial-text', 'footer', 'copyright', 'footer-menu', 'feature-card', 'contact-form-card', 'input-group-icon', 'input-group-icon-left', 'contact-info-list', 'contact-info-item', 'contact-info-icon', 'contact-info-body', 'contact-info-title', 'contact-info-text', 'contact-info-sub', 'newsletter-compact', 'newsletter-compact-title', 'newsletter-compact-desc', 'newsletter-compact-form', 'newsletter-compact-input', 'newsletter-compact-btn', 'contact-section-row', 'footer-container', 'footer-grid', 'footer-logo', 'footer-logo-img', 'footer-logo-text', 'footer-brand-edu', 'footer-brand-nova', 'footer-description', 'footer-heading', 'footer-links', 'footer-link', 'footer-link-text', 'footer-link-underline', 'footer-contact-list', 'footer-contact-item', 'footer-contact-icon', 'social-links', 'footer-bottom', 'footer-divider', 'footer-bottom-content', 'footer-copyright', 'footer-bottom-links', 'footer-bottom-link', 'footer-bottom-separator', 'footer-brand', 'btn-social'
];
classesToPrefix.sort((a, b) => b.length - a.length);

const bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/);
if (bodyMatch) {
    html = bodyMatch[1];
}

classesToPrefix.forEach(cls => {
  const regex = new RegExp(`(class=["'][^"']*?)\\b(${cls})\\b`, 'g');
  html = html.replace(regex, '$1edunova-$2');
  html = html.replace(regex, '$1edunova-$2');
  html = html.replace(regex, '$1edunova-$2');
});

html = html.replace(/class=/g, 'className=');
html = html.replace(/for=/g, 'htmlFor=');

html = html.replace(/<(img|hr|br|input|source)([^>]*?)(?<!\/)>/g, '<$1$2 />');

html = html.replace(/style=(["'])(.*?)\1/g, (match, quote, styleString) => {
  if (!styleString.trim()) return match;
  const styles = {};
  styleString.split(';').forEach(pair => {
    let [key, ...value] = pair.split(':');
    if (key && value.length) {
      key = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
      styles[key] = value.join(':').trim().replace(/"/g, "'");
    }
  });
  const jsxStyles = Object.entries(styles).map(([k, v]) => `${k}: "${v}"`).join(', ');
  return `style={{ ${jsxStyles} }}`;
});

html = html.replace(/<!--[\s\S]*?-->/g, '');

fs.writeFileSync('src/components/raw_jsx.jsx', html);
console.log('Conversion completed.');
