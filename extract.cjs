const fs = require('fs');
let jsx = fs.readFileSync('src/pages/LandingPage.jsx', 'utf8');

const componentsToExtract = [
    { name: 'Navbar', start: '<nav className="navbar', end: '</nav>' },
    { name: 'HeroSection', start: '<div id="hero"', end: '</div>\n        </div>\n    </div>' },
    { name: 'FeaturesSection', start: '<div id="features"', end: '</div>\n        </div>\n    </div>' },
    { name: 'AboutSection', start: '<div id="about"', end: '</div>\n        </div>\n    </div>' },
    { name: 'CategoriesSection', start: '<div id="categories"', end: '</div>\n        </div>\n    </div>' },
    { name: 'CoursesSection', start: '<div id="notes"', end: '</div>\n        </div>\n   </div>' },
    { name: 'PremiumPlans', start: '<div id="premium"', end: '</div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </section>' },
    { name: 'Footer', start: '<div className="container-fluid edunova-footer', end: '</div>\n    </div>' },
    { name: 'Spinner', start: '<div id="spinner"', end: '</div>\n    </div>' },
    { name: 'BackToTop', start: '<a href="#" className="btn btn-lg btn-primary btn-lg-square edunova-back-to-top">', end: '</a>' }
];

componentsToExtract.forEach(comp => {
    const startIndex = jsx.indexOf(comp.start);
    if (startIndex !== -1) {
        let endIndex = jsx.indexOf(comp.end, startIndex) + comp.end.length;
        const componentBody = jsx.slice(startIndex, endIndex);
        
        // Remove from LandingPage
        jsx = jsx.slice(0, startIndex) + `<${comp.name} />\n` + jsx.slice(endIndex);

        const compStr = `import React from 'react';

const ${comp.name} = () => {
    return (
        <>
            ${componentBody}
        </>
    );
};

export default ${comp.name};`;

        fs.writeFileSync('src/components/' + comp.name + '.jsx', compStr);
        console.log('Extracted ' + comp.name);
    }
});

const imports = componentsToExtract.map(c => `import ${c.name} from '../components/${c.name}';`).join('\n');
jsx = jsx.replace("import React, { useEffect } from 'react';", "import React, { useEffect } from 'react';\n" + imports);
fs.writeFileSync('src/pages/LandingPage.jsx', jsx);
console.log('Updated LandingPage.jsx');
