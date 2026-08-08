const fs = require('fs');
const files = ['src/pages/Home.jsx', 'src/pages/About.jsx', 'src/pages/Courses.jsx', 'src/pages/Contact.jsx', 'src/pages/Team.jsx', 'src/pages/Testimonial.jsx'];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Fix video attributes for React
    content = content.replace(/autoplay/g, 'autoPlay');
    content = content.replace(/playsinline/g, 'playsInline');
    
    // Fix video sources
    content = content.replace(/src="videos\//g, 'src="/Videos/');
    content = content.replace(/src="\.\.\/Videos\//g, 'src="/Videos/');
    
    fs.writeFileSync(file, content);
    console.log('Fixed videos in ' + file);
});
