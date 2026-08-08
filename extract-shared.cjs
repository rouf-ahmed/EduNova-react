const fs = require('fs');

const extractShared = (file, isHome = false) => {
    let jsx = fs.readFileSync(file, 'utf8');

    const components = [
        { name: 'Spinner', startMarker: '{/*  Spinner Start  */}', endMarker: '{/*  Spinner End  */}' },
        { name: 'Navbar', startMarker: '{/*  Navbar Start  */}', endMarker: '{/*  Navbar End  */}' },
        { name: 'Footer', startMarker: '{/*  Footer Start  */}', endMarker: '{/*  Footer End  */}' },
        { name: 'BackToTop', startMarker: '{/*  Back to Top  */}', endMarker: '</a>' } // Back to top is just the anchor tag
    ];

    components.forEach(comp => {
        let startIndex = jsx.indexOf(comp.startMarker);
        let endIndex = jsx.indexOf(comp.endMarker) + comp.endMarker.length;
        
        // Handle BackToTop custom end marker
        if (comp.name === 'BackToTop' && startIndex !== -1) {
            endIndex = jsx.indexOf('</a>', startIndex) + 4;
        }

        if (startIndex !== -1 && endIndex > startIndex) {
            const body = jsx.slice(startIndex, endIndex);
            
            // Only create the component file from Home.jsx to ensure single source of truth
            if (isHome) {
                const compStr = `import React from 'react';\nimport { Link } from 'react-router-dom';\n\nconst ${comp.name} = () => {\n    return (\n        <>\n            ${body}\n        </>\n    );\n};\n\nexport default ${comp.name};`;
                
                // For Navbar/Footer, replace <a href="about.html"> with <Link to="/about">
                let processedCompStr = compStr.replace(/<a href="index\.html"/g, '<Link to="/"');
                processedCompStr = processedCompStr.replace(/<a href="about\.html"/g, '<Link to="/about"');
                processedCompStr = processedCompStr.replace(/<a href="courses\.html"/g, '<Link to="/courses"');
                processedCompStr = processedCompStr.replace(/<a href="contact\.html"/g, '<Link to="/contact"');
                processedCompStr = processedCompStr.replace(/<\/a>/g, (match, offset, str) => {
                    // Check if this closing tag belongs to a <Link>
                    const before = str.substring(0, offset);
                    const lastOpenA = before.lastIndexOf('<a ');
                    const lastOpenLink = before.lastIndexOf('<Link ');
                    if (lastOpenLink > lastOpenA) {
                        return '</Link>';
                    }
                    return '</a>';
                });

                fs.writeFileSync(`src/components/${comp.name}.jsx`, processedCompStr);
            }

            // Replace in current file
            jsx = jsx.slice(0, startIndex) + `<${comp.name} />` + jsx.slice(endIndex);
        }
    });

    fs.writeFileSync(file, jsx);
    console.log(`Processed ${file}`);
};

extractShared('src/pages/Home.jsx', true);
extractShared('src/pages/About.jsx', false);
extractShared('src/pages/Courses.jsx', false);
extractShared('src/pages/Contact.jsx', false);



extractShared('src/pages/Team.jsx', false);
extractShared('src/pages/Testimonial.jsx', false);
