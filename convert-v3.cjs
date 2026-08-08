const fs = require('fs');

const classesToPrefix = [
  'back-to-top', 'notes-badge', 'notes-title', 'notes-subtitle', 'note-card', 'note-video', 'note-video-media', 'note-top', 'icon-box', 'icon-blue', 'icon-cyan', 'icon-purple', 'icon-orange', 'premium-badge', 'free-badge', 'note-title', 'note-desc', 'note-btn', 'header-carousel', 'page-header', 'page-header-inner', 'section-title', 'service-item', 'course-item', 'category', 'team-item', 'testimonial-carousel', 'testimonial-text', 'footer', 'copyright', 'footer-menu', 'feature-card', 'contact-form-card', 'input-group-icon', 'input-group-icon-left', 'contact-info-list', 'contact-info-item', 'contact-info-icon', 'contact-info-body', 'contact-info-title', 'contact-info-text', 'contact-info-sub', 'newsletter-compact', 'newsletter-compact-title', 'newsletter-compact-desc', 'newsletter-compact-form', 'newsletter-compact-input', 'newsletter-compact-btn', 'contact-section-row', 'footer-container', 'footer-grid', 'footer-logo', 'footer-logo-img', 'footer-logo-text', 'footer-brand-edu', 'footer-brand-nova', 'footer-description', 'footer-heading', 'footer-links', 'footer-link', 'footer-link-text', 'footer-link-underline', 'footer-contact-list', 'footer-contact-item', 'footer-contact-icon', 'social-links', 'footer-bottom', 'footer-divider', 'footer-bottom-content', 'footer-copyright', 'footer-bottom-links', 'footer-bottom-link', 'footer-bottom-separator', 'footer-brand', 'btn-social'
];
classesToPrefix.sort((a, b) => b.length - a.length);

function convertHtmlToJsx(htmlFile, jsxFile, componentName) {
    let html = fs.readFileSync(htmlFile, 'utf8');

    // Extract body content
    const bodyMatch = html.match(/<body>([\s\S]*?)<script src="https:\/\/code.jquery.com/);
    if (bodyMatch) {
        html = bodyMatch[1];
    } else {
        html = html.replace(/[\s\S]*<body>/, '').replace(/<\/body>[\s\S]*/, '');
        html = html.replace(/<script[\s\S]*?<\/script>/g, '');
    }

    // Convert HTML comments to JSX comments
    html = html.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');

    // Precise prefixing using negative lookbehind to prevent edunova-edunova-
    classesToPrefix.forEach(cls => {
        const regex = new RegExp(`(class=["'][^"']*?)(?<!edunova-)\\b(${cls})\\b`, 'g');
        html = html.replace(regex, '$1edunova-$2');
        html = html.replace(regex, '$1edunova-$2'); // in case multiple matches in same string
        html = html.replace(regex, '$1edunova-$2');
    });

    html = html.replace(/class=/g, 'className=');
    html = html.replace(/for=/g, 'htmlFor=');

    // Close unclosed tags safely
    html = html.replace(/<(img|hr|br|input|source)([^>]*?)(?<!\/)>/gi, '<$1$2 />');

    // Handle styles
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
        if (Object.keys(styles).length === 0) return match;
        const jsxStyles = Object.entries(styles).map(([k, v]) => `${k}: "${v}"`).join(', ');
        return `style={{ ${jsxStyles} }}`;
    });

    const jsxTemplate = `import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';

export default function ${componentName}() {
    return (
        <>
${html}
        </>
    );
}
`;

    fs.writeFileSync(jsxFile, jsxTemplate);
    console.log(`Generated ${jsxFile}`);
}

convertHtmlToJsx('../E-Learning-Website-HTML-CSS/index.html', 'src/pages/Home.jsx', 'Home');
convertHtmlToJsx('../E-Learning-Website-HTML-CSS/about.html', 'src/pages/About.jsx', 'About');
convertHtmlToJsx('../E-Learning-Website-HTML-CSS/courses.html', 'src/pages/Courses.jsx', 'Courses');
convertHtmlToJsx('../E-Learning-Website-HTML-CSS/contact.html', 'src/pages/Contact.jsx', 'Contact');

convertHtmlToJsx('../E-Learning-Website-HTML-CSS/team.html', 'src/pages/Team.jsx', 'Team');
convertHtmlToJsx('../E-Learning-Website-HTML-CSS/testimonial.html', 'src/pages/Testimonial.jsx', 'Testimonial');
