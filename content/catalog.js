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
    id: 'computer', name: 'Computer & Office', en: 'Computer & Office',
    desc: 'လုပ်ငန်းခွင်တိုင်းမှာ လိုအပ်တဲ့ ကွန်ပျူတာ အသုံးချ ကျွမ်းကျင်မှု',
    courses: [
      {
        id: 'computer-basic', no: '01', title: 'ကွန်ပျူတာ အခြေခံ သင်တန်း', short: 'Computer Basic', status: 'open',
        desc: 'Computer & Typing (English/မြန်မာ)၊ Word၊ Excel၊ PowerPoint၊ Internet နဲ့ AI Knowledge', duration: '',
        levels: [{ n: 1, name: 'ကွန်ပျူတာ အခြေခံ', desc: 'Topic 6 ခု — စာရိုက်မှ AI အထိ', lessons: outline('cb', [
          ['ကွန်ပျူတာစနစ် မိတ်ဆက်', 'Introduction to Computer System', 'Hardware၊ Software၊ Windows — ကွန်ပျူတာ ဘယ်လို အလုပ်လုပ်လဲ'],
          ['English စာရိုက်ခြင်း', 'English Typing', 'လက်ချောင်း နေရာမှန်နဲ့ မြန်မြန် မှန်မှန် ရိုက်နည်း'],
          ['မြန်မာစာ ရိုက်ခြင်း', 'Myanmar Typing (Unicode)', 'Unicode လက်ကွက်နဲ့ မြန်မာစာ ရိုက်နည်း'],
          ['Microsoft Word', 'Microsoft Word', 'စာစီ၊ ပုံ/ဇယား ထည့်၊ စာမျက်နှာ ပြင်ဆင်ပြီး ပရင့်ထုတ်'],
          ['Microsoft Excel', 'Microsoft Excel', 'ဇယား၊ ပေါင်း/နုတ် Formula နဲ့ နေ့စဉ်စာရင်း'],
          ['Microsoft PowerPoint', 'Microsoft PowerPoint', 'Slide ဖန်တီးပြီး တင်ပြနည်း'],
          ['Internet Knowledge', 'Internet Knowledge', 'ရှာဖွေ၊ Email၊ Online လုံခြုံရေး'],
          ['AI Knowledge', 'AI Knowledge', 'AI ကို အလုပ်နဲ့ ပညာရေးမှာ အကျိုးရှိရှိ သုံးနည်း']
        ]) }]
      },
      {
        id: 'excel', no: '03', title: 'Business Software & Solution', short: 'Business Software', status: 'open',
        desc: 'ကုမ္ပဏီ စာရင်းဇယားများကို Excel နဲ့ ပြင်ဆင်ခြင်း၊ အရှုံးအမြတ် ခန့်မှန်းခြင်း၊ Worksheet များ ချိတ်ဆက် တွက်ချက်ခြင်း — လက်တွေ့', duration: '',
        levels: [{ n: 1, name: 'Business Software & Solution', desc: 'Google Sheet · Excel Formula & Function · Advanced Excel', lessons: outline('xl', [
          ['Google Sheet မိတ်ဆက်', 'Introduction to Google Sheet', 'Online စာရင်းဇယား ဖန်တီး၊ မျှဝေ၊ အတူတကွ ပြင်'],
          ['Formula အခြေခံ', 'Excel Formulas', 'SUM၊ AVERAGE၊ MIN/MAX နဲ့ Cell reference'],
          ['လုပ်ငန်းသုံး Function များ', 'IF, SUMIF, COUNTIF', 'အခြေအနေအလိုက် တွက်ချက်ခြင်း'],
          ['ရှာဖွေ ဆွဲထုတ်ခြင်း', 'VLOOKUP / XLOOKUP', 'ဈေးနှုန်းစာရင်းကနေ အချက်အလက်ကို အလိုအလျောက် ယူ'],
          ['ကုမ္ပဏီ စာရင်းဇယား ပြင်ဆင်ခြင်း', 'Business Worksheets', 'အရောင်း၊ စတော့၊ ဝင်ငွေ/ထွက်ငွေ ဇယား'],
          ['အရှုံးအမြတ် ခန့်မှန်းခြင်း', 'Profit & Loss Forecast', 'လာမယ့်လ အမြတ်ကို ကိန်းဂဏန်းနဲ့ ကြိုတွက်'],
          ['Worksheet များ ချိတ်ဆက်တွက်ချက်ခြင်း', 'Linking Worksheets', 'Sheet များကြား အချက်အလက် ချိတ်ပြီး စုစုပေါင်းတွက်'],
          ['Advanced Excel', 'PivotTable & Dashboard', 'Report နဲ့ Chart ကို စက္ကန့်ပိုင်းအတွင်း'],
          ['Data Validation', 'Data Validation', 'Dropdown List၊ ဂဏန်း/ရက်စွဲ ကန့်သတ်၊ အမှား မဝင်အောင် စည်းမျဉ်းချ']
        ]) }]
      },
      {
        id: 'advanced-office', no: '04', title: 'Advanced Office', short: 'Advanced Office', status: 'open',
        desc: 'Office အခြေခံ ရှိပြီးသူများ Office Application များကို ကျွမ်းကျင် ပိုင်နိုင်စွာ အသုံးပြုနိုင်ရန်', duration: '',
        levels: [{ n: 1, name: 'Advanced Office', desc: 'Word · Excel · PowerPoint အဆင့်မြင့်', lessons: outline('ao', [
          ['Word Styles နဲ့ မာတိကာ', 'Styles & Table of Contents', 'စာတမ်းရှည်ကို စနစ်တကျ ပြင်ဆင်'],
          ['Mail Merge', 'Mail Merge', 'စာ/ဖိတ်စာ ရာနဲ့ချီကို တစ်ခါတည်း ထုတ်'],
          ['Excel Data Validation နဲ့ Conditional Formatting', 'Validation & Formatting', 'အမှားမဝင်အောင်၊ အရေးကြီးတာ ထင်ရှားအောင်'],
          ['Report Chart များ', 'Charts for Reports', 'Report အတွက် Chart ရွေးချယ်ပြီး လှလှပပ ပြ'],
          ['PowerPoint Slide Master', 'Slide Master & Design', 'Slide အားလုံး ပုံစံတူ လှပအောင်'],
          ['Animation နဲ့ တင်ပြနည်း', 'Animation & Presenting', 'ပရိသတ် စိတ်ဝင်စားအောင် တင်ပြ'],
          ['Cloud နဲ့ မျှဝေခြင်း', 'OneDrive / Google Drive', 'ဖိုင်သိမ်း၊ မျှဝေ၊ အတူတကွ ပြင်'],
          ['Office ကျွမ်းကျင်မှု နည်းလမ်းများ', 'Shortcuts & Productivity', 'Shortcut နဲ့ အလုပ် မြန်မြန်ပြီးအောင်']
        ]) }]
      }
    ]
  },
  {
    id: 'accounting', name: 'စာရင်းကိုင် (Accounting)', en: 'Accounting',
    desc: 'နိုင်ငံတကာ အသိအမှတ်ပြု စာရင်းကိုင် — အခြေခံကနေ ကုမ္ပဏီစာရင်းအထိ',
    courses: [
      {
        id: 'lcci', no: '02', title: 'LCCI စာရင်းကိုင် သင်တန်း', short: 'LCCI', status: 'open',
        desc: 'နိုင်ငံတကာ အသိအမှတ်ပြု စာရင်းကိုင် — Level 1 → 2 → 3 · စတင်မည် 1.1.2027 · တလ ฿1,500', duration: 'Level 1 · 2 · 3',
        levels: lcciLevels
      }
    ]
  },
  {
    id: 'design', name: 'Design & Engineering', en: 'Design & Engineering',
    desc: 'ဒီဇိုင်း နဲ့ အင်ဂျင်နီယာ ပုံဆွဲ ကျွမ်းကျင်မှု',
    courses: [
      {
        id: 'graphic-design', no: '05', title: 'Graphic Design For Beginners', short: 'Graphic Design', status: 'open',
        desc: 'အရောင်၊ စာလုံးရွေးချယ်နည်း၊ ပုံနဲ့ စာသား နေရာချနည်းကနေ ပိုစတာ၊ ဖိတ်စာ၊ Social media ဒီဇိုင်းများ ကိုယ်တိုင် ဖန်တီးနိုင်အောင်', duration: '',
        levels: [{ n: 1, name: 'Graphic Design For Beginners', desc: 'Design Theory · Adobe Photoshop · Adobe Illustrator', lessons: outline('gd', [
          ['Design ဆိုတာ ဘာလဲ', 'Introduction to Design Theory', 'ဒီဇိုင်း အခြေခံ အစိတ်အပိုင်းများ'],
          ['အရောင် ရွေးချယ်နည်း', 'Color Theory', 'အရောင်တွဲ၊ ခံစားချက်နဲ့ Brand အရောင်'],
          ['စာလုံး ရွေးချယ်နည်း', 'Typography', 'ဖတ်ရလွယ်ပြီး လှတဲ့ စာလုံးတွဲနည်း'],
          ['ပုံနဲ့ စာသား နေရာချနည်း', 'Layout & Composition', 'မျက်စိ ဘယ်ကို အရင်ကြည့်မလဲ'],
          ['Adobe Photoshop မိတ်ဆက်', 'Photoshop Basics', 'Layer၊ Tool၊ ပုံ ဖြတ်/ပြင်'],
          ['Photoshop ပိုစတာ ဖန်တီးခြင်း', 'Poster Design', 'ပုံနဲ့ စာသားကို ပေါင်းပြီး ပိုစတာ'],
          ['Adobe Illustrator မိတ်ဆက်', 'Illustrator Basics', 'Vector၊ Pen tool၊ Shape'],
          ['Logo နဲ့ Social media ဒီဇိုင်း', 'Logo & Social Media Project', 'ကိုယ်ပိုင် Logo၊ ဖိတ်စာ၊ Post ဖန်တီး']
        ]) }]
      },
      {
        id: 'autocad', no: '06', title: 'AutoCAD 2D & 3D', short: 'AutoCAD', status: 'open',
        desc: '2D — Drawing tools၊ အတိုင်းအတာ၊ Layer၊ ပုံစံဆွဲခြင်း · 3D — Model တည်ဆောက်ခြင်း။ အင်ဂျင်နီယာ၊ ဗိသုကာ၊ ဒီဇိုင်း လုပ်ငန်းများအတွက်', duration: '',
        levels: [{ n: 1, name: 'AutoCAD 2D & 3D', desc: 'အခြေခံမှ လက်တွေ့ ပုံဆွဲခြင်းအထိ', lessons: outline('cad', [
          ['AutoCAD မိတ်ဆက်', 'Interface & Setup', 'မျက်နှာပြင်၊ Unit နဲ့ ဖိုင်စီမံ'],
          ['Drawing tools', 'Line, Circle, Rectangle', 'အခြေခံ ပုံဆွဲ tool များ'],
          ['ပုံပြင်ဆင်ခြင်း', 'Modify Tools', 'Move၊ Copy၊ Trim၊ Offset'],
          ['အတိုင်းအတာ သတ်မှတ်ခြင်း', 'Dimensions', 'ပုံပေါ်မှာ အတိုင်းအတာ တိကျစွာ ပြ'],
          ['Layer ခွဲခြားခြင်း', 'Layers', 'နံရံ၊ တံခါး၊ စာသား ကို Layer ခွဲ'],
          ['ပုံစံ ဆွဲခြင်း Project', '2D Floor Plan', 'အိမ်ပုံစံ တစ်ခု အစအဆုံး ဆွဲ'],
          ['3D ပုံ တည်ဆောက်ခြင်း', '3D Modeling', 'Extrude၊ Revolve နဲ့ 3D Model'],
          ['ပုံထုတ်ခြင်း', 'Layout & Plot', 'Scale မှန်အောင် Print/PDF ထုတ်']
        ], 30) }]
      }
    ]
  },
  {
    id: 'marketing', name: 'Marketing & Content', en: 'Marketing & Content',
    desc: 'ဖုန်း / Camera နဲ့ ရိုက်၊ Edit လုပ်၊ TikTok / Facebook မှာ ရောင်းအား တက်အောင်',
    courses: [
      {
        id: 'digital-marketing', no: '09', title: 'Digital Marketing & Content Creation', short: 'Digital Marketing', status: 'open',
        desc: 'Camera / ဖုန်းဖြင့် ဓာတ်ပုံ၊ ဗီဒီယို ရိုက်နည်း၊ အလင်း၊ အသံ၊ Script၊ CapCut Editing၊ TikTok နဲ့ Facebook အသုံးပြုနည်း၊ Content Plan — လက်တွေ့', duration: '',
        levels: [{ n: 1, name: 'Digital Marketing & Content Creation', desc: 'ရိုက် → Edit → တင် → တိုင်းတာ', lessons: outline('mk', [
          ['Digital Marketing အခြေခံ', 'Digital Marketing Basics', 'ဘယ်သူ့ကို၊ ဘယ် Platform မှာ၊ ဘာပြောမလဲ'],
          ['Camera အခြေခံ', 'Camera Basics — Exposure', 'ISO၊ Shutter၊ Aperture — အလင်း သုံးချက်'],
          ['ဖုန်းဖြင့် ရိုက်နည်း', 'Mobile Photography & Video', 'Setting၊ Focus/Exposure lock၊ 9:16 ဒေါင်လိုက်'],
          ['အလင်းနဲ့ Composition', 'Lighting & Composition', 'ပစ္စည်းပုံ၊ လူပုံ လှအောင် နေရာချ'],
          ['အသံ ကောင်းအောင်', 'Audio for Video', 'Mic ရွေးနည်း၊ ဆူညံသံ ရှောင်နည်း'],
          ['Script နဲ့ Hook', 'Scriptwriting & Hooks', 'ပထမ ၃ စက္ကန့်မှာ လူကို ရပ်ကြည့်စေ'],
          ['CapCut နဲ့ Edit လုပ်နည်း', 'Video Editing with CapCut', 'ဖြတ်၊ စာတန်းထိုး၊ သီချင်း၊ Export'],
          ['TikTok အသုံးပြုနည်း', 'TikTok for Business', 'Account၊ Profile၊ တင်နည်း၊ Hashtag၊ LIVE'],
          ['Facebook Page နဲ့ Boost', 'Facebook Page, Reels & Ads', 'Page ပြင်ဆင်၊ Reels၊ Boost ပိုက်ဆံ မဖြုန်းနည်း'],
          ['Content Plan နဲ့ Analytics', 'Content Calendar & Analytics', 'လစဉ် အစီအစဉ်၊ ကိန်းဂဏန်း ဖတ်ပြီး ပြင်']
        ]) }]
      }
    ]
  },
  {
    id: 'coding', name: 'Coding & Kids', en: 'Coding & Kids',
    desc: 'ယုတ္တိ စဉ်းစားမှု နဲ့ ကလေးများအတွက် ကွန်ပျူတာ',
    courses: [
      {
        id: 'coding', no: '07', title: 'Coding ကို အခြေခံကစပြီး လေ့လာကြမယ်', short: 'Coding', status: 'open',
        desc: 'Coding အခြေခံ၊ ပြဿနာ ဖြေရှင်းနည်း နဲ့ ယုတ္တိ စဉ်းစားမှု လေ့ကျင့်ခန်းများ — ကိုယ်ပိုင် Project လေးများ စနစ်တကျ ရေးနိုင်အောင်', duration: '',
        levels: [{ n: 1, name: 'Coding အခြေခံ', desc: 'Logic မှ ကိုယ်ပိုင် Project အထိ', lessons: outline('code', [
          ['Coding ဆိုတာ ဘာလဲ', 'What is Coding', 'ကွန်ပျူတာကို ညွှန်ကြားချက် ပေးနည်း'],
          ['ပြဿနာ ဖြေရှင်းနည်း', 'Algorithms & Logic', 'အဆင့်လိုက် စဉ်းစားပြီး ဖြေရှင်း'],
          ['Variable နဲ့ Data', 'Variables & Data', 'အချက်အလက်ကို သိမ်းပြီး သုံးနည်း'],
          ['အခြေအနေ စစ်ဆေးခြင်း', 'Conditions (if)', 'ဒါဖြစ်ရင် ဒါလုပ် — ဆုံးဖြတ်ချက်'],
          ['ထပ်ခါထပ်ခါ လုပ်ခြင်း', 'Loops', 'အလုပ်တူကို အကြိမ်ကြိမ် အလိုအလျောက်'],
          ['Function', 'Functions', 'Code ကို အပိုင်းလိုက် ပြန်သုံးနိုင်အောင်'],
          ['Web page တစ်ခု ရေးကြည့်ခြင်း', 'HTML & CSS', 'ကိုယ်ပိုင် Web page လေး'],
          ['ကိုယ်ပိုင် Project', 'Mini Project', 'သင်ခဲ့သမျှနဲ့ Project တစ်ခု အစအဆုံး']
        ]) }]
      },
      {
        id: 'kids', no: '08', title: 'Kids Computer Class', short: 'Kids Class', status: 'open',
        desc: 'ကလေးများ စိတ်ဝင်စားအောင် ပျော်ရွှင်ဖွယ် သင်ခန်းစာများနဲ့ — ကွန်ပျူတာ အခြေခံ၊ စာရိုက်၊ ပုံဆွဲ နဲ့ PowerPoint', duration: '',
        levels: [{ n: 1, name: 'Kids Computer Class', desc: 'ကစားရင်း သင်ယူ', lessons: outline('kids', [
          ['ကွန်ပျူတာ သူငယ်ချင်း', 'Meet the Computer', 'ကွန်ပျူတာ အစိတ်အပိုင်းများကို သိကြမယ်'],
          ['Mouse နဲ့ Keyboard', 'Mouse & Keyboard', 'Click၊ Drag၊ ခလုတ်များ ကစားရင်း သင်'],
          ['စာရိုက် ဂိမ်း', 'Typing Games', 'ဂိမ်းဆော့ရင်း စာရိုက် လေ့ကျင့်'],
          ['Paint နဲ့ ပုံဆွဲ', 'Drawing with Paint', 'အရောင်၊ Shape နဲ့ ပုံဆွဲ'],
          ['ကိုယ်ပိုင် ပုံဆွဲ Project', 'My Drawing Project', 'ကိုယ့်အိမ်၊ ကိုယ့်မိသားစု ပုံဆွဲ'],
          ['PowerPoint ပထမဆုံး Slide', 'My First Slides', 'စာ၊ ပုံ ထည့်ပြီး Slide လုပ်'],
          ['PowerPoint နဲ့ ပုံပြင်ပြော', 'Story with Slides', 'Animation နဲ့ ပုံပြင် တင်ပြ'],
          ['Internet ဘေးကင်းရေး', 'Safe Internet', 'Online မှာ ဘေးကင်းအောင် နေနည်း']
        ]) }]
      }
    ]
  }
  ,
  {
    id: 'codequest', name: 'CodeQuest — ကလေး Coding ဂိမ်း', en: 'CodeQuest Kids Coding Games',
    desc: 'ဂိမ်းဆော့ရင်း Coding၊ AI နဲ့ 3D Design ကို အဆင့် ၁၀၀ နဲ့ သင်ယူ — Certificate ပါ',
    courses: [
      {
        id: 'cq-master', no: '10', title: 'CodeQuest Master Coder', short: 'CodeQuest Coder', status: 'open', game: 'cq-master',
        desc: 'ရိုဘော့လေးကို Code နဲ့ ခိုင်းပြီး ကြယ်တွေ စုရတဲ့ ဂိမ်း — Block မှ Python ပုံစံ စာရိုက် Code အထိ၊ Loop၊ Variable၊ If/Else၊ Function၊ Array၊ ကိုယ်ပိုင် Map — Level ၁၀၀', duration: 'Level 1–100',
        levels: [{ n: 1, name: 'CodeQuest Master Coder', desc: 'ကမ္ဘာ ၈ ခု · Level ၁၀၀', lessons: outline('cqm', [
          ['သစ်တော — ပထမဆုံး Command', 'Forest · Level 1–10', 'move၊ jump၊ collect — အစီအစဉ်တကျ ခိုင်းနည်း'],
          ['ချိုင့်ဝှမ်း — Repeat Loop', 'Valley · Level 11–20', 'တူတာကို ထပ်ခါထပ်ခါ — repeat / for'],
          ['အပျက်အစီး — သော့နဲ့ တံခါး', 'Ruins · Level 21–30', 'အဆင့်ခွဲ စဉ်းစား၊ အမှား (Bug) ရှာ'],
          ['မှော်ကမ္ဘာ — If / Else', 'Magic · Level 31–45', 'ဒါဖြစ်ရင် ဒါလုပ် — ဆုံးဖြတ်ချက်'],
          ['နှင်းတောင် — Variable နဲ့ စွမ်းအင်', 'Snow · Level 46–60', 'energy = energy + 1 — တန်ဖိုး သိမ်းနည်း'],
          ['Cyber — Function နဲ့ Data', 'Cyber · Level 61–75', 'def action(): ကိုယ်ပိုင် Command ဆောက်'],
          ['အာကာသ — Array နဲ့ Debug', 'Space · Level 76–90', 'စာရင်း (Array) နဲ့ Code ပြင်ဆင်'],
          ['Master — ကိုယ်ပိုင် Map နဲ့ Certificate', 'Master · Level 91–100', 'အားလုံးပေါင်း သုံးပြီး ကိုယ်ပိုင် ဂိမ်း Map ဒီဇိုင်း']
        ], 30) }]
      },
      {
        id: 'cq-ai', no: '11', title: 'CodeQuest AI — Robot Adventure', short: 'CodeQuest AI', status: 'open', game: 'cq-ai',
        desc: 'AI ဆိုတာ ဘာလဲ ကို ဂိမ်းဆော့ရင်း သိ — Label ပေးခြင်း၊ ပုံ မှတ်မိခြင်း (Vision)၊ Robot ခိုင်းခြင်း၊ Machine Learning၊ AI မြို့ — မစ်ရှင် ၁၀၀ (အင်္ဂလိပ်/မြန်မာ)', duration: 'Mission 1–100',
        levels: [{ n: 1, name: 'CodeQuest AI', desc: 'အခန်း ၅ ခန်း · မစ်ရှင် ၁၀၀', lessons: outline('cqa', [
          ['AI ရိုဘော့ စွန့်စားခန်း', 'AI Robot Adventure · 1–20', 'AI၊ Label၊ အမိန့် — ရိုဘော့ကို စတင်'],
          ['ရိုဘော့ အင်ဂျင်နီယာ', 'Robot Engineering · 21–40', 'Sensor၊ Command၊ Maze ဖြေရှင်း'],
          ['စက်သင်ယူမှု ကမ္ဘာ', 'Machine Learning World · 41–60', 'Data နဲ့ သင်ပေး၊ ခန့်မှန်းခိုင်း'],
          ['AI နည်းပညာမြို့', 'AI Innovation City · 61–80', 'နေ့စဉ်ဘဝက AI — အသံ၊ ပုံ၊ အကြံပြု'],
          ['AI စကြဝဠာ', 'AI Master Universe · 81–100', 'Generative AI၊ AI ကို တာဝန်ယူ သုံးနည်း၊ Certificate']
        ], 30) }]
      },
      {
        id: 'cq-3d', no: '12', title: 'CodeQuest 3D — Design & Build', short: 'CodeQuest 3D', status: 'open', game: 'cq-3d',
        desc: '3D ပုံသဏ္ဌာန် တည်ဆောက်ခြင်း — Position၊ Rotation၊ Scale၊ အိမ်၊ မြို့၊ ရိုဘော့၊ အာကာသယာဉ် ဒီဇိုင်း နဲ့ 3D Print (STL) ထုတ်ခြင်း — Level ၁၀၀', duration: 'Level 1–100',
        levels: [{ n: 1, name: 'CodeQuest 3D', desc: 'ကမ္ဘာ ၅ ခု · Level ၁၀၀', lessons: outline('cq3', [
          ['Shape Island — 3D အခြေခံ', 'Shape Island · Level 1–20', 'Cube၊ Sphere၊ X·Y·Z နဲ့ Position/Rotation/Scale'],
          ['City Builder — မြို့ ဒီဇိုင်း', 'City Builder · Level 21–40', 'အိမ်၊ အဆောက်အအုံ၊ မြို့ တည်ဆောက်'],
          ['Robot Factory — စက်ပိုင်း ဒီဇိုင်း', 'Robot Factory · Level 41–60', 'အစိတ်အပိုင်း ပေါင်းပြီး ရိုဘော့'],
          ['Space Adventure — အာကာသ အင်ဂျင်နီယာ', 'Space Adventure · Level 61–80', 'ဒုံးပျံ၊ ဂြိုဟ်၊ အာကာသ စခန်း'],
          ['Master Creator — တိကျမှု နဲ့ 3D Print', 'Master Creator · Level 81–100', 'တိုင်းတာ တိကျမှု၊ STL ထုတ်ပြီး 3D Print']
        ], 30) }]
      }
    ]
  }
];
// ---------- lookups ----------
const written = require('./written');
const deep = require('./deep');
const links = require('./links');
const renderVisuals = require('./visuals/render');
const visuals = Object.assign({}, require('./visuals/lcci'), require('./visuals/lcci-adv'));
const courses = [];
const allLessons = [];
for (const cat of categories) {
  for (const c of cat.courses) {
    c.category = cat.id;
    c.categoryName = cat.name;
    c.levels.forEach((lv) => lv.lessons.forEach((ls) => {
      if (!ls.content && written[ls.id]) ls.content = written[ls.id];
      const d = deep[ls.id];
      if (ls.content && d && !ls.content.deep) {
        ls.content.deep = d.deep; ls.content.examples = d.examples; ls.content.mistakes = d.mistakes; ls.content.practice = d.practice;
        ls.content.quiz = ls.content.quiz.concat(d.quiz);
        ls.minutes = Math.max(ls.minutes || 0, 30);
      }
      if (ls.content && links[ls.id] && !ls.content.links) ls.content.links = links[ls.id];
      if (ls.content && visuals[ls.id] && !ls.content.visualsHtml) ls.content.visualsHtml = renderVisuals(visuals[ls.id]);
    }));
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
