const fs = require('fs');
let jsx = fs.readFileSync('src/pages/LandingPageRaw.jsx', 'utf8');

const componentsToExtract = [
    { name: 'Spinner', startMarker: '{/*  Spinner Start  */}', endMarker: '{/*  Spinner End  */}' },
    { name: 'Navbar', startMarker: '{/*  Navbar Start  */}', endMarker: '{/*  Navbar End  */}' },
    { name: 'HeroSection', startMarker: '{/*  Carousel Start  */}', endMarker: '{/*  Carousel End  */}' },
    { name: 'FeaturesSection', startMarker: '{/*  Service Start  */}', endMarker: '{/*  Service End  */}' },
    { name: 'AboutSection', startMarker: '{/*  About Start  */}', endMarker: '{/*  About End  */}' },
    { name: 'Banner1', startMarker: '{/*  Banner-1 Start  */}', endMarker: '{/*  Banner-1 End  */}' },
    { name: 'CategoriesSection', startMarker: '{/*  Categories Start  */}', endMarker: '{/*  Categories End  */}' },
    { name: 'CoursesSection', startMarker: '{/*  Courses Start  */}', endMarker: '{/*  Courses End  */}' },
    { name: 'PremiumPlans', startMarker: '{/*  Premium Plans Heading Start  */}', endMarker: '{/*  Banner-2 End  */}' },
    { name: 'Footer', startMarker: '{/*  Footer Start  */}', endMarker: '{/*  Footer End  */}' }
];

componentsToExtract.forEach(comp => {
    const startIndex = jsx.indexOf(comp.startMarker);
    const endIndex = jsx.indexOf(comp.endMarker) + comp.endMarker.length;
    
    if (startIndex !== -1 && jsx.indexOf(comp.endMarker) !== -1) {
        const componentBody = jsx.slice(startIndex, endIndex);
        
        // Remove from LandingPageRaw and replace with component
        jsx = jsx.slice(0, startIndex) + `<${comp.name} />` + jsx.slice(endIndex);

        const compStr = `import React from 'react';\n\nconst ${comp.name} = () => {\n    return (\n        <>\n            ${componentBody}\n        </>\n    );\n};\n\nexport default ${comp.name};`;
        fs.writeFileSync('src/components/' + comp.name + '.jsx', compStr);
        console.log('Extracted ' + comp.name);
    } else {
        console.log('Failed to extract ' + comp.name);
    }
});

// Update imports
const imports = componentsToExtract.map(c => `import ${c.name} from '../components/${c.name}';`).join('\n');
jsx = jsx.replace("export default function LandingPageRaw", imports + "\n\nexport default function LandingPageRaw");
fs.writeFileSync('src/pages/LandingPage.jsx', jsx);
console.log('Updated LandingPage.jsx');
