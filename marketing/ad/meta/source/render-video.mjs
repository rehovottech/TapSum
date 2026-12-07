import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('/private/tmp/claude-501/-Volumes-Files-Rehovot-Office-Code-Games-tap-sum/da0ee6a9-0130-455a-b91f-293870c1bd0a/scratchpad/tools/node_modules/playwright-core');
import { spawn } from 'child_process'; import fs from 'fs'; import path from 'path';
const D = path.dirname(new URL(import.meta.url).pathname);
const [V, FMT, OUT, STILLS] = process.argv.slice(2); // STILLS: comma list of seconds -> jpg only
const FF = process.env.FF;
const VP = {'916':[1080,1920],'45':[1080,1350],'11':[1080,1080]}[FMT];
const b = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const p = await b.newPage({viewport:{width:VP[0],height:VP[1]},deviceScaleFactor:1});
await p.goto(`file://${D}/video.html?v=${V}&f=${FMT}`); await p.waitForSelector('body[data-ready]');
const meta = await p.evaluate(()=>window.META);
if (STILLS) { fs.mkdirSync(OUT,{recursive:true}); for (const s of STILLS.split(',')) { await p.evaluate(t=>window.render(t),+s); await p.screenshot({path:`${OUT}/v${V}_${FMT}_${s}.jpg`,type:'jpeg',quality:85}); } await b.close(); process.exit(0); }
fs.mkdirSync(path.dirname(OUT),{recursive:true});
const tmp = OUT.replace(/\.mp4$/,'.silent.mp4');
const ff = spawn(FF,['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-r','30','-movflags','+faststart',tmp],{stdio:['pipe','inherit','inherit']});
const N = Math.round(meta.dur*30);
for (let i=0;i<N;i++){ await p.evaluate(t=>window.render(t), i/30); const buf = await p.screenshot({type:'jpeg',quality:92}); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); }
ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close();
fs.writeFileSync(OUT.replace(/\.mp4$/,'.meta.json'),JSON.stringify(meta)); console.log('done',V,FMT,N);
