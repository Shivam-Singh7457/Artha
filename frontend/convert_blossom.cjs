const fs = require('fs');
const path = require('path');

const replacements = [
  { search: /#7C5CFC/gi, replace: '#FF7EA5' },
  { search: /124,\s*92,\s*252/g, replace: '255, 126, 165' },
  
  { search: /#6A4CFA/gi, replace: '#FF6591' },
  { search: /#D455FA/gi, replace: '#FF9EBB' },
  { search: /#4323DB/gi, replace: '#FF4D80' },
  { search: /#6B4EE0/gi, replace: '#FF6591' },
  { search: /#8C6DFD/gi, replace: '#FF7EA5' },

  { search: /#F6F5FF/gi, replace: '#FFF5F8' }, // Main light background
  { search: /#F4F2FF/gi, replace: '#FFF0F4' }, // Another light background
  { search: /#F4F3FA/gi, replace: '#FFF0F4' },
  { search: /#E5E4F7/gi, replace: '#FCE1E8' }, // Light borders
  { search: /#F1F0F7/gi, replace: '#FCE1E8' }, // Light borders
  { search: /#ECEAF5/gi, replace: '#FCE1E8' },
  { search: /#EDECF4/gi, replace: '#FCE1E8' },
  { search: /229,\s*228,\s*247/g, replace: '252, 225, 232' }, // Light borders rgba

  { search: /#FDFDFF/gi, replace: '#FFF9FA' },
  { search: /#F0EFFF/gi, replace: '#FFF9FA' },
  { search: /#F7F7FF/gi, replace: '#FFF5F8' },
  { search: /#FAFAFF/gi, replace: '#FFF9FA' },
  { search: /#FBFBFE/gi, replace: '#FFF9FA' },
  
  // Custom tweaks for UI components
  { search: /107,\s*107,\s*138/g, replace: '153, 133, 137' },
  { search: /#6B6B8A/gi, replace: '#998589' }, 
];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = content;
      // Skip the script itself to prevent replacing its own contents on multiple runs
      if (fullPath.endsWith('convert_blossom.js')) continue;

      for (const r of replacements) {
        modified = modified.replace(r.search, r.replace);
      }
      if (content !== modified) {
        fs.writeFileSync(fullPath, modified);
        console.log("Updated", fullPath);
      }
    }
  }
}
processDir('./src');
console.log("Done!");
