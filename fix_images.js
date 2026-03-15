const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function findFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      findFiles(filePath, fileList);
    } else if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const files = findFiles(srcDir);
let changedFiles = 0;

let imageCounter = 1;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // Replace images.unsplash.com URLs
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+\?auto=format&fit=crop&q=80&w=\d+/g, (match) => {
    return `https://picsum.photos/seed/farm${imageCounter++}/600/400`;
  });

  // Specifically for the landing page background image
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-1500382017468-9049fed747ef\?auto=format&fit=crop&q=80&w=2000/g, 'https://picsum.photos/seed/farm_bg/1920/1080');

  // Replace pravatar URLs with ui-avatars
  content = content.replace(/https:\/\/i\.pravatar\.cc\/\d+\?u=(\w+)/g, (match, u) => {
    return `https://ui-avatars.com/api/?name=User+${u}&background=random`;
  });

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated images in: ${file}`);
    changedFiles++;
  }
});

console.log(`Done. Updated ${changedFiles} files.`);
