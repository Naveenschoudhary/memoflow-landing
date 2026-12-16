const fs = require('node:fs');
const sharp = require('sharp');
const cards = require('../src/lib/social-previews.json');
const esc = value => value.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const data = (file, mime) => 'data:'+mime+';base64,'+fs.readFileSync(file).toString('base64');
const logo = data('public/logo.png','image/png');
const meeting = data('public/demo/memoflow-live-meeting-recorder.jpg','image/jpeg');
const result = data('public/demo/memoflow-hinglish-dictation-result.jpg','image/jpeg');

(async () => {
  fs.mkdirSync('public/social', {recursive: true});
  for (const [file, lines, note, type] of Object.values(cards)) {
    const fontSize = Math.min(76, Math.floor(1100 / Math.max(...lines.map(l => l.length))));
    const step = fontSize * 1.09;
    const top = 318 - step * (lines.length - 1) / 2;
    const title = lines.map((l,i) => '<text x="74" y="'+(top+i*step)+'" font-size="'+fontSize+'" fill="#f5f5f7" font-weight="700">'+esc(l)+'</text>').join('');
    const icon = '<rect x="721" y="148" width="366" height="334" rx="32" fill="#17171b" stroke="#38383e" stroke-width="2"/><image href="'+logo+'" x="812" y="209" width="184" height="184"/><path d="M835 430h138" stroke="#ff453a" stroke-width="3" stroke-linecap="round"/>';
    const actualMeeting = '<rect x="626" y="174" width="506" height="283" rx="17" fill="#17171b" stroke="#38383e" stroke-width="2"/><image href="'+meeting+'" x="641" y="190" width="476" height="226"/><text x="644" y="440" fill="#b7b7bd" font-size="17">Actual MemoFlow recorder</text>';
    const actualDictation = '<rect x="626" y="177" width="506" height="276" rx="17" fill="#17171b" stroke="#38383e" stroke-width="2"/><circle cx="652" cy="207" r="5" fill="#ff453a"/><text x="670" y="213" fill="#b7b7bd" font-size="17">From a real Hinglish dictation</text><text x="651" y="273" fill="#f5f5f7" font-size="28" font-weight="600">Ok, kal ek client call bhi hai,</text><text x="651" y="313" fill="#f5f5f7" font-size="28" font-weight="600">so uske lie prepare hokar aana.</text><image href="'+result+'" x="650" y="358" width="458" height="42"/>';
    const visual = type==='meeting' ? actualMeeting : type==='dictation' ? actualDictation : icon;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#0a0a0e"/><rect x="33" y="31" width="1134" height="568" rx="25" fill="none" stroke="#26262c" stroke-width="2"/><g font-family="Helvetica,Arial,sans-serif"><image href="${logo}" x="74" y="76" width="42" height="42"/><text x="131" y="106" fill="#f5f5f7" font-weight="700" font-size="28">MemoFlow</text>${title}<text x="76" y="${top+(lines.length-1)*step+50}" fill="#b7b7bd" font-size="23">${esc(note)}</text>${visual}<path d="M73 537h1054" stroke="#26262c" stroke-width="2"/><text x="75" y="567" fill="#b7b7bd" font-size="18">memoflow.app</text></g></svg>`;
    await sharp(Buffer.from(svg)).jpeg({quality: 88, mozjpeg: true}).toFile('public/social/'+file+'.jpg');
  }
  console.log(Object.keys(cards).length+' social images rendered');
})().catch(e => { console.error(e); process.exit(1); });
