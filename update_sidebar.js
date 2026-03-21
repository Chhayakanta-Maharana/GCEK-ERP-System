const fs = require('fs');
const path = require('path');
const dir = 'd:/GCEK-ERP-System/GCEK-ERP-System/src/pages';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));
files.forEach(file => {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');
  let replaced = content.split("'bg-primary/10 text-primary'").join("'bg-primary text-white shadow-lg shadow-primary/20'");
  replaced = replaced.split("'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'").join("'bg-primary text-white shadow-lg shadow-primary/20'");
  if (content !== replaced) {
    fs.writeFileSync(path.join(dir, file), replaced);
    console.log('Updated ' + file);
  }
});
