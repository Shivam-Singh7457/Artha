const fs = require('fs');
const path = require('path');

const replacements = [
  { search: /zoryvn/gi, replace: 'Artha' },
  { search: /zorvyn/gi, replace: 'Artha' },
];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file === 'node_modules' || file === '.git') continue;
      processDir(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js') || fullPath.endsWith('.html') || fullPath.endsWith('.md') || fullPath.endsWith('.json')) {
      // Skip the script itself
      if (fullPath.endsWith('rename_project.cjs')) continue;

      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = content;
      
      for (const r of replacements) {
        modified = modified.replace(r.search, r.replace);
      }
      
      if (content !== modified) {
        fs.writeFileSync(fullPath, modified);
        console.log("Renamed in", fullPath);
      }
    }
  }
}
processDir('./');
console.log("Rebranding to Artha complete!");
