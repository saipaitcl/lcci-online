// 06 AutoCAD 2D & 3D
const L = require('./_L');

module.exports = {
  'cad-01': L({
    wh: 'AutoCAD — အင်ဂျင်နီယာ၊ ဗိသုကာ ပုံကို တိကျစွာ ဆွဲတဲ့ ဆော့ဖ်ဝဲ',
    w: 'AutoCAD မှာ ပုံကို လက်တွေ့ အတိုင်းအတာ အတိအကျ (<b>1:1</b>) နဲ့ ဆွဲပြီး ပုံနှိပ်တဲ့အခါမှ Scale ချတယ်။ မျက်နှာပြင်မှာ <b>Ribbon</b> (Tool များ)၊ <b>Drawing area</b>၊ <b>Command line</b> (အမိန့်ရိုက်ရာ)၊ <b>Status bar</b> (Snap, Ortho) ရှိတယ်။ စတင်တာနဲ့ <b>UNITS</b> ကို mm (သို့) m သတ်မှတ်ရမယ်။',
    wx: 'အိမ်ဆောက်ဖို့ နံရံ ၁၂ ပေ ဆိုရင် AutoCAD ထဲမှာလည်း ၁၂ ပေ တိတိ ဆွဲ — စက္ကူပေါ် ထုတ်တဲ့အခါ 1:100 ချ။',
    yh: 'တိကျမှု — လက်ဆွဲပုံထက် အဆပေါင်းများစွာ',
    y: 'ဆောက်လုပ်ရေး၊ ပရိဘောဂ၊ စက်မှု — ပုံ မှားရင် ပစ္စည်း ဆုံးရှုံးတယ်။ AutoCAD ပုံက ပြင်ရ၊ ကူးရ၊ မျှဝေရ လွယ်ပြီး ဒသမ ကိန်း အထိ တိကျတယ်။',
    hh: 'စတင်ပြင်ဆင်ခြင်း',
    rules: [
      ['မျက်နှာပြင်', ['<b>Command line</b> — အမိန့် ရိုက် (L, C, REC)', '<b>Mouse wheel</b> — Zoom · Wheel ဖိဆွဲ = Pan', 'Double-click wheel = Zoom Extents']],
      ['Setting', ['<b>UNITS</b> → Millimeters', '<b>F8 Ortho</b> — ဒေါင်/အလျား တည့်တည့်', '<b>F3 Object Snap</b> — အစွန်း၊ အလယ်မှတ် ဖမ်း']]
    ],
    et: 'ဥပမာ — ဖိုင်အသစ် စတင်ခြင်း',
    steps: ['New → <b>acadiso.dwt</b> (Metric template)', 'Command line မှာ <b>UNITS</b> → Length: Decimal, Insertion: Millimeters', 'F3 Object Snap ဖွင့် → Endpoint, Midpoint, Center ✓', 'Save As → <b>.dwg</b>'],
    table: [['ခလုတ်', 'အလုပ်'], ['F3', 'Object Snap ဖွင့်/ပိတ်'], ['F8', 'Ortho'], ['F10', 'Polar tracking'], ['Esc', 'အမိန့် ဖျက်'], ['Enter / Space', 'အမိန့် အတည်ပြု / ထပ်လုပ်']],
    check: 'Space bar = Enter — အမိန့် ပြီးတိုင်း Space နှိပ်ရင် ထပ်ခေါ်လို့ရ',
    gl: [['DWG', 'AutoCAD ဖိုင်'], ['Command line', 'အမိန့်ရိုက်တန်း'], ['Units', 'တိုင်းတာယူနစ်'], ['Ortho', 'ဒေါင်/အလျား တည့်'], ['Object Snap', 'အမှတ်ဖမ်း'], ['Zoom Extents', 'ပုံအားလုံး ပြ']],
    quiz: [
      ['ဒေါင်လိုက်/အလျားလိုက် တည့်တည့် ဆွဲချင်ရင် ဘယ်ခလုတ်?', ['F3', 'F8', 'F10'], 1, 'F8 = Ortho mode။', 'Ortho = Orthogonal (ထောင့်မှန်)။'],
      ['AutoCAD မှာ ပုံကို ဘယ် Scale နဲ့ ဆွဲလဲ?', ['1:1 လက်တွေ့အတိုင်းအတာ', '1:100', 'ကြိုက်သလို'], 0, '1:1 နဲ့ ဆွဲ၊ ပုံနှိပ်မှ Scale ချ။', 'Model space မှာ အရွယ်အမှန်။'],
      ['ပုံအားလုံးကို မျက်နှာပြင်ပေါ် ပြချင်ရင်?', ['Mouse wheel Double-click', 'Ctrl + A', 'Esc'], 0, 'Zoom Extents — ပုံအားလုံး ပြတယ်။', 'Mouse wheel နဲ့ ဆိုင်တယ်။']
    ],
    take: ['1:1 နဲ့ ဆွဲ', 'UNITS သတ်မှတ်၊ F3 Snap၊ F8 Ortho', 'Space = Enter']
  }),

  'cad-02': L({
    wh: 'Line, Circle, Rectangle — ပုံတိုင်းရဲ့ အုတ်မြစ်',
    w: 'Command line မှာ အတိုကောက် ရိုက်ပြီး Enter (Space)။ <b>L</b> (Line)၊ <b>C</b> (Circle)၊ <b>REC</b> (Rectangle)၊ <b>PL</b> (Polyline — ဆက်တိုက်မျဉ်း တစ်ခုတည်း)၊ <b>A</b> (Arc)။ အတိုင်းအတာ ထည့်ရာမှာ <b>@x,y</b> (Relative) နဲ့ <b>@length&lt;angle</b> (Polar) ကို သုံးတယ်။',
    wx: 'စားပွဲ 1200 × 600 mm ကို REC → Click → @1200,600 ရိုက်ရုံနဲ့ တိတိကျကျ ရပြီ။',
    yh: 'ဂဏန်းနဲ့ ဆွဲ = Mouse နဲ့ ခန့်မှန်းစရာ မလို',
    y: 'Mouse နဲ့ Click ပြီး ခန့်မှန်းဆွဲရင် မတိကျဘူး။ Coordinate ရိုက်ထည့်တတ်ရင် ပုံ တိုင်း မီလီမီတာ အထိ တိကျတယ်။',
    hh: 'Coordinate ရိုက်နည်း',
    rules: [
      ['အမိန့်', ['<b>L</b> Line · <b>PL</b> Polyline', '<b>C</b> Circle → Radius / D Diameter', '<b>REC</b> Rectangle · <b>A</b> Arc']],
      ['Coordinate', ['<b>@500,0</b> — ညာ 500', '<b>@0,300</b> — အပေါ် 300', '<b>@400&lt;45</b> — 400 အရှည်၊ 45° ထောင့်', 'Ortho ဖွင့်ပြီး ဦးတည်ရာ ညွှန် + ဂဏန်း ရိုက်']]
    ],
    et: 'ဥပမာ — အခန်း 4000 × 3000 mm နံရံ အပြင်ဘက်',
    steps: ['<b>REC</b> → Click (0,0) → <b>@4000,3000</b>', 'တံခါးပေါက် နေရာ — <b>L</b> နဲ့ Snap Midpoint မှ စ', '<b>C</b> → တိုင် နေရာ Click → Radius 150', 'Zoom Extents နဲ့ စစ်'],
    table: [['အမိန့်', 'အတိုကောက်', 'ထည့်ရမည်'], ['Line', 'L', 'အမှတ် ၂ ခု'], ['Rectangle', 'REC', 'ထောင့် + @W,H'], ['Circle', 'C', 'Center + Radius'], ['Polyline', 'PL', 'အမှတ်များ → C (Close)']],
    check: 'Polyline က မျဉ်း အားလုံး Object တစ်ခုတည်း — ရွေ့ရ၊ Offset ရ လွယ်',
    gl: [['Line', 'မျဉ်း'], ['Polyline', 'ဆက်တိုက်မျဉ်း'], ['Coordinate', 'ကိုဩဒိနိတ်'], ['Relative (@)', 'နောက်ဆုံးအမှတ်မှ'], ['Polar (<)', 'အရှည်နဲ့ ထောင့်'], ['Radius', 'အချင်းဝက်']],
    quiz: [
      ['လက်ရှိ အမှတ်ကနေ ညာဘက် 2500 ဆွဲချင်ရင်?', ['@2500,0', '@0,2500', '2500,2500'], 0, 'x = 2500 (ညာ)၊ y = 0။', 'x က အလျားလိုက်၊ y က ဒေါင်လိုက်။'],
      ['Rectangle 900 × 2100 (တံခါး) ဆွဲရင် ဒုတိယအမှတ်?', ['@900,2100', '@2100,900', '900<2100'], 0, 'အကျယ် 900၊ အမြင့် 2100။', '@W,H — အကျယ် အရင်။'],
      ['@1000<90 ဆိုတာ ဘယ်ဘက်ကို?', ['ညာ', 'အပေါ်', 'ဘယ်'], 1, '90° = အပေါ်။ 0° ညာ၊ 180° ဘယ်၊ 270° အောက်။', 'AutoCAD မှာ 0° က ညာဘက်ကနေ ဆန့်ကျင်ဘက် နာရီလက်တံ လှည့်။']
    ],
    take: ['L, C, REC, PL, A', '@x,y Relative · @L<angle Polar', 'Space = Enter၊ Esc = ဖျက်']
  }),

  'cad-03': L({
    wh: 'Modify — ဆွဲပြီးသားကို ရွှေ့၊ ကူး၊ ဖြတ်၊ ပြိုင်မျဉ်း',
    w: 'ပုံဆွဲချိန်ရဲ့ ထက်ဝက်ကျော်က Modify အမိန့်တွေပါ။ <b>M</b> (Move)၊ <b>CO</b> (Copy)၊ <b>RO</b> (Rotate)၊ <b>MI</b> (Mirror)၊ <b>O</b> (Offset — ပြိုင်မျဉ်း)၊ <b>TR</b> (Trim — ဖြတ်)၊ <b>EX</b> (Extend — ဆန့်)၊ <b>F</b> (Fillet — ထောင့်ဆက်)၊ <b>E</b> (Erase)။',
    wx: 'နံရံ အပြင်မျဉ်း ဆွဲပြီး <b>Offset 230</b> (အုတ်နံရံ အထူ) လုပ်ရင် အတွင်းမျဉ်း ချက်ချင်း ရ — ပြီးရင် Trim နဲ့ တံခါးပေါက် ဖောက်။',
    yh: 'တစ်ခါဆွဲ၊ အကြိမ်ကြိမ် ပြန်သုံး',
    y: 'ပြတင်းပေါက် ၁၀ ပေါက် တူရင် တစ်ပေါက်ဆွဲပြီး Copy။ အိမ်ရဲ့ ဘယ်/ညာ တူရင် တစ်ခြမ်းဆွဲပြီး Mirror။ ဒါက AutoCAD ရဲ့ အားသာချက်ပါ။',
    hh: 'အသုံးအများဆုံး Modify',
    rules: [
      ['ရွှေ့ / ကူး', ['<b>M</b> Move — Base point → နေရာသစ်', '<b>CO</b> Copy — ဆက်တိုက် ကူး', '<b>MI</b> Mirror — မှန်ပြန်', '<b>RO</b> Rotate — ထောင့်']],
      ['ပုံဖော်', ['<b>O</b> Offset — အကွာ → Object → ဘက်', '<b>TR</b> Trim — Enter ပြီး ဖြတ်မည့်အပိုင်း Click', '<b>EX</b> Extend', '<b>F</b> Fillet R=0 — ထောင့် ညီညီ ဆက်']]
    ],
    et: 'ဥပမာ — အုတ်နံရံ 230 mm',
    steps: ['အခန်း အပြင်ဘက် REC 4000 × 3000 (Polyline)', '<b>O</b> → 230 → Rectangle ရွေး → အတွင်းဘက် Click', 'တံခါးပေါက် 900 အကျယ် — L နဲ့ နံရံ ဖြတ်မျဉ်း ၂ ကြောင်း', '<b>TR</b> → Enter → တံခါးပေါက်ထဲက မျဉ်းတွေ Click'],
    check: 'Offset ပြီး အတွင်းအခန်း = (4000 − 460) × (3000 − 460) = 3540 × 2540 mm',
    gl: [['Move', 'ရွှေ့'], ['Copy', 'ကူး'], ['Mirror', 'မှန်ပြန်'], ['Offset', 'ပြိုင်မျဉ်း'], ['Trim', 'ဖြတ်'], ['Fillet', 'ထောင့်ဆက်/ချော']],
    quiz: [
      ['နံရံ အထူ 230 mm ပြိုင်မျဉ်း ဆွဲရန်?', ['Copy', 'Offset', 'Mirror'], 1, 'Offset က အကွာ တိတိနဲ့ ပြိုင်မျဉ်း ဆွဲတယ်။', 'ပြိုင်မျဉ်း = Offset။'],
      ['အိမ်ရဲ့ တစ်ခြမ်းဆွဲပြီး နောက်တစ်ခြမ်း ရဖို့?', ['Mirror', 'Rotate', 'Extend'], 0, 'Mirror က မှန်ပြန် ပုံ ကူးပေးတယ်။', 'မှန်ထဲမှာ မြင်ရသလို။'],
      ['4000 × 3000 ကို အတွင်း 230 Offset — အတွင်း အကျယ်?', ['3770', '3540', '3080'], 1, 'နှစ်ဘက်လုံး 230 စီ — 4000 − 460 = 3540။', 'Offset က ဘက်တိုင်းကို ရွေ့တယ်။']
    ],
    take: ['M, CO, MI, RO — ရွှေ့ / ကူး', 'O Offset · TR Trim · F Fillet', 'တစ်ခါဆွဲ၊ ကူးပြီး ပြန်သုံး']
  }),

  'cad-04': L({
    wh: 'Dimension — ပုံပေါ်မှာ အတိုင်းအတာ ရေးပြ',
    w: 'ဆောက်လုပ်သူက ပုံကို ပေတံနဲ့ တိုင်းမှာ မဟုတ်ဘူး — <b>Dimension</b> ဂဏန်းကို ဖတ်မှာ။ <b>DLI</b> (Linear — ဒေါင်/အလျား)၊ <b>DAL</b> (Aligned — စောင်း)၊ <b>DRA / DDI</b> (Radius / Diameter)၊ <b>DAN</b> (Angular)၊ <b>DCO</b> (Continue — ဆက်တိုက်)။ <b>Dimension style (D)</b> မှာ စာလုံးအရွယ်၊ မြှားပုံစံ သတ်မှတ်တယ်။',
    wx: 'ပရိဘောဂဆရာက ဗီဒို ပုံကို ယူသွားပြီး ဂဏန်းအတိုင်း သစ်သားဖြတ်တယ် — ဂဏန်း တစ်ခု မှားရင် ပစ္စည်း ပြန်လုပ်ရ။',
    yh: 'Dimension = ပုံရဲ့ ဘာသာစကား',
    y: 'Dimension မရှိတဲ့ ပုံက လှပေမဲ့ ဆောက်လို့ မရဘူး။ AutoCAD Dimension က Object နဲ့ ချိတ်ထားလို့ Object ကို ဆန့်ရင် ဂဏန်း အလိုလို ပြောင်းတယ် (Associative)။',
    hh: 'Dimension ထည့်နည်း',
    rules: [
      ['အမိန့်', ['<b>DLI</b> — အမှတ် ၂ ခု Snap → နေရာချ', '<b>DCO</b> — ဆက်တိုက် Chain', '<b>DRA / DDI</b> — စက်ဝိုင်း Click', '<b>DAN</b> — မျဉ်း ၂ ကြောင်း Click']],
      ['စည်းမျဉ်း', ['Dimension ကို ပုံ အပြင်ဘက်မှာ', 'Dimension မျဉ်းတွေ မကျော်/မဖြတ်', 'Dimension Layer သီးသန့်', 'ဂဏန်းကို လက်နဲ့ မပြင်ရ (Override မလုပ်)']]
    ],
    et: 'ဥပမာ — အခန်း Dimension',
    steps: ['<b>D</b> → Style Modify → Text height 250 (1:100 ပုံနှိပ်ရင် 2.5 mm)', '<b>DLI</b> → အပြင်ထောင့် ၂ ခု Snap → အပေါ်မှာ 4000 နေရာချ', '<b>DCO</b> → ပြတင်းပေါက် အစွန်းတွေ ဆက် Click', 'ဘေးမှာ DLI 3000'],
    check: 'Text height = ပုံနှိပ်အရွယ် × Scale (2.5 mm × 100 = 250)',
    gl: [['Dimension', 'အတိုင်းအတာ'], ['Linear', 'ဖြောင့်'], ['Aligned', 'စောင်းညှိ'], ['Associative', 'Object နဲ့ ချိတ်'], ['Dimension style', 'ပုံစံ'], ['Extension line', 'ဆန့်မျဉ်း']],
    quiz: [
      ['စောင်းနေတဲ့ နံရံ အရှည်ကို တိုင်းရန်?', ['DLI', 'DAL', 'DAN'], 1, 'DAL (Aligned) က မျဉ်းနဲ့ ပြိုင် တိုင်းတယ်။', 'Linear က ဒေါင်/အလျားပဲ ပြတယ်။'],
      ['1:50 ပုံနှိပ်၊ စာလုံး 2.5 mm လိုချင် — Text height?', ['2.5', '50', '125'], 2, '2.5 × 50 = 125။', 'ပုံနှိပ်အရွယ် × Scale။'],
      ['Dimension ဂဏန်းကို လက်နဲ့ ပြင်ရေးရင် ဘာ ပြဿနာ?', ['ပုံပြင်ရင် ဂဏန်း မလိုက်ပြောင်း', 'အရောင်ပြောင်း', 'ဘာမှ မဖြစ်'], 0, 'Associative ပျက်ပြီး ပုံနဲ့ ဂဏန်း မကိုက်တော့ဘူး။', 'ပုံနဲ့ ဂဏန်း ကွဲလွဲရင် ဆောက်သူ ဘာယုံမလဲ။']
    ],
    take: ['DLI, DAL, DRA, DAN, DCO', 'Text height = mm × Scale', 'ဂဏန်း လက်နဲ့ မပြင်']
  }),

  'cad-05': L({
    wh: 'Layer — ပုံ အစိတ်အပိုင်း တစ်ခုစီကို အလွှာ ခွဲထား',
    w: '<b>LA</b> (Layer Properties) မှာ Layer တစ်ခုစီကို အမည်၊ အရောင်၊ မျဉ်းအမျိုးအစား (Linetype)၊ မျဉ်းအထူ (Lineweight) သတ်မှတ်တယ်။ Layer ကို <b>Off</b> (ဖျောက်)၊ <b>Freeze</b>၊ <b>Lock</b> (ပြင်မရ) လုပ်လို့ရတယ်။ Object ရဲ့ Property ကို <b>ByLayer</b> ထားရမယ်။',
    wx: 'လျှပ်စစ်ဆရာအတွက် ပုံထုတ်ရင် ပရိဘောဂ Layer ပိတ်၊ လျှပ်စစ် Layer ဖွင့် — ပုံတစ်ပုံတည်းကနေ ပုံမျိုးစုံ။',
    yh: 'ပုံရှုပ်လည်း စနစ်တကျ',
    y: 'နံရံ၊ တံခါး၊ ပရိဘောဂ၊ Dimension၊ စာ — အားလုံး Layer တစ်ခုတည်းမှာ ဆိုရင် ပြင်ရ ခက်တယ်။ Layer ခွဲထားရင် ရွေးရ၊ ဖျောက်ရ၊ အရောင်ပြောင်းရ လွယ်တယ်။',
    hh: 'Layer စနစ်',
    rules: [
      ['နမူနာ Layer', ['A-WALL — အဖြူ · 0.50 mm', 'A-DOOR / A-WIND — Cyan · 0.25', 'A-FURN — Grey · 0.18', 'A-DIM / A-TEXT — Green · 0.18', 'A-CENTER — Red · Center linetype']],
      ['ထိန်းချုပ်', ['💡 On/Off — မြင်/မမြင်', '❄ Freeze — ဖျောက် + မြန်', '🔒 Lock — ပြင်မရ၊ Snap ရ', 'Layer 0 မှာ မဆွဲ (Block အတွက်ပဲ)']]
    ],
    et: 'ဥပမာ — Layer ဆောက်ပြီး Object ရွှေ့',
    steps: ['<b>LA</b> → New Layer → A-WALL, A-DOOR, A-DIM ...', 'A-WALL ကို Set Current → နံရံ ဆွဲ', 'မှားဆွဲထားတဲ့ တံခါး ရွေး → Layer dropdown → A-DOOR', 'Properties မှာ Color/Linetype = ByLayer ဖြစ်မဖြစ် စစ်'],
    check: 'Object အရောင်ကို တိုက်ရိုက် မပြောင်းပါ — Layer အရောင်ကို ပြောင်း',
    gl: [['Layer', 'အလွှာ'], ['Linetype', 'မျဉ်းအမျိုးအစား'], ['Lineweight', 'မျဉ်းအထူ'], ['ByLayer', 'Layer အတိုင်း'], ['Freeze', 'အေးခဲ (ဖျောက်)'], ['Current layer', 'လက်ရှိ ဆွဲမည့် Layer']],
    quiz: [
      ['Layer ကို မြင်ရပေမဲ့ မှားပြင်မိမှာ စိုးရင်?', ['Off', 'Lock', 'Delete'], 1, 'Lock က မြင်ရ၊ Snap ရ၊ ပြင်မရ။', 'သော့ခတ်တာနဲ့ တူတယ်။'],
      ['Object Color ကို ဘာ ထားသင့်လဲ?', ['Red', 'ByLayer', 'ByBlock'], 1, 'ByLayer ဆိုရင် Layer ပြောင်းတာနဲ့ လိုက်ပြောင်းတယ်။', 'Layer အတိုင်း ဖြစ်စေချင်တယ်။'],
      ['ဗဟိုမျဉ်း (Center line) အတွက် Layer မှာ ဘာ သတ်မှတ်ရမလဲ?', ['Linetype → CENTER', 'Lineweight 2 mm', 'Color Black'], 0, 'မျဉ်းရှည်-တိုတို ပုံစံ Linetype။', 'မျဉ်းပုံစံ (Linetype) ကို ပြောင်းရမယ်။']
    ],
    take: ['အမျိုးအစားတိုင်း Layer သီးသန့်', 'Object = ByLayer', 'Off / Freeze / Lock']
  }),

  'cad-06': L({
    wh: 'Floor plan တစ်ခု အစအဆုံး — အခန်း ၂ ခန်း အိမ်',
    w: 'Floor plan ဆွဲ အစဉ် — <b>Grid / Center line</b> → <b>နံရံ</b> (Offset) → <b>တံခါး/ပြတင်းပေါက်</b> (Trim + Block) → <b>ပရိဘောဂ</b> → <b>Dimension</b> → <b>စာ</b> (အခန်းအမည်၊ ဧရိယာ)။ ထပ်သုံးမယ့် တံခါး၊ အိမ်သာ စတာတွေကို <b>Block (B)</b> လုပ်ပြီး <b>Insert (I)</b> နဲ့ ထည့်တယ်။',
    wx: '30 × 40 ပေ မြေကွက်မှာ အိပ်ခန်း ၂ ခန်း၊ ဧည့်ခန်း၊ မီးဖိုချောင်၊ ရေချိုးခန်း ပါတဲ့ အိမ်ပုံ — သင်ခန်းစာ ၂–၅ က အမိန့်တွေ အားလုံး ပေါင်းသုံးတယ်။',
    yh: 'သင်ခဲ့တာ အားလုံး ပေါင်းပြီး လက်တွေ့',
    y: 'ဖောက်သည်က Floor plan ကို ကြည့်ပြီး အခန်းအရွယ်၊ တံခါးနေရာ ဆုံးဖြတ်တယ်။ ကိုယ်ပိုင် Project တစ်ခု ပြီးမှ AutoCAD ကျွမ်းကျင်မှု တကယ် ယုံကြည်လာမယ်။',
    hh: 'Block နဲ့ အစဉ်',
    rules: [
      ['အစဉ်', ['Grid (A-GRID) — Column center', 'နံရံ — Offset 115 နှစ်ဘက် (230)', 'တံခါး / ပြတင်း — Trim + Block', 'Dim + Text']],
      ['Block', ['<b>B</b> → အမည် (DOOR-900) → Base point → Object ရွေး', '<b>I</b> → Block ရွေး → နေရာ / Rotation', 'Block တစ်ခု ပြင်ရင် (BEDIT) အားလုံး ပြောင်း']]
    ],
    et: 'ဥပမာ — အိပ်ခန်း 3600 × 3000 + တံခါး',
    steps: ['Grid line — အလျားလိုက် 0, 3000 · ဒေါင်လိုက် 0, 3600', 'Grid ကို Offset 115 နှစ်ဘက် → နံရံ 230 · Fillet R0 နဲ့ ထောင့်ပိတ်', 'တံခါး Block DOOR-900 (တံခါးရွက် + Arc) ကို Insert → Trim နဲ့ နံရံ ဖောက်', 'Text "အိပ်ခန်း 1 · 10.8 m²" (3.6 × 3.0)'],
    table: [['အခန်း', 'အရွယ် (m)', 'ဧရိယာ'], ['အိပ်ခန်း 1', '3.6 × 3.0', '10.8 m²'], ['အိပ်ခန်း 2', '3.0 × 3.0', '9.0 m²'], ['ဧည့်ခန်း', '4.5 × 4.0', '18.0 m²'], ['ရေချိုးခန်း', '1.8 × 2.0', '3.6 m²']],
    check: 'ဧရိယာကို AREA အမိန့် (သို့) Measure → Area နဲ့ စစ်',
    gl: [['Floor plan', 'အထပ်ပုံ'], ['Grid line', 'ဗဟိုမျဉ်းကွက်'], ['Block', 'ပြန်သုံးပုံ'], ['Insert', 'ထည့်'], ['BEDIT', 'Block ပြင်'], ['AREA', 'ဧရိယာ တိုင်း']],
    quiz: [
      ['တံခါး ၈ ပေါက် တူရင် ဘာ အကောင်းဆုံးလဲ?', ['တစ်ပေါက်ချင်း ဆွဲ', 'Block လုပ်ပြီး Insert', 'Explode'], 1, 'Block ပြင်ရင် ၈ ပေါက်လုံး ပြောင်းတယ်။', 'ပြန်သုံး + တပြိုင်နက် ပြင်။'],
      ['အခန်း 4.5 × 4.0 m — ဧရိယာ?', ['8.5 m²', '18.0 m²', '20.0 m²'], 1, '4.5 × 4.0 = 18 m²။', 'အလျား × အနံ။'],
      ['Floor plan အစဉ်မှာ ဘာ အရင်?', ['Dimension', 'Grid / Center line', 'ပရိဘောဂ'], 1, 'Grid က အခြေခံ — နံရံ အားလုံး အဲဒီပေါ် မူတည်တယ်။', 'အုတ်မြစ်ကနေ စပါ။']
    ],
    take: ['Grid → နံရံ → တံခါး → ပရိဘောဂ → Dim → Text', 'ထပ်သုံးတာ = Block', 'AREA နဲ့ ဧရိယာ စစ်']
  }),

  'cad-07': L({
    wh: '3D Modeling — 2D ပုံကို ထုထည်ရှိအောင်',
    w: 'Workspace ကို <b>3D Modeling</b> ပြောင်း။ 2D Closed shape (Polyline၊ Circle) ကို <b>EXT</b> (Extrude — အမြင့်တင်)၊ <b>REV</b> (Revolve — ဝင်ရိုးပတ်လည်)၊ <b>PRESSPULL</b> နဲ့ <b>Solid</b> ဖြစ်စေတယ်။ <b>UNI</b> (Union — ပေါင်း)၊ <b>SU</b> (Subtract — နုတ်)၊ <b>IN</b> (Intersect) နဲ့ Solid တွေ ပေါင်းစပ်တယ်။',
    wx: 'Floor plan ရဲ့ နံရံ Polyline ကို Extrude 3000 လုပ်ရင် အိမ်နံရံ 3D ချက်ချင်း ပေါ်လာ — ပြတင်းပေါက် Box တွေကို Subtract လုပ်ရင် အပေါက်ဖောက်ပြီး။',
    yh: 'ဖောက်သည်က 3D ကို ပိုနားလည်',
    y: 'အင်ဂျင်နီယာ မဟုတ်တဲ့ ဖောက်သည်တွေက 2D ပုံကို ဖတ်ရ ခက်တယ်။ 3D ပြရင် ချက်ချင်း နားလည်ပြီး ဆုံးဖြတ်ချက် မြန်တယ်။ 3D Print လုပ်ဖို့ STL လည်း ထုတ်လို့ရတယ်။',
    hh: '3D အမိန့်များ',
    rules: [
      ['ဖန်တီး', ['<b>EXT</b> — Shape → အမြင့်', '<b>REV</b> — Profile → ဝင်ရိုး → 360°', '<b>BOX / CYL / SPHERE</b> — ပုံသေ Solid']],
      ['ပေါင်းစပ် / ကြည့်', ['<b>UNI</b> ပေါင်း · <b>SU</b> နုတ် · <b>IN</b> ဆုံ', '<b>Shift + Wheel</b> — Orbit လှည့်ကြည့်', '<b>Visual style</b> — Realistic / Shaded']]
    ],
    et: 'ဥပမာ — နံရံ 3D + ပြတင်းပေါက်',
    steps: ['နံရံ 2D Polyline (Closed region) ကို <b>EXT</b> → 3000', 'ပြတင်းပေါက်နေရာ <b>BOX</b> 1200 × 300 × 1200 (နံရံ ဖောက်ထွက်အောင်) · အမြင့် 900 မှ', '<b>SU</b> → နံရံ ရွေး Enter → Box ရွေး Enter', 'Shift + Wheel နဲ့ လှည့်ကြည့် · Visual style Realistic'],
    check: 'Extrude မရရင် Shape က ပိတ်ထားလား (Closed) စစ် — PEDIT → Join',
    gl: [['Solid', 'ထုထည်ပုံ'], ['Extrude', 'အမြင့်တင်'], ['Revolve', 'လှည့်ဖန်တီး'], ['Union / Subtract', 'ပေါင်း / နုတ်'], ['Orbit', 'လှည့်ကြည့်'], ['STL', '3D Print ဖိုင်']],
    quiz: [
      ['ဖန်ခွက် ပုံစံ (အဝိုင်း) ကို Profile တစ်ခြမ်းကနေ ဖန်တီးရန်?', ['Extrude', 'Revolve', 'Subtract'], 1, 'Revolve က ဝင်ရိုးပတ်လည် လှည့်ပြီး အဝိုင်း Solid ဖြစ်စေတယ်။', 'ဝင်ရိုးပတ် လှည့်တာ။'],
      ['နံရံမှာ ပြတင်းပေါက် ဖောက်ရန်?', ['Union', 'Subtract', 'Intersect'], 1, 'နံရံ − Box = အပေါက်။', 'နုတ်တာ။'],
      ['Extrude လုပ်လို့ မရရင် ဖြစ်နိုင်ခြေ?', ['Shape မပိတ်', 'Layer Lock မဟုတ်', 'အရောင် မှား'], 0, 'Shape ပွင့်နေရင် Surface သာ (သို့) မရ — Closed ဖြစ်ရမယ်။', 'ပိတ်ထားတဲ့ ပုံမှ ထုထည် ဖြစ်တယ်။']
    ],
    take: ['EXT, REV — 2D → 3D', 'UNI, SU, IN — ပေါင်းစပ်', 'Shape Closed ဖြစ်ရ၊ Shift+Wheel လှည့်ကြည့်']
  }),

  'cad-08': L({
    wh: 'Layout & Plot — Scale မှန်အောင် စက္ကူ / PDF ထုတ်',
    w: 'ပုံကို <b>Model space</b> မှာ 1:1 ဆွဲပြီး <b>Layout (Paper space)</b> မှာ စက္ကူအရွယ် (A3)၊ <b>Title block</b> (ပုံအမည်၊ ဆွဲသူ၊ ရက်စွဲ၊ Scale) နဲ့ <b>Viewport</b> ကို ပြင်ဆင်တယ်။ Viewport ထဲမှာ Scale (1:100) သတ်မှတ်ပြီး <b>PLOT (Ctrl+P)</b> နဲ့ PDF / Printer ထုတ်တယ်။',
    wx: 'Model ထဲက 12 m အိမ်ကို A3 စက္ကူ (420 mm) ပေါ် 1:50 ချရင် 240 mm — ကွက်တိ ဝင်တယ်။',
    yh: 'Scale မှန်မှ ဆောက်သူက ပေတံနဲ့ တိုင်းလို့ရ',
    y: 'Scale မမှန်ရင် ပုံ အလုံးစုံ အသုံးမဝင်တော့ဘူး။ Layout စနစ် သုံးရင် ပုံတစ်ပုံတည်းကို Scale အမျိုးမျိုး (အိမ်တစ်ခုလုံး 1:100၊ မီးဖိုချောင် Detail 1:20) နဲ့ စာရွက်တစ်ရွက်ထဲ ပြနိုင်တယ်။',
    hh: 'Layout ပြင်ဆင်ပုံ',
    rules: [
      ['Layout', ['Layout tab → <b>Page Setup</b> → A3, DWG To PDF', 'Title block Insert', '<b>MV</b> Viewport ဆွဲ → Double-click ဝင် → Scale 1:100', 'Viewport ကို Lock']],
      ['Plot', ['<b>Ctrl + P</b> → Printer: DWG To PDF', 'Paper A3 · Plot area: Layout', 'Plot style: <b>monochrome.ctb</b> (အမည်း)', 'Preview → OK']]
    ],
    et: 'ဥပမာ — Scale ရွေးခြင်း',
    steps: ['အိမ် အရှည် 14 m = 14,000 mm', 'A3 အသုံးပြုရနေရာ ≈ 380 mm', '1:50 → 280 mm ✓ · 1:20 → 700 mm ✗', 'Viewport Scale 1:50 ရွေး'],
    table: [['Scale', 'သုံးနေရာ', '1 m ကို စက္ကူပေါ်'], ['1:200', 'Site plan', '5 mm'], ['1:100', 'Floor plan (ကြီး)', '10 mm'], ['1:50', 'Floor plan (သေး)', '20 mm'], ['1:20', 'Detail', '50 mm']],
    check: 'PDF ထုတ်ပြီး ပေတံ (Measure) နဲ့ 1 m = 20 mm (1:50) ဟုတ်မဟုတ် စစ်',
    gl: [['Model space', 'ပုံဆွဲနေရာ (1:1)'], ['Paper space / Layout', 'စက္ကူနေရာ'], ['Viewport', 'ပုံမြင်ပေါက်'], ['Title block', 'ခေါင်းစီးဘောင်'], ['Plot', 'ပုံထုတ်'], ['CTB', 'ပုံထုတ် အရောင်/အထူ ဇယား']],
    quiz: [
      ['Viewport Scale ကို ဘယ်မှာ သတ်မှတ်လဲ?', ['Model space', 'Layout ရဲ့ Viewport', 'Plot dialog သာ'], 1, 'Viewport ထဲမှာ Scale ရွေးပြီး Lock လုပ်တယ်။', 'စက္ကူပေါ်က ပေါက်လေးထဲမှာ။'],
      ['1:100 မှာ 5 m က စက္ကူပေါ် ဘယ်လောက်?', ['5 mm', '50 mm', '500 mm'], 1, '5,000 mm ÷ 100 = 50 mm။', 'mm ပြောင်းပြီး Scale နဲ့ စား။'],
      ['အမည်းဖြူ ထုတ်ချင်ရင် Plot style?', ['acad.ctb', 'monochrome.ctb', 'Grayscale.ctb'], 1, 'monochrome.ctb က အရောင်အားလုံး အမည်း။', 'Mono = တစ်ရောင်တည်း။']
    ],
    take: ['Model 1:1 · Layout မှာ Scale', 'Page Setup → Title block → Viewport → Lock', 'Ctrl+P → DWG To PDF → monochrome']
  })
};
