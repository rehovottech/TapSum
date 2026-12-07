import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('/private/tmp/claude-501/-Volumes-Files-Rehovot-Office-Code-Games-tap-sum/da0ee6a9-0130-455a-b91f-293870c1bd0a/scratchpad/tools/node_modules/playwright-core');
import fs from 'fs'; import path from 'path';
const D = path.dirname(new URL(import.meta.url).pathname), OUT = process.argv[2], only = process.argv[3];
const CTA = 'Free to download &rarr;';
const C = {
 levels: { n:'levels', h:'Mental math for <em>every age</em>', s:'Three levels, ages 5 to adult.', img:'profiles.png', levels:true },
 place:  { n:'place-value', h:'Place value,<br><em>in colour</em>', s:'Colour-coded buttons for ones and tens.', img:'play.png' },
 summy:  { n:'summy', h:'Meet <em>Summy</em>, the math buddy', s:'Earn stars, unlock outfits and scenes.', img:'wardrobe.png' },
};
const SZ = {
 '1080x1080': { W:1080,H:1080, L:{ h1:76, sub:30, pw:430, px:612, py:70, txt:{left:'48px',top:'50%',transform:'translateY(-50%)',width:'540px'}, lvTop:22, ctaTop:28 } },
 '1080x1350': { W:1080,H:1350, L:{ h1:80, sub:32, pw:470, px:585, py:150, txt:{left:'48px',top:'52%',transform:'translateY(-50%)',width:'520px'}, lvTop:26, ctaTop:32 } },
 '1080x1920': { W:1080,H:1920, L:{ h1:96, sub:38, pw:470, px:305, py:700, txt:{left:'60px',top:'262px',width:'960px'}, pillFs:34, h1Top:30 } },
};
const tiles = {
 place: { '1080x1350':[['+10',70,60,96,-10,'#1e90e8','#fff'],['+1',290,90,96,9,'#ffc531','#14304a']],
          '1080x1920':[['+10',70,1330,120,-10,'#1e90e8','#fff'],['+1',830,1450,120,9,'#ffc531','#14304a']] },
};
const chips = {
 levels: { '1080x1920':[['Ages 5-8',60,1010,40,-6],['Ages 9-12',760,1170,40,5],['Teens &amp; adults',40,1480,40,-4]] },
};
const summyPos = { '1080x1080':[870,800,200,'happy'], '1080x1350':[860,1060,210,'happy'], '1080x1920':[30,1330,250,'happy'] };
const b = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
for (const [k,c] of Object.entries(C)) for (const [sn,s] of Object.entries(SZ)) {
  const name = `${c.n}_${sn}`; if (only && !name.includes(only)) continue;
  const story = sn==='1080x1920';
  const P = { ...c, W:s.W, H:s.H, L:s.L, tiles:(tiles[k]||{})[sn]||[], chips:(chips[k]||{})[sn]||[], levels: c.levels && !story, cta: story ? '' : CTA, freeInline: story };
  if (k==='summy') P.summy = summyPos[sn];
  const p = await b.newPage({viewport:{width:s.W,height:s.H},deviceScaleFactor:1});
  await p.goto(`file://${D}/ad.html?p=${encodeURIComponent(JSON.stringify(P))}`); await p.waitForSelector('body[data-ready]');
  fs.mkdirSync(OUT,{recursive:true}); await p.screenshot({path:`${OUT}/${name}.png`}); await p.close();
}
await b.close(); console.log('done');
