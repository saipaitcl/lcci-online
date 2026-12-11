/*
 * PM Training Center — သင်တန်းအုပ်စုများ နှင့် သင်တန်းများ
 * ------------------------------------------------------------
 * status:  'open'  = စာရင်းသွင်းနိုင် · 'soon' = မကြာမီ ဖွင့်မည် · 'later' = နောက်ပိုင်း
 * သင်ခန်းစာ content ကို LCCI ပုံစံအတိုင်း (content/lessons.js) ဖြည့်ပါ — content: null ဆိုရင် «မကြာမီ» ပြပါတယ်။
 * Lesson id တွေကို မပြောင်းပါနဲ့ (ကျောင်းသား progress က id နဲ့ မှတ်ထားပါတယ်)။
 */
const lcciLevels = require('./lessons').levels;

// helper: outline-only lessons (title, English term, one-line simple explanation)
const outline = (prefix, rows, minutes = 20) =>
  rows.map(([title, en, simple], i) => ({ id: `${prefix}-${String(i + 1).padStart(2, '0')}`, title, en, simple, minutes, content: null }));

const categories = [
  {
    id: 'accounting', name: 'စာရင်းကိုင် (Accounting)', en: 'Accounting',
    desc: 'နိုင်ငံတကာ အသိအမှတ်ပြု လက်မှတ် — အလုပ်အကိုင်နဲ့ တိုက်ရိုက်ဆိုင်',
    courses: [
      {
        id: 'lcci', title: 'LCCI Accounting & Book-keeping', short: 'LCCI', status: 'open',
        desc: 'Level 1 → 2 → 3 — စာရင်း အခြေခံကနေ ကုမ္ပဏီစာရင်းအထိ', duration: 'Level တစ်ခု ~ ၃ လ',
        levels: lcciLevels
      },
      {
        id: 'acca', title: 'ACCA', short: 'ACCA', status: 'later',
        desc: 'LCCI ပြီးသူများအတွက် နောက်တစ်ဆင့် — Professional Accountant', duration: '',
        levels: []
      }
    ]
  },
  {
    id: 'office', name: 'Office / Computer', en: 'Office & Computer',
    desc: 'လုပ်ငန်းခွင်တိုင်းမှာ လိုအပ်တဲ့ ကွန်ပျူတာ အသုံးချ ကျွမ်းကျင်မှု',
    courses: [
      {
        id: 'computer-basic', title: 'Computer Basic', short: 'Computer Basic', status: 'open',
        desc: 'ကွန်ပျူတာ လုံးဝမသုံးဖူးသူကနေ နေ့စဉ်အသုံးချနိုင်သူအထိ', duration: '~ ၁ လ',
        levels: [{ n: 1, name: 'Computer Basic', desc: 'Windows၊ ဖိုင်၊ Internet၊ Word', lessons: outline('cb', [
          ['ကွန်ပျူတာ အစိတ်အပိုင်းများ', 'Hardware Basics', 'CPU၊ RAM၊ SSD ဆိုတာ ဘာလဲ — ဘာအလုပ် လုပ်လဲ'],
          ['Windows အသုံးပြုနည်း', 'Using Windows', 'Desktop၊ Start menu၊ Settings'],
          ['ဖိုင်နဲ့ Folder စီမံခြင်း', 'Files & Folders', 'သိမ်း၊ ရှာ၊ ကူး၊ ရွှေ့ — မပျောက်အောင် စနစ်တကျ'],
          ['လက်ကွက် နဲ့ မြန်မာစာ ရိုက်ခြင်း', 'Typing & Unicode', 'English / မြန်မာ Unicode လက်ကွက်'],
          ['Internet နဲ့ Email', 'Internet & Email', 'ရှာဖွေ၊ Gmail ပို့/လက်ခံ၊ ဖိုင်တွဲ'],
          ['Microsoft Word အခြေခံ', 'Word Basics', 'စာစီ၊ ပုံထည့်၊ ဇယား၊ ပရင့်ထုတ်'],
          ['Online လုံခြုံရေး', 'Online Safety', 'Password၊ လိမ်လည်မှု link၊ Virus'],
          ['ပရင့်ထုတ်ခြင်း နဲ့ PDF', 'Printing & PDF', 'PDF ပြောင်း၊ Scan၊ ပရင့်ထုတ်']
        ]) }]
      },
      {
        id: 'excel', title: 'Excel for Business', short: 'Excel', status: 'open',
        desc: 'စာရင်း၊ စတော့၊ အရောင်း report ကို Excel နဲ့ — LCCI ကျောင်းသားများအတွက်လည်း', duration: '~ ၁ လ',
        levels: [{ n: 1, name: 'Excel for Business', desc: 'Formula မှ Dashboard အထိ', lessons: outline('xl', [
          ['Excel မျက်နှာပြင်နဲ့ Data ထည့်ခြင်း', 'Excel Basics', 'Cell၊ Row၊ Column၊ Sheet'],
          ['Formula အခြေခံ', 'SUM, AVERAGE', 'ပေါင်း၊ ပျမ်းမျှ၊ အများဆုံး/အနည်းဆုံး'],
          ['Cell reference', 'Relative & $Absolute', 'Formula ကူးရင် ဘာလို့ ပြောင်းသွားလဲ'],
          ['IF နဲ့ ဆုံးဖြတ်ချက်', 'IF & Logic', 'အခြေအနေအလိုက် အဖြေပြောင်း'],
          ['ရှာဖွေ ဆွဲထုတ်ခြင်း', 'VLOOKUP / XLOOKUP', 'ဈေးနှုန်းစာရင်းကနေ ဈေးကို အလိုအလျောက်ယူ'],
          ['Sort, Filter, Table', 'Sort & Filter', 'Data များများကို စီ၊ စစ်ထုတ်'],
          ['PivotTable', 'PivotTable', 'အရောင်း report ကို စက္ကန့်ပိုင်းအတွင်း'],
          ['Chart နဲ့ Dashboard', 'Charts', 'ကိန်းဂဏန်းကို ပုံနဲ့ ပြ']
        ]) }]
      }
    ]
  },
  {
    id: 'technical', name: 'Technical', en: 'Technical',
    desc: 'PM Service ဌာနရဲ့ လက်တွေ့ အတွေ့အကြုံနဲ့ — အလုပ်ရ ကျွမ်းကျင်မှု',
    courses: [
      {
        id: 'laptop-repair', title: 'Laptop / PC Repair', short: 'Laptop Repair', status: 'open',
        desc: 'ဖြုတ်၊ တပ်၊ ပြဿနာရှာ၊ Windows တင် — PM Service ဆိုင်မှာ လက်တွေ့', duration: '~ ၂ လ',
        levels: [{ n: 1, name: 'Laptop / PC Repair', desc: 'အခြေခံမှ လက်တွေ့ပြင်ဆင်ခြင်းအထိ', lessons: outline('lr', [
          ['ကိရိယာ နဲ့ လုံခြုံရေး', 'Tools & ESD Safety', 'လျှပ်စစ်ငြိမ် (ESD) ကနေ ပစ္စည်းကာကွယ်'],
          ['Hardware အစိတ်အပိုင်းများ', 'PC Components', 'Mainboard၊ CPU၊ RAM၊ SSD၊ Power'],
          ['PC တပ်ဆင်ခြင်း', 'PC Building', 'အစိတ်အပိုင်း ရွေးချယ်ပြီး တပ်ဆင်'],
          ['Windows တင်ခြင်း နဲ့ Driver', 'OS Install & Drivers', 'USB bootable၊ Driver ရှာ/တင်'],
          ['RAM / SSD မြှင့်တင်ခြင်း', 'Upgrades', 'Laptop မြန်အောင် ဘာပြောင်းရမလဲ'],
          ['ပြဿနာ ရှာနည်း', 'Troubleshooting', 'မတက်၊ ပူ၊ နှေး — အဆင့်လိုက် စစ်'],
          ['Laptop ဖြုတ်/တပ်', 'Laptop Disassembly', 'Screen၊ Keyboard၊ Battery လဲ'],
          ['Customer service နဲ့ Repair ticket', 'Service Desk', 'လက်ခံ၊ မှတ်တမ်း၊ ပြန်အပ်']
        ], 30) }]
      }
    ]
  },
  {
    id: 'creative', name: 'Creative', en: 'Creative', note: 'နောက်ပိုင်း ဖွင့်မည်',
    desc: 'PM Digital Marketing နဲ့ 3D Printing ယူနစ်တွေရဲ့ အတွေ့အကြုံကနေ',
    courses: [
      { id: 'graphic-design', title: 'Graphic Design', short: 'Graphic Design', status: 'later', desc: 'Poster၊ Logo၊ Social media design', duration: '', levels: [] },
      { id: 'digital-marketing', title: 'Digital Marketing', short: 'Digital Marketing', status: 'later', desc: 'Facebook၊ TikTok ကြော်ငြာ နဲ့ Content', duration: '', levels: [] },
      { id: '3d-kids', title: '3D Printing (ကလေး)', short: '3D Printing', status: 'later', desc: 'ကလေးများအတွက် 3D design နဲ့ ပရင့်ထုတ်ခြင်း', duration: '', levels: [] }
    ]
  }
];

// ---------- lookups ----------
const courses = [];
const allLessons = [];
for (const cat of categories) {
  for (const c of cat.courses) {
    c.category = cat.id;
    c.categoryName = cat.name;
    c.lessonCount = c.levels.reduce((a, l) => a + l.lessons.length, 0);
    c.writtenCount = c.levels.reduce((a, l) => a + l.lessons.filter((x) => x.content).length, 0);
    courses.push(c);
    c.levels.forEach((lv) => lv.lessons.forEach((ls, i) =>
      allLessons.push({ ...ls, courseId: c.id, courseTitle: c.short, level: lv.n, levelName: lv.name, index: i, levelCount: lv.lessons.length })));
  }
}
const courseById = Object.fromEntries(courses.map((c) => [c.id, c]));
const lessonById = Object.fromEntries(allLessons.map((l) => [l.id, l]));

function neighbours(id) {
  const l = lessonById[id];
  const list = allLessons.filter((x) => x.courseId === l.courseId);
  const i = list.findIndex((x) => x.id === id);
  return { prev: i > 0 ? list[i - 1] : null, next: i < list.length - 1 ? list[i + 1] : null };
}

const STATUS_LABEL = { open: 'စာရင်းသွင်းနိုင်', soon: 'မကြာမီ', later: 'နောက်ပိုင်း' };

module.exports = { categories, courses, courseById, allLessons, lessonById, neighbours, STATUS_LABEL };
