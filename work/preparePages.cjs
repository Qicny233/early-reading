const fs=require('fs');
const source=fs.existsSync('outputs/早读评比V4.html')?'outputs/早读评比V4.html':'outputs/早读评比Pro.html';
const html=fs.readFileSync(source,'utf8');
if(!html.includes('function toggleInvincibility'))throw Error('The source is missing the invincibility feature');
fs.mkdirSync('docs',{recursive:true});
fs.copyFileSync(source,'docs/index.html');
fs.writeFileSync('docs/.nojekyll','');
console.log('Prepared GitHub Pages from '+source);
