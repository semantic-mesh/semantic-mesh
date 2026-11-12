import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('dist');
async function walk(dir) { const entries = await readdir(dir, {withFileTypes:true}); return (await Promise.all(entries.map(e => e.isDirectory() ? walk(path.join(dir,e.name)) : path.join(dir,e.name)))).flat(); }
const files = await walk(root); const html = files.filter(f=>f.endsWith('.html')); const errors=[];
for(const file of html){const text=await readFile(file,'utf8'); if(!text.includes('lang="en"')) errors.push(`${file}: missing English language`); if(!/<h1[ >]/.test(text)) errors.push(`${file}: missing heading`); if(/<script(?:\s|>)/.test(text)) errors.push(`${file}: unexpected client JavaScript`);
for(const match of text.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)){if(match[1].startsWith('//')) continue;const target=path.join(root,decodeURIComponent(match[1]));try{const info=await stat(target); if(info.isDirectory()) await stat(path.join(target,'index.html'));}catch{errors.push(`${file}: broken link ${match[1]}`);}}}
if(errors.length) throw new Error(errors.join('\n'));
console.log(`Checked ${html.length} pages: local links, English metadata, headings and zero client scripts.`);
