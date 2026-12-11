// 04 Advanced Office
const L = require('./_L');

module.exports = {
  'ao-01': L({
    wh: 'Styles — ခေါင်းစဉ်တွေကို "အမည်" ပေးပြီး တစ်ခါတည်း ပုံစံချ',
    w: 'Word မှာ ခေါင်းစဉ်တိုင်းကို Font size၊ Bold လက်နဲ့ လိုက်ပြင်မယ့်အစား <b>Heading 1</b>၊ <b>Heading 2</b> ဆိုတဲ့ <b>Style</b> ပေးထားရင် Style ကို တစ်နေရာ ပြင်တာနဲ့ ခေါင်းစဉ်အားလုံး တပြိုင်နက် ပြောင်းတယ်။ Style ပေးထားရင် <b>Table of Contents (မာတိကာ)</b> ကိုလည်း အလိုလို ထုတ်ပေးတယ်။',
    wx: 'စာမျက်နှာ ၃၀ ရှိတဲ့ ဝန်ထမ်းလက်စွဲ — ခေါင်းစဉ်အရောင် ပြောင်းချင်ရင် ၃၀ နေရာ လိုက်ပြင်စရာ မလို၊ Heading 1 Style ကို တစ်ကြိမ် ပြင်ရုံ။',
    yh: 'စာတမ်းရှည် = Style မရှိရင် ရှုပ်၊ Style ရှိရင် ၅ မိနစ်',
    y: 'အစီရင်ခံစာ၊ လက်စွဲစာအုပ်၊ Thesis လို စာတမ်းရှည်တွေမှာ Style သုံးမှ ပုံစံ တစ်သမတ်တည်း ဖြစ်ပြီး မာတိကာ၊ Navigation pane နဲ့ ခုန်ကူးတာ အလုပ်ဖြစ်တယ်။',
    hh: 'Style နဲ့ မာတိကာ ထည့်နည်း',
    rules: [
      ['Style ပေး', ['ခေါင်းစဉ်ကို Select → Home → <b>Heading 1</b>', 'ခေါင်းစဉ်ခွဲ → <b>Heading 2</b>', 'Style ပေါ် Right-click → <b>Modify</b> = အားလုံးပြောင်း']],
      ['မာတိကာ', ['Cursor ကို စာမျက်နှာ အစ ထား', '<b>References → Table of Contents</b>', 'စာပြင်ပြီးရင် → <b>Update Table</b>']]
    ],
    et: 'ဥပမာ — "ဝန်ထမ်းလက်စွဲ" စာတမ်း',
    steps: ['"၁။ အလုပ်ချိန်"၊ "၂။ ခွင့်စည်းမျဉ်း" → Heading 1', '"၂.၁ ကျန်းမာရေးခွင့်" → Heading 2', 'View → <b>Navigation Pane</b> ဖွင့် — ခေါင်းစဉ်တွေ ဘယ်ဘက်မှာ ပေါ်', 'References → Table of Contents → စာမျက်နှာနံပါတ်နဲ့ မာတိကာ ရ'],
    check: 'ခေါင်းစဉ်ကို လက်နဲ့ Bold လုပ်ထားရင် မာတိကာထဲ မပါဘူး — Style ပေးမှ ပါ',
    gl: [['Style', 'ပုံစံအမည်'], ['Heading', 'ခေါင်းစဉ်'], ['Table of Contents', 'မာတိကာ'], ['Navigation Pane', 'ခေါင်းစဉ်လမ်းညွှန်'], ['Modify', 'ပြင်ဆင်'], ['Section break', 'အပိုင်းခွဲ']],
    quiz: [
      ['ခေါင်းစဉ် ၃၀ ရဲ့ အရောင်ကို တစ်ခါတည်း ပြောင်းချင်ရင်?', ['တစ်ခုချင်း ပြင်', 'Heading Style ကို Modify', 'Find & Replace'], 1, 'Style ပြင်ရင် အဲဒီ Style သုံးထားတဲ့ နေရာအားလုံး ပြောင်းတယ်။', 'Style ရဲ့ အဓိက အားသာချက်ကို စဉ်းစားပါ။'],
      ['မာတိကာထဲ ခေါင်းစဉ် တစ်ခု မပါရင် ဘာကြောင့် ဖြစ်နိုင်လဲ?', ['Heading Style မပေးထားလို့', 'စာလုံး သေးလို့', 'အရောင် မတူလို့'], 0, 'မာတိကာက Heading Style ပေးထားတာကိုပဲ ယူတယ်။', 'မာတိကာ ဘယ်ကနေ ခေါင်းစဉ်တွေကို သိသလဲ စဉ်းစားပါ။'],
      ['စာပြင်ပြီး စာမျက်နှာနံပါတ် ပြောင်းသွားရင်?', ['မာတိကာ ပြန်ရိုက်', 'Update Table', 'ဘာမှ မလုပ်'], 1, 'Update Table နှိပ်ရင် နံပါတ် အသစ် ယူတယ်။', 'မာတိကာက အလိုလို မပြောင်းဘူး — ဘာနှိပ်ရမလဲ။']
    ],
    take: ['ခေါင်းစဉ် = Heading Style', 'Style Modify = အားလုံးပြောင်း', 'References → Table of Contents → Update']
  }),

  'ao-02': L({
    wh: 'Mail Merge — စာ တစ်စောင် ရေး၊ နာမည် ၁၀၀ နဲ့ ၁၀၀ စောင် ထုတ်',
    w: '<b>Mail Merge</b> က Word စာ (ပုံစံ) နဲ့ Excel စာရင်း (နာမည်၊ လိပ်စာ) ကို ပေါင်းပြီး လူတစ်ယောက်ချင်းစီအတွက် စာ သီးသန့် ထုတ်ပေးတယ်။ စာထဲမှာ <b>«နာမည်»</b> လို <b>Merge field</b> တွေ ထည့်ထားရင် အဲဒီနေရာမှာ စာရင်းထဲက တန်ဖိုး အစားထိုး ဝင်တယ်။',
    wx: 'သင်တန်းဆင်း လက်မှတ် (Certificate) ၅၀ ကို နာမည်တစ်ခုချင်း ရိုက်ပြင်စရာ မလို — Excel စာရင်း တစ်ခုနဲ့ ၅ မိနစ်အတွင်း ထုတ်ပြီး။',
    yh: 'နာရီချီ အလုပ်ကို မိနစ်ပိုင်း',
    y: 'ဖိတ်စာ၊ လစာစလစ်၊ ဝယ်သူ ကျေးဇူးတင်စာ၊ Certificate — နာမည်ပဲ ကွဲပြီး ကျန်တာ အတူတူ ဖြစ်တဲ့ စာတွေ အားလုံးမှာ သုံးလို့ရတယ်။ လက်နဲ့ ရိုက်ရင် စာလုံးပေါင်း မှားနိုင်ပေမဲ့ Merge က မမှားဘူး။',
    hh: 'Mail Merge ၄ ဆင့်',
    rules: [
      ['ပြင်ဆင်', ['Excel — ခေါင်းစဉ်တန်း (Name, Course, Date)', 'Word — စာပုံစံ ရေး', 'Excel မှာ အတန်းလွတ် မရှိရ']],
      ['ပေါင်း', ['<b>Mailings → Select Recipients</b> → Use an Existing List', '<b>Insert Merge Field</b> → Name', '<b>Preview Results</b> → <b>Finish & Merge</b>']]
    ],
    et: 'ဥပမာ — LCCI သင်တန်းဆင်း Certificate',
    steps: ['Excel — Name | Level | Date ကော်လံ ၃ ခု၊ ကျောင်းသား ၂၅ ယောက်', 'Word — "ဤလက်မှတ်ကို «Name» အား LCCI «Level» အောင်မြင်ကြောင်း…"', 'Preview Results နဲ့ ▶ ခလုတ်ဖြင့် တစ်ယောက်ချင်း စစ်', 'Finish & Merge → Edit Individual Documents → စာမျက်နှာ ၂၅ ခု ရ'],
    table: [['Name', 'Level', 'Date'], ['Ma Aye Aye', 'Level 1', '15.3.2027'], ['Mg Kyaw Zin', 'Level 1', '15.3.2027'], ['Sai Noung', 'Level 2', '20.3.2027']],
    check: 'Print မထုတ်ခင် Preview Results နဲ့ ၂–၃ စောင် စစ်ပါ',
    gl: [['Mail Merge', 'စာပေါင်းထုတ်ခြင်း'], ['Data source', 'စာရင်းဖိုင်'], ['Merge field', 'အစားထိုးနေရာ «»'], ['Recipients', 'လက်ခံသူများ'], ['Preview', 'ကြိုကြည့်'], ['Finish & Merge', 'ထုတ်ယူ']],
    quiz: [
      ['Mail Merge မှာ နာမည်စာရင်း ဘယ်မှာ ထားလေ့ရှိလဲ?', ['PowerPoint', 'Excel', 'Paint'], 1, 'Excel စာရင်းက Data source ဖြစ်တယ်။', 'ကော်လံ၊ အတန်းနဲ့ စာရင်းထိန်းတဲ့ program ပါ။'],
      ['«Name» ဆိုတာ ဘာလဲ?', ['Merge field', 'Style', 'Hyperlink'], 0, 'Merge field — Excel က တန်ဖိုး ဝင်မယ့်နေရာ။', '«» ထဲက စာက Excel ကော်လံ ခေါင်းစဉ်နဲ့ ကိုက်တယ်။'],
      ['Print မထုတ်ခင် ဘာလုပ်သင့်လဲ?', ['Preview Results', 'Excel ဖျက်', 'Font ပြောင်း'], 0, 'ကြိုကြည့်ပြီး မှားတာ ရှိမရှိ စစ်ရမယ်။', 'စက္ကူ ၅၀ ဖြုန်းမိမှာ မလိုလားရင် ဘာအရင် လုပ်မလဲ။']
    ],
    take: ['Word ပုံစံ + Excel စာရင်း = စာ အစောင်ရေ အများ', '«Field» နေရာမှာ တန်ဖိုး အစားထိုး', 'Preview နဲ့ အရင်စစ်']
  }),

  'ao-03': L({
    wh: 'Data Validation က မှားမဝင်အောင် တား၊ Conditional Formatting က အရေးကြီးတာကို ထင်ရှားအောင် ပြ',
    w: '<b>Data Validation</b> — Cell ထဲ ထည့်ခွင့်ကို ကန့်သတ်တယ် (Dropdown စာရင်း၊ 0 ထက်ကြီးတဲ့ ဂဏန်းပဲ၊ ရက်စွဲပဲ)။ <b>Conditional Formatting</b> — စည်းမျဉ်းနဲ့ ကိုက်တဲ့ Cell ကို အရောင် အလိုလို ပြောင်းတယ် (စတော့နည်းရင် အနီ)။',
    wx: 'စတော့ဇယားမှာ အရေအတွက် 3 အောက် ရောက်တဲ့ ပစ္စည်းတွေ အနီရောင် ဖြစ်သွားလို့ ဆိုင်မန်နေဂျာက မှာရမယ့်ဟာကို တစ်ချက်ကြည့်ရုံနဲ့ သိတယ်။',
    yh: 'အမှား တားဆီး + ပြဿနာ ချက်ချင်း မြင်',
    y: 'ဝန်ထမ်း ၄–၅ ယောက် တူတူ ဖြည့်တဲ့ ဇယားမှာ "YGN"၊ "Yangon"၊ "ygn" ဆိုပြီး ရောရေးရင် SUMIF မှားတယ်။ Dropdown နဲ့ ကန့်သတ်ရင် အမြဲ မှန်တယ်။',
    hh: 'ထည့်နည်း',
    rules: [
      ['Data Validation', ['<b>Data → Data Validation</b>', 'Allow: <b>List</b> → Source: YGN,TGI,TCL', 'Allow: <b>Whole number</b> → greater than 0']],
      ['Conditional Formatting', ['<b>Home → Conditional Formatting</b>', '<b>Highlight Cells Rules → Less Than</b> 3 → အနီ', '<b>Data Bars / Color Scales</b> — ဂဏန်း အကြီးအသေး မြင်သာ']]
    ],
    et: 'ဥပမာ — စတော့ဇယား',
    steps: ['B ကော်လံ (ဆိုင်) → Data Validation → List: YGN,TGI,TCL', 'C ကော်လံ (အရေ) → Whole number ≥ 0', 'C ကော်လံ → Conditional Formatting → Less Than 3 → Light Red Fill', 'D ကော်လံ (ငွေ) → Data Bars'],
    table: [['ပစ္စည်း', 'ဆိုင်', 'အရေ', 'အခြေအနေ'], ['SSD 512GB', 'YGN', '12', 'ပုံမှန်'], ['RAM 8GB', 'TCL', '2', '🔴 အနီ'], ['Charger', 'TGI', '0', '🔴 အနီ']],
    check: 'Validation က အသစ်ထည့်တာကိုပဲ တားတယ် — ရှိပြီးသား မှားတာကို Data → Circle Invalid Data နဲ့ ရှာ',
    gl: [['Data Validation', 'ထည့်ခွင့် ကန့်သတ်'], ['List', 'ရွေးစရာစာရင်း'], ['Input message', 'ညွှန်ကြားစာ'], ['Error alert', 'အမှားသတိပေးစာ'], ['Conditional Formatting', 'အခြေအနေအလိုက် ပုံစံ'], ['Data Bars', 'ဂဏန်းတိုင်'] ],
    quiz: [
      ['ဆိုင်နာမည်ကို ရွေးစရာ ၃ ခုထဲကပဲ ရွေးခိုင်းချင်ရင်?', ['Conditional Formatting', 'Data Validation → List', 'Merge'], 1, 'List နဲ့ Dropdown လုပ်တယ်။', 'ထည့်ခွင့်ကို ကန့်သတ်တာ ဘယ် feature လဲ။'],
      ['စတော့ 3 အောက်ကို အနီပြချင်ရင်?', ['Highlight Cells Rules → Less Than', 'Data Validation', 'Sort'], 0, 'Conditional Formatting → Less Than 3။', 'အရောင် အလိုလို ပြောင်းတာ ဘယ် feature လဲ။'],
      ['Validation မထည့်ခင်က ရှိပြီးသား အမှားတွေကို ဘယ်လိုရှာမလဲ?', ['Circle Invalid Data', 'Ctrl+Z', 'Refresh'], 0, 'Data Validation → Circle Invalid Data နဲ့ ဝိုင်းပြတယ်။', 'Validation က အဟောင်းတွေကို အလိုလို မစစ်ဘူး။']
    ],
    take: ['Validation = မှားမဝင်အောင် တား', 'Conditional Formatting = အရေးကြီးတာ အရောင်ပြ', 'Dropdown နဲ့ စာလုံးပေါင်း တူအောင်']
  }),

  'ao-04': L({
    wh: 'Chart — ဂဏန်းတွေကို ပုံနဲ့ ပြောပြ',
    w: 'Chart အမျိုးအစား မှန်ရွေးရင် ပြောချင်တာ ချက်ချင်း နားလည်တယ်။ <b>Column / Bar</b> — နှိုင်းယှဉ်၊ <b>Line</b> — အချိန်နဲ့ ပြောင်းလဲမှု (Trend)၊ <b>Pie</b> — တစ်ခုလုံးထဲက အချိုး (အပိုင်း ၅ ခုထက် မပို)။',
    wx: '"ဆိုင် ၃ ဆိုင်ထဲ ဘယ်ဆိုင် အရောင်းအကောင်းဆုံးလဲ" → Column chart · "၁၂ လအတွင်း အရောင်း တက်လား ကျလား" → Line chart။',
    yh: 'ဇယား ၁၀ ကြောင်းထက် Chart တစ်ခုက ပိုမြန်မြန် နားလည်',
    y: 'မန်နေဂျာ၊ ပိုင်ရှင်တွေက အချိန်နည်းတယ်။ Report မှာ Chart ကောင်းကောင်း ပါရင် ဆုံးဖြတ်ချက် မြန်မြန် ချနိုင်တယ်။',
    hh: 'Chart ရွေးနည်းနဲ့ လှအောင်လုပ်နည်း',
    rules: [
      ['ဘယ် Chart', ['နှိုင်းယှဉ် → <b>Column / Bar</b>', 'အချိန်အလိုက် → <b>Line</b>', 'အချိုး (≤ ၅ ပိုင်း) → <b>Pie / Doughnut</b>']],
      ['ရှင်းအောင်', ['ခေါင်းစဉ်ကို "ပြောချင်တဲ့ အချက်" နဲ့ ရေး', 'Gridline၊ 3D effect ဖယ်', 'အရေးကြီးတဲ့ Bar ကိုပဲ အရောင်ရင့်']]
    ],
    et: 'ဥပမာ — ဆိုင်အလိုက် Dec အရောင်း Column chart',
    steps: ['ဆိုင်နဲ့ ရောင်းရငွေ ကော်လံ ၂ ခုကို Select', '<b>Insert → Recommended Charts → Clustered Column</b>', 'ခေါင်းစဉ် "YGN က အရောင်း၏ ၅၀% ယူ" လို့ ပြောင်း', '<b>Chart Elements (+)</b> → Data Labels ဖွင့်၊ Gridlines ပိတ်'],
    table: [['ပြောချင်တာ', 'Chart'], ['ဆိုင် ၃ ခု နှိုင်းယှဉ်', 'Column'], ['၁၂ လ Trend', 'Line'], ['အသုံးစရိတ် အချိုး', 'Pie'], ['ပစ္စည်း ၁၅ မျိုး အစဉ်လိုက်', 'Bar (အလျားလိုက်)']],
    check: 'Pie ကို အပိုင်း ၁၀ ခုနဲ့ မသုံးပါ — ဖတ်မရတော့ဘူး',
    gl: [['Chart', 'ဂရပ်ပုံ'], ['Axis', 'ဝင်ရိုး'], ['Legend', 'အညွှန်း'], ['Data label', 'တန်ဖိုး စာတမ်း'], ['Trend', 'ဦးတည်ရာ'], ['Gridline', 'နောက်ခံမျဉ်း']],
    quiz: [
      ['၁၂ လအတွင်း အရောင်း ဘယ်လို ပြောင်းလဲလဲ ပြချင်ရင်?', ['Pie', 'Line', 'Bar'], 1, 'Line chart က အချိန်နဲ့ ပြောင်းလဲမှုကို အကောင်းဆုံး ပြတယ်။', 'အချိန်အလိုက် Trend ပြတဲ့ Chart ကို စဉ်းစားပါ။'],
      ['Pie chart ကို ဘယ်အချိန် မသုံးသင့်လဲ?', ['အပိုင်း ၃ ခု', 'အပိုင်း ၁၂ ခု', 'ရာခိုင်နှုန်း ပြချင်ရင်'], 1, 'အပိုင်းများရင် အရွယ် နှိုင်းယှဉ်ရ ခက်တယ်။', 'အပိုင်း ၁၂ ပိုင်း ပါတဲ့ ကိတ်မုန့်ကို စိတ်ကူးကြည့်ပါ။'],
      ['Chart ခေါင်းစဉ် ဘယ်ဟာ ပိုကောင်းလဲ?', ['"Chart 1"', '"Sales"', '"YGN က အရောင်း၏ ၅၀% ယူ"'], 2, 'ပြောချင်တဲ့ အချက်ကို ခေါင်းစဉ်မှာ တိုက်ရိုက်ပြောတယ်။', 'ကြည့်သူ ဘာကို သိစေချင်လဲ ခေါင်းစဉ်မှာ ရေးပါ။']
    ],
    take: ['နှိုင်းယှဉ် Column၊ Trend Line၊ အချိုး Pie', 'ခေါင်းစဉ် = ပြောချင်တဲ့ အချက်', 'အလှဆင် နည်းလေ ရှင်းလေ']
  }),

  'ao-05': L({
    wh: 'Slide Master — Slide အားလုံးရဲ့ "မူလပုံစံ"',
    w: '<b>Slide Master</b> မှာ Logo၊ Font၊ အရောင်၊ နောက်ခံ တစ်ကြိမ်ပဲ ထည့်ရင် Slide အားလုံးမှာ အလိုလို ပေါ်တယ်။ <b>View → Slide Master</b> နဲ့ ဝင်တယ်။ Layout အမျိုးမျိုး (ခေါင်းစဉ် Slide၊ ပုံ + စာ Slide) ကိုလည်း ဒီမှာ ပြင်တယ်။',
    wx: 'ကုမ္ပဏီ Logo ကို Slide ၄၀ ရဲ့ ညာဘက်ထောင့်မှာ တစ်ခုချင်း Copy-Paste လုပ်စရာ မလို — Slide Master မှာ တစ်ကြိမ် ထည့်ရုံ။',
    yh: 'Brand ပုံစံ တစ်သမတ်တည်း၊ ပြင်ရတာ လွယ်',
    y: 'ဝန်ထမ်း အများကြီး Slide လုပ်တဲ့အခါ Master template တစ်ခုတည်း သုံးရင် ကုမ္ပဏီရဲ့ တင်ပြချက်တိုင်း ပုံစံ တူပြီး Professional ဖြစ်တယ်။',
    hh: 'Slide Master ပြင်နည်း',
    rules: [
      ['Master ထဲ', ['<b>View → Slide Master</b>', 'အပေါ်ဆုံး Slide (Master) = အားလုံးကို သက်ရောက်', 'အောက်က Layout = အမျိုးအစားတစ်ခုစီ']],
      ['ထည့်သင့်တာ', ['Logo (ထောင့်တစ်ထောင့်)', 'Theme Fonts နဲ့ Colors (Design → Variants)', 'Footer — ကုမ္ပဏီအမည်၊ Slide နံပါတ်']]
    ],
    et: 'ဥပမာ — PM Training Center Template',
    steps: ['View → Slide Master → အပေါ်ဆုံး Master ကို ရွေး', 'Insert → Picture → PM logo ကို ညာဘက်အပေါ်ထောင့်', 'Colors → Customize → ကုမ္ပဏီ အပြာ #0E2340', 'Close Master View → File → Save As → <b>PowerPoint Template (.potx)</b>'],
    check: 'Normal view မှာ Logo ကို Click လို့ မရရင် — မှန်တယ်၊ Master ထဲမှာ ရှိနေလို့',
    gl: [['Slide Master', 'Slide မူလပုံစံ'], ['Layout', 'နေရာချပုံ'], ['Placeholder', 'နေရာလွတ်ဘောင်'], ['Theme', 'ပုံစံအစုံ'], ['Template (.potx)', 'ပုံစံဖိုင်'], ['Footer', 'အောက်ခြေစာ']],
    quiz: [
      ['Logo ကို Slide အားလုံးမှာ ပေါ်စေချင်ရင် ဘယ်မှာ ထည့်မလဲ?', ['Slide 1', 'Slide Master', 'Notes'], 1, 'Master ထဲထည့်ရင် Slide အားလုံးမှာ ပေါ်တယ်။', 'Slide အားလုံးရဲ့ မူလပုံစံက ဘယ်မှာလဲ။'],
      ['ကုမ္ပဏီ Template အဖြစ် သိမ်းချင်ရင် ဘာ format?', ['.pptx', '.potx', '.pdf'], 1, '.potx က Template ဖိုင်ပါ။', 'T = Template။'],
      ['Normal view မှာ Logo ကို ရွှေ့လို့ မရရင် ဘာကြောင့်လဲ?', ['Master ထဲမှာ ရှိလို့', 'ပုံ ပျက်နေလို့', 'Font မရှိလို့'], 0, 'Master ပေါ်က ပစ္စည်းကို Master View ထဲမှာပဲ ပြင်ရတယ်။', 'View → Slide Master ထဲ ဝင်ကြည့်ပါ။']
    ],
    take: ['Master တစ်ကြိမ် ပြင် = Slide အားလုံး ပြောင်း', 'Logo၊ Font၊ အရောင် Master ထဲ', '.potx Template အဖြစ် သိမ်း']
  }),

  'ao-06': L({
    wh: 'Animation က အချက်တွေကို တစ်ခုချင်း ပေါ်စေ၊ Presenter view က ပြောသူကို ကူညီ',
    w: '<b>Animation</b> — Slide ထဲက စာ၊ ပုံကို ပေါ်ပုံ ထည့်တယ်။ <b>Transition</b> — Slide တစ်ခုနဲ့ တစ်ခုကြား ကူးပုံ။ <b>Presenter view</b> — ပရိသတ်က Slide ကိုပဲ မြင်ပြီး ကိုယ်က Notes၊ နောက် Slide၊ အချိန်ကို မြင်ရတယ်။',
    wx: 'အချက် ၄ ချက် တစ်ခါတည်း ပေါ်နေရင် ပရိသတ်က ရှေ့ဆက် ဖတ်နေမယ်။ တစ်ချက်ချင်း ပေါ်စေရင် ကိုယ်ပြောနေတဲ့ အချက်ကို နားထောင်တယ်။',
    yh: 'Animation နည်းနည်း၊ ရည်ရွယ်ချက်ရှိရှိ',
    y: 'Animation များလွန်းရင် အာရုံ ပြန့်ပြီး Professional မဖြစ်ဘူး။ <b>Fade</b>၊ <b>Appear</b> လို ရိုးရိုး Animation တွေကို အချက်တစ်ခုချင်း ပေါ်ဖို့ပဲ သုံးတာ အကောင်းဆုံး။',
    hh: 'ထည့်နည်းနဲ့ တင်ပြနည်း',
    rules: [
      ['Animation', ['စာဘောင် Select → <b>Animations → Fade</b>', 'Effect Options → <b>By Paragraph</b>', '<b>Animation Pane</b> — အစဉ်၊ အချိန် ပြင်']],
      ['တင်ပြ', ['Notes ထဲမှာ ပြောမယ့်အချက် ရေး', 'Slide Show → <b>Use Presenter View</b>', '<b>B</b> = မျက်နှာပြင် အမည်း၊ နံပါတ် + Enter = Slide ခုန်']]
    ],
    et: 'ဥပမာ — "သင်တန်း အကျိုးကျေးဇူး ၃ ချက်" Slide',
    steps: ['အချက် ၃ ချက် စာဘောင်ကို Select', 'Animations → Fade → Effect Options → By Paragraph', 'Notes မှာ အချက်တစ်ခုစီအတွက် ဥပမာ တစ်ခုစီ ရေး', 'Projector ချိတ် → F5 → Presenter view မှာ Notes မြင်'],
    table: [['ခလုတ်', 'အလုပ်'], ['→ / Space', 'ရှေ့ဆက်'], ['←', 'နောက်ပြန်'], ['B', 'မျက်နှာပြင် အမည်း'], ['5 + Enter', 'Slide 5 သို့'], ['Esc', 'ရပ်']],
    check: 'Slide တစ်ချပ်မှာ Animation ၃ မျိုးထက် မပိုစေရ',
    gl: [['Animation', 'လှုပ်ရှားမှု'], ['Transition', 'Slide ကူးပုံ'], ['Animation Pane', 'Animation စာရင်း'], ['Notes', 'ပြောသူမှတ်စု'], ['Presenter view', 'ပြောသူ မြင်ကွင်း'], ['Rehearse timings', 'အချိန်မှတ် လေ့ကျင့်']],
    quiz: [
      ['အချက်တွေကို တစ်ချက်ချင်း ပေါ်စေချင်ရင် Effect Options မှာ?', ['As One Object', 'By Paragraph', 'All at Once'], 1, 'By Paragraph က စာပိုဒ်တစ်ခုချင်း ပေါ်စေတယ်။', 'စာပိုဒ် (Paragraph) တစ်ခုချင်း ဆိုတဲ့ Option ကို ရွေးပါ။'],
      ['တင်ပြနေစဉ် မျက်နှာပြင်ကို ခဏ အမည်းထားချင်ရင်?', ['B', 'W', 'Esc'], 0, 'B = Black screen၊ ပြန်နှိပ်ရင် ပြန်ပေါ်။', 'Black ရဲ့ ပထမ စာလုံး။'],
      ['ပရိသတ် မမြင်ဘဲ ကိုယ်တစ်ယောက်တည်း Notes မြင်ချင်ရင်?', ['Presenter view', 'Reading view', 'Outline view'], 0, 'Presenter view က ပြောသူ Monitor မှာ Notes ပြတယ်။', 'Presenter = ပြောသူ။']
    ],
    take: ['Animation — ရိုးရိုး၊ တစ်ချက်ချင်း', 'Notes ရေး၊ Presenter view သုံး', 'B အမည်း၊ နံပါတ်+Enter ခုန်']
  }),

  'ao-07': L({
    wh: 'Cloud — ဖိုင်ကို Internet ပေါ်မှာ သိမ်း၊ ဘယ်ကမဆို ဖွင့်၊ အတူ ပြင်',
    w: '<b>OneDrive</b> (Microsoft) နဲ့ <b>Google Drive</b> က ဖိုင်တွေကို Online မှာ သိမ်းတယ်။ ကွန်ပျူတာ ပျက်လည်း ဖိုင် မပျောက်ဘူး။ Link နဲ့ မျှဝေပြီး Word၊ Excel ကို လူအများ တပြိုင်နက် ပြင်လို့ရတယ် (<b>Co-authoring</b>)။',
    wx: 'ဖိုင်ကို Email နဲ့ "Report_final_v3_ပြင်ပြီး.docx" ဆိုပြီး အကြိမ်ကြိမ် ပို့စရာ မလို — Link တစ်ခုထဲ၊ ဖိုင်တစ်ခုထဲ။',
    yh: 'ဖိုင်မပျောက်၊ Version မရော',
    y: 'Hard disk ပျက်တာ၊ Laptop ပျောက်တာ၊ Virus ဝင်တာ ဖြစ်ရင်လည်း Cloud ပေါ်က ဖိုင်က ရှိနေတယ်။ အဖွဲ့လိုက် အလုပ်လုပ်တဲ့အခါ နောက်ဆုံး ဗားရှင်းကို အမြဲ မြင်ရတယ်။',
    hh: 'သုံးနည်းနဲ့ လုံခြုံရေး',
    rules: [
      ['သိမ်း / မျှဝေ', ['Word → File → Save As → <b>OneDrive</b>', 'ညာဘက်အပေါ် <b>Share</b> → Email ထည့်', '"Can edit" / "Can view" ရွေး']],
      ['လုံခြုံရေး', ['"Anyone with the link" ကို သတိထား', 'ဝန်ထမ်း ထွက်ရင် Access ဖြုတ်', 'ဖိုင်အရေးကြီး → <b>Version history</b> နဲ့ ပြန်ယူ']]
    ],
    et: 'ဥပမာ — လစဉ် အစီရင်ခံစာကို အဖွဲ့ ၃ ယောက် တူတူရေး',
    steps: ['Report.docx ကို OneDrive ထဲ သိမ်း', 'Share → မန်နေဂျာ ၂ ယောက် Email → Can edit', 'တစ်ယောက်ချင်း ကိုယ့်အပိုင်း ရေး — ညာဘက်အပေါ်မှာ တခြားသူ ရေးနေတာ မြင်ရ', '<b>Review → Comment</b> နဲ့ မေးခွန်း ချန်'],
    check: 'Link ကို Facebook / Group မှာ မတင်ခင် Permission ကို ပြန်စစ်',
    gl: [['Cloud', 'Online သိုလှောင်ရာ'], ['OneDrive', 'Microsoft Cloud'], ['Sync', 'ထပ်တူပြု'], ['Co-authoring', 'တပြိုင်နက် အတူပြင်'], ['Permission', 'ခွင့်ပြုချက်'], ['Comment', 'မှတ်ချက်']],
    quiz: [
      ['Laptop ပျက်သွားရင် Cloud ထဲက ဖိုင်?', ['ပျောက်မယ်', 'ရှိနေမယ်', 'တစ်ဝက်ပဲ ကျန်'], 1, 'Cloud ပေါ်မှာ သိမ်းထားလို့ စက်ပျက်လည်း မပျောက်ဘူး။', 'ဖိုင်က ဘယ်မှာ သိမ်းထားလဲ စဉ်းစားပါ။'],
      ['ဝန်ထမ်း အလုပ်ထွက်သွားရင် ဘာလုပ်သင့်လဲ?', ['Access ဖြုတ်', 'ဘာမှ မလုပ်', 'ဖိုင် ဖျက်'], 0, 'Permission ဖြုတ်ရင် ဆက်မဖွင့်နိုင်တော့ဘူး။', 'လုပ်ငန်း ဖိုင်တွေ လုံခြုံအောင် ဘာလုပ်ရမလဲ။'],
      ['"Anyone with the link" ဆိုတာ?', ['Link ရတဲ့ ဘယ်သူမဆို ဖွင့်ရ', 'ဝန်ထမ်းပဲ ဖွင့်ရ', 'ကိုယ်တစ်ယောက်ပဲ'], 0, 'Link ပြန့်သွားရင် မသိသူပါ ဖွင့်နိုင်လို့ သတိထားရမယ်။', 'နာမည်ကိုက ဘယ်သူမဆို (Anyone) လို့ ပြောထားတယ်။']
    ],
    take: ['Cloud = ဖိုင်မပျောက်၊ ဘယ်ကမဆို', 'Share + Permission (edit / view)', 'Link မျှဝေရာမှာ သတိ']
  }),

  'ao-08': L({
    wh: 'Shortcut + Template = အလုပ် ၂ ဆ မြန်',
    w: 'Mouse နဲ့ Menu ထဲ ရှာမယ့်အစား <b>Keyboard shortcut</b> သုံးရင် စက္ကန့် အများကြီး သက်သာတယ်။ ထပ်ခါထပ်ခါ လုပ်ရတဲ့ စာ (Quotation၊ Invoice) ကို <b>Template</b> အဖြစ် သိမ်းထားရင် အစက ပြန်လုပ်စရာ မလိုဘူး။ Excel မှာ <b>Flash Fill (Ctrl+E)</b> က ပုံစံကို သင်ယူပြီး အလိုလို ဖြည့်ပေးတယ်။',
    wx: 'နာမည်အပြည့် "Ko Kyaw Khoung" ကနေ နာမည်ပဲ ခွဲချင်ရင် ပထမ တစ်ကြောင်း ရိုက်ပြပြီး Ctrl + E နှိပ် — ကျန်တာ အလိုလို။',
    yh: 'နေ့တိုင်း ၁၀ မိနစ် သက်သာ = တစ်နှစ် ရက် ၆ ရက်',
    y: 'Shortcut ၁၀ ခုလောက် ကျင့်သားရရင်ကို နေ့စဉ် အလုပ်ချိန် သိသိသာသာ သက်သာတယ်။ Template ကလည်း ပုံစံ တစ်သမတ်တည်း ဖြစ်စေတယ်။',
    hh: 'အသုံးအများဆုံး Shortcut',
    rules: [
      ['အားလုံးမှာ', ['<b>Ctrl+C / X / V</b> ကူး / ဖြတ် / ကပ်', '<b>Ctrl+Z / Y</b> နောက်ပြန် / ရှေ့ပြန်', '<b>Ctrl+F</b> ရှာ၊ <b>Ctrl+H</b> အစားထိုး']],
      ['Excel', ['<b>Ctrl+Arrow</b> ဇယားအဆုံး ခုန်', '<b>Ctrl+Shift+L</b> Filter', '<b>Alt+=</b> AutoSum၊ <b>Ctrl+E</b> Flash Fill']]
    ],
    et: 'ဥပမာ — Quotation Template',
    steps: ['Quotation တစ်ခု ပုံစံအပြည့် လုပ် (Logo၊ ဇယား၊ Formula)', 'နမူနာ ဂဏန်းတွေ ဖျက်', 'File → Save As → <b>Excel Template (.xltx)</b>', 'နောက်တစ်ခါ File → New → Personal → Quotation ကို ဖွင့် — အမြဲ အသစ်ဖိုင်'],
    table: [['လုပ်ချင်တာ', 'Mouse', 'Shortcut'], ['ကော်လံ ပေါင်း', 'Formulas → AutoSum', 'Alt + ='], ['Filter ဖွင့်', 'Data → Filter', 'Ctrl+Shift+L'], ['စကားလုံး အစားထိုး', 'Home → Replace', 'Ctrl + H']],
    check: 'တစ်ပတ်ကို Shortcut အသစ် ၃ ခု ကျင့်ပါ',
    gl: [['Shortcut', 'ခလုတ်အတို'], ['Template', 'ပုံစံဖိုင်'], ['Flash Fill', 'ပုံစံသင်ပြီး ဖြည့်'], ['AutoSum', 'အလိုအလျောက်ပေါင်း'], ['Find & Replace', 'ရှာ / အစားထိုး'], ['Quick Access Toolbar', 'အမြန်ခလုတ်တန်း']],
    quiz: [
      ['Excel မှာ ကော်လံ အမြန်ပေါင်းချင်ရင်?', ['Alt + =', 'Ctrl + S', 'Ctrl + P'], 0, 'Alt + = က AutoSum ပါ။', 'ပေါင်းခြင်းနဲ့ = သင်္ကေတ ဆက်စပ်တယ်။'],
      ['နာမည်အပြည့်ထဲက ရှေ့ဆုံးစကားလုံးကို ကော်လံ တစ်ခုလုံး ခွဲထုတ်ချင်ရင် အမြန်ဆုံးနည်း?', ['လက်နဲ့ ရိုက်', 'Flash Fill (Ctrl+E)', 'PivotTable'], 1, 'တစ်ကြောင်း ရိုက်ပြပြီး Ctrl+E။', 'Excel က ပုံစံကို သင်ယူပြီး ဖြည့်ပေးတဲ့ feature။'],
      ['Quotation ကို နေ့တိုင်း ပုံစံတူ အသစ်ဖွင့်ချင်ရင်?', ['Template (.xltx) သိမ်း', 'အဟောင်းကို ပြင်သုံး', 'ပရင့်ထုတ်ပြီး Photocopy'], 0, 'Template က ဖွင့်တိုင်း ဖိုင်အသစ် ဖြစ်လို့ အဟောင်း မပျက်ဘူး။', 'အဟောင်းကို ပြင်ရင် မှတ်တမ်းဟောင်း ပျောက်နိုင်တယ်။']
    ],
    take: ['Ctrl + C/V/Z/F/H — အခြေခံ', 'Alt+=, Ctrl+Shift+L, Ctrl+E — Excel', 'ထပ်လုပ်ရတဲ့စာ = Template']
  })
};
