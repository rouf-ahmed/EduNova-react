const fs = require('fs');

const rawJsx = fs.readFileSync('src/components/raw_jsx.jsx', 'utf8');

// We will split the rawJsx by recognizing the main outer tags for each section.
const extractComponent = (name, startString, endString) => {
  const startIndex = rawJsx.indexOf(startString);
  if (startIndex === -1) {
    console.warn(`Could not find ${name}`);
    return;
  }
  let endIndex = rawJsx.indexOf(endString, startIndex);
  if (endIndex === -1) {
      endIndex = rawJsx.length;
  } else {
      endIndex += endString.length;
  }
  const content = rawJsx.slice(startIndex, endIndex);
  
  const componentContent = `import React from 'react';

const ${name} = () => {
  return (
    <>
${content}
    </>
  );
};

export default ${name};
`;
  fs.writeFileSync(`src/components/${name}.jsx`, componentContent);
  console.log(`Created ${name}.jsx`);
};

extractComponent('Spinner', '<div id="spinner"', '</div>\n    </div>');
extractComponent('Navbar', '<nav className="navbar', '</nav>');
extractComponent('HeroSection', '<div id="hero"', '</div>\n        </div>\n    </div>'); // the carousel section ends with these divs
extractComponent('FeaturesSection', '<div id="features"', '</div>\n        </div>\n    </div>');
extractComponent('AboutSection', '<div id="about"', '</div>\n        </div>\n    </div>');
extractComponent('CategoriesSection', '<div id="categories"', '</div>\n        </div>\n    </div>');
extractComponent('CoursesSection', '<div id="notes"', '</div>\n        </div>\n   </div>');
extractComponent('PremiumPlans', '<div id="premium"', '</div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </section>'); // combines heading and banner-2
extractComponent('Footer', '<div className="container-fluid edunova-footer', '</div>\n    </div>');

// Back to top button
extractComponent('BackToTop', '<a href="#" className="btn btn-lg btn-primary btn-lg-square edunova-back-to-top">', '</a>');

console.log('Components extracted.');
