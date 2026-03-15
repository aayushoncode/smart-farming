const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;
  if (content.includes('../../context')) {
    content = content.replace(/\.\.\/\.\.\/context/g, '../context');
    changed = true;
  }
  if (content.includes('../../data')) {
    content = content.replace(/\.\.\/\.\.\/data/g, '../data');
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(filePath, content);
  }
});
console.log('Checked files and fixed imports where necessary.');
