const fs = require('fs');
const files = ['src/pages/Home.jsx', 'src/pages/About.jsx', 'src/pages/Courses.jsx', 'src/pages/Contact.jsx', 'src/pages/Team.jsx', 'src/pages/Testimonial.jsx'];

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        content = content.replace(/<img([^>]*)alt="categories"\s*\/>\s*<\/i>/g, '<img$1alt="categories" />');
        
        // Also check for any other closing tags that might be stranded
        // Actually, there's another JSX error: Expected corresponding closing tag for JSX fragment.
        // That happens if a tag isn't closed.
        fs.writeFileSync(file, content);
        console.log('Fixed syntax in ' + file);
    }
});
