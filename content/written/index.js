// course ဖိုင်တစ်ခုစီက { lessonId: content } ကို ပေါင်းပြီး ထုတ်ပေးတယ်
const fs = require('fs');
const out = {};
for (const f of fs.readdirSync(__dirname)) {
  if (f.startsWith('_') || f === 'index.js' || !f.endsWith('.js')) continue;
  Object.assign(out, require('./' + f));
}
module.exports = out;
