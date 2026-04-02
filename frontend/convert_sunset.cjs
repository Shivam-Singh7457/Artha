const fs = require('fs');
const path = require('path');

const replacements = [
  // Primary & Accent replacements
  { search: /#FF7EA5/gi, replace: '#FB7185' }, // Rose 400
  { search: /#FF9EBB/gi, replace: '#F97316' }, // Orange 500
  { search: /#FF6591/gi, replace: '#FB7185' },
  { search: /#FF4D80/gi, replace: '#F43F5E' }, // Rose 500 (Accent)
  { search: /#FF8AA9/gi, replace: '#F97316' },

  // Background replacements
  { search: /#FFF5F8/gi, replace: '#FFF7ED' }, // Orange 50
  { search: /#FFF9FA/gi, replace: '#FFFAF5' },
  { search: /#FFF0F4/gi, replace: '#FFF7ED' },
  { search: /#FFF5F8/gi, replace: '#FFF7ED' },
  { search: /#FDF0F3/gi, replace: '#FFFAF5' },
  { search: /#FFF5F8/gi, replace: '#FFF7ED' },

  // Border replacements
  { search: /#FCE1E8/gi, replace: '#FFEDD5' }, // Orange 100
  { search: /#FDF0F3/gi, replace: '#FFFAF5' },
  { search: /#FFE4EC/gi, replace: '#FFEDD5' },
  { search: /#FFD1DD/gi, replace: '#FED7AA' }, // Orange 200

  // RGBA replacements (Blossom pink to Rose/Orange)
  { search: /255,\s*126,\s*165/g, replace: '251, 113, 133' }, // Rose 400
  { search: /252,\s*225,\s*232/g, replace: '255, 237, 213' }, // Orange 100

  // Text colors
  { search: /#33282A/gi, replace: '#431407' }, // Deep brown-orange
  { search: /#998589/gi, replace: '#9A3412' }, // Warm rust
];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
      // Skip the script itself
      if (fullPath.endsWith('convert_sunset.cjs') || fullPath.endsWith('convert_blossom.cjs')) continue;

      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = content;
      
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
