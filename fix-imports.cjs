const fs = require('fs');
const files = ['src/pages/Home.jsx', 'src/pages/About.jsx', 'src/pages/Courses.jsx', 'src/pages/Contact.jsx', 'src/pages/Team.jsx', 'src/pages/Testimonial.jsx'];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    if (!content.includes('import BackToTop')) {
        content = content.replace('import Spinner from \'../components/Spinner\';', 'import Spinner from \'../components/Spinner\';\nimport BackToTop from \'../components/BackToTop\';');
        fs.writeFileSync(file, content);
        console.log('Added BackToTop import to ' + file);
    }
});
