// 06 AutoCAD 2D & 3D — detailed sections
const D = require('./_D');

module.exports = {
  'cad-01': D({
    deep: [
      ['Interface အစိတ်အပိုင်း', '<b>Ribbon</b> (Home, Insert, Annotate…) · <b>Command line</b> (အောက်ခြေ — Command ရိုက်ပြီး AutoCAD မေးတာကို ဖတ်) · <b>Drawing area</b> · <b>Model / Layout</b> tabs · <b>Status bar</b> (Snap, Ortho, Polar ခလုတ်)။ Command line ပျောက်ရင် <b>Ctrl + 9</b>။ Command တိုင်းမှာ AutoCAD က နောက်အဆင့် မေးတယ် — Command line ကို အမြဲ ဖတ်ပါ။'],
      ['Drawing aid F-keys', '<b>F3</b> — Object Snap (အစွန်၊ အလယ်၊ ဗဟို ဖမ်း) · <b>F7</b> — Grid · <b>F8</b> — Ortho (ဒေါင်/အလျား တည့်တည့်) · <b>F10</b> — Polar tracking (ထောင့် 45°, 30°) · <b>F11</b> — Object Snap Tracking · <b>F12</b> — Dynamic input (Cursor နားမှာ ဂဏန်းရိုက်)။ OSNAP Settings (OS) မှာ Endpoint, Midpoint, Center, Intersection, Perpendicular ✓။'],
      ['ကြည့်ရှုနည်း (Navigation)', 'Mouse wheel လှိမ့် — Zoom · Wheel ဖိဆွဲ — Pan · Wheel <b>Double-click</b> — Zoom Extents (ပုံ အားလုံး မြင်)။ <b>Z → E</b> (Zoom Extents)၊ <b>Z → W</b> (Window)။ ဖိုင် — .dwg (မူလ)၊ .dwt (Template)၊ .dxf (တခြား Software နဲ့ ဖလှယ်)။ AutoSave ဖိုင် — .sv$ ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Drawing Setup Checklist', steps: ['New → acadiso.dwt (Metric)', 'UN → Length: Decimal, Precision 0, Insertion scale: Millimeters', 'OS → Endpoint, Midpoint, Center, Intersection ✓', 'Save As → Project_Plan_v1.dwg'],
        check: 'acad.dwt (Imperial — inch) မဟုတ်ဘဲ acadiso.dwt (mm)' },
      { t: 'ဥပမာ ၃ — အတိုင်းအတာ စစ်', steps: ['DI (DIST) → အမှတ် ၂ ခု နှိပ်', 'Command line — Distance = 4000', 'LI (LIST) → Object အချက်အလက် အပြည့်'],
        check: 'ဆွဲပြီးတိုင်း DI နဲ့ စစ်ရင် အမှား စောစော တွေ့' }
    ],
    err: [
      ['Command line မဖတ်ဘဲ Click တွေ ဆက်နှိပ်', 'Command line ရဲ့ <b>မေးခွန်း</b> (Specify first point:) ဖတ်'],
      ['acad.dwt (inch) နဲ့ စပြီး mm နဲ့ ဆွဲ', '<b>acadiso.dwt</b> + UNITS mm'],
      ['ပုံ ပျောက်သွားလို့ ဖိုင်ပျက်ပြီ ထင်', 'Wheel <b>Double-click</b> (Zoom Extents)']
    ],
    prac: [
      ['Ortho ဖွင့်/ပိတ်?', '<b>F8</b>'],
      ['Command line ပျောက်သွား — ပြန်ဖွင့်?', '<b>Ctrl + 9</b>'],
      ['acadiso.dwt နဲ့ ဖိုင်ဖွင့်ပြီး UNITS mm ထား၊ OSNAP ၅ မျိုး ✓ လုပ်ပြီး My_Template.dwt သိမ်းပါ', 'Save As → <b>AutoCAD Drawing Template (.dwt)</b>']
    ],
    quiz: [
      ['Object Snap Toggle?', ['F3', 'F7', 'F12'], 0, 'F3 = OSNAP။', 'Snap။'],
      ['Metric Template?', ['acadiso.dwt', 'acad.dwt', 'metric.dxf'], 0, 'iso = Metric။', 'ISO စံ။'],
      ['ဖိုင်ဖလှယ် Format?', ['.dxf', '.dwt', '.bak'], 0, 'Drawing Exchange Format။', 'Exchange။']
    ]
  }),

  'cad-02': D({
    deep: [
      ['Coordinate ၃ မျိုး', '<b>Absolute</b> — 100,200 (မူလအမှတ် 0,0 ကနေ) · <b>Relative</b> — @400,300 (နောက်ဆုံးအမှတ်ကနေ X 400, Y 300) · <b>Polar</b> — @500<30 (နောက်ဆုံးအမှတ်ကနေ 500 အရှည်၊ 30°)။ ထောင့် — 0° = ညာ၊ 90° = အပေါ်၊ 180° = ဘယ်၊ 270° = အောက် (နာရီလက်တံ ဆန့်ကျင်ဘက်)။ Dynamic input (F12) ဖွင့်ထားရင် ပထမအမှတ်ပြီးနောက် @ အလိုလို။'],
      ['Direct distance entry', 'Ortho (F8) ဖွင့် → LINE → အမှတ် ၁ → Mouse ကို ညာဘက် လှည့်ပြ → <b>4000</b> ရိုက် Enter → အပေါ် လှည့်ပြ → 3000 Enter။ ဂဏန်း ရိုက်ရုံနဲ့ Mouse ညွှန်တဲ့ ဘက်ကို ဆွဲ — အမြန်ဆုံးနည်း။ <b>C</b> (Close) ရိုက်ရင် အစကို ပြန်ပိတ်။'],
      ['Polyline vs Line', '<b>LINE</b> — အပိုင်းတိုင်း Object သီးခြား။ <b>PLINE</b> — တစ်ဆက်တည်း Object တစ်ခု (Offset ရင် ပုံလုံး တစ်ခါတည်း၊ Area တိုင်းလွယ်၊ Width ပေးလို့ရ)။ Line တွေကို PLINE ပြောင်း — <b>PEDIT → M → Join</b> (သို့) <b>J</b> (JOIN)။ POL (Polygon), EL (Ellipse), H (Hatch) လည်း သုံး။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Polar coordinate နဲ့ လှေကား အနားသတ်', steps: ['L → 0,0', '@1000<0 (ညာ 1000)', '@1500<35 (35° စောင်း 1500)', '@1000<0 → Enter'],
        check: 'ထောင့် ညာဘက်က စ၊ နာရီဆန့်ကျင်ဘက်' },
      { t: 'ဥပမာ ၃ — တံခါး Swing', steps: ['REC → 0,0 → @50,900 (တံခါးချပ်)', 'A (Arc) → C (Center) → 0,0 → Start 900,0 → End 0,900 (Arc က နာရီဆန့်ကျင်ဘက် ဆွဲ)', 'Arc က တံခါးဖွင့်လမ်း 90°'],
        check: 'Plan ပုံ စံသင်္ကေတ — ချပ် + ၉၀° Arc' }
    ],
    err: [
      ['@ မပါဘဲ 400,300 ရိုက် (Dynamic input ပိတ်ထား)', '<b>@400,300</b> — Relative'],
      ['ထောင့် 90° ကို ညာဘက်လို့ ထင်', '0° = <b>ညာ</b>၊ 90° = အပေါ်'],
      ['အခန်းကို LINE ၄ ကြောင်းနဲ့ ဆွဲပြီး Offset ခက်', '<b>PLINE</b> (သို့) REC']
    ],
    prac: [
      ['နောက်ဆုံးအမှတ်ကနေ အပေါ် 2500 — Polar?', '<b>@2500<90</b>'],
      ['စတုဂံ 6000 × 4000 — REC နဲ့?', 'REC → အမှတ် → <b>@6000,4000</b>'],
      ['L-ပုံ အခန်း (6000×4000 မှ ညာအပေါ်ထောင့် 2000×1500 ဖြတ်) ကို PLINE နဲ့ ဆွဲပါ', 'PL → 0,0 → @6000,0 → @0,2500 → @-2000,0 → @0,1500 → @-4000,0 → <b>C</b>']
    ],
    quiz: [
      ['@500<180 က?', ['ဘယ် 500', 'ညာ 500', 'အောက် 500'], 0, '180° = ဘယ်။', 'ဆန့်ကျင်ဘက်။'],
      ['Line တွေကို Object တစ်ခု ပြောင်း?', ['JOIN', 'EXPLODE', 'TRIM'], 0, 'J = Join။', 'ပေါင်း။'],
      ['LINE ပိတ်ဖို့ ရိုက်?', ['C', 'X', 'E'], 0, 'C = Close။', 'ပိတ်။']
    ]
  }),

  'cad-03': D({
    deep: [
      ['Selection နည်း', '<b>ဘယ်ကနေ ညာ</b> ဆွဲ (အပြာ Window) — ဘောင်ထဲ အပြည့်ဝင်တာပဲ ရွေး · <b>ညာကနေ ဘယ်</b> ဆွဲ (အစိမ်း Crossing) — ထိတာ အားလုံး။ <b>Shift + Click</b> — ရွေးထားတာထဲက ဖယ်။ Command အလယ်မှာ <b>ALL</b>၊ <b>P</b> (Previous)။ QSELECT — Layer/အရောင်အလိုက် ရွေး။'],
      ['ARRAY, STRETCH, SCALE', '<b>AR → Rectangular</b> — ထိုင်ခုံ 5 × 4 တန်း · <b>Polar</b> — စားပွဲဝိုင်း ပတ်လည် ကုလားထိုင် ၈ · <b>Path</b> — လမ်းကြောင်းတစ်လျှောက်။ <b>S (STRETCH)</b> — Crossing နဲ့ ရွေးမှ ဆွဲဆန့်။ <b>SC (SCALE)</b> → R (Reference) — အရှည်သိတဲ့ မျဉ်းနဲ့ ပုံတစ်ခုလုံး ချုံ့/ချဲ့။'],
      ['FILLET / CHAMFER / EXTEND', '<b>F</b> Radius 0 — မျဉ်း ၂ ကြောင်း ထောင့်တည့် ဆုံ (နံရံထောင့် ပိတ်ရ အသုံးအများဆုံး)၊ Radius > 0 — ထောင့်ဝိုင်း။ <b>CHA</b> — ထောင့်ဖြတ်။ <b>EX (EXTEND)</b> — နယ်နိမိတ်အထိ ဆန့်။ TRIM/EXTEND အတွင်း Shift ဖိရင် အချင်းချင်း ပြောင်း။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — စာသင်ခန်း ထိုင်ခုံ Array', steps: ['စားပွဲ 1200 × 600 ဆွဲ', 'AR → Rectangular → Columns 3, Rows 5', 'Column spacing 1800, Row spacing 1200'],
        table: [['Setting', 'တန်ဖိုး'], ['Columns', '3'], ['Rows', '5'], ['Spacing X', '1800 (1200 + လမ်း 600)'], ['Spacing Y', '1200 (600 + လမ်း 600)']],
        check: 'စားပွဲ 15 လုံး — LCCI အခန်း Layout' },
      { t: 'ဥပမာ ၃ — နံရံထောင့် ပိတ်', steps: ['Offset 230 ပြီးနောက် အတွင်းမျဉ်း ထောင့်မဆုံ', 'F → Radius 0 → မျဉ်း ၂ ကြောင်း နှိပ်', 'ထောင့် ၄ ခု ပြီးအောင်'],
        check: 'F Radius 0 = Trim + Extend တစ်ခါတည်း' }
    ],
    err: [
      ['STRETCH ကို Window (ဘယ်→ညာ) နဲ့ ရွေး — ရွှေ့သွားတာ', 'STRETCH = <b>Crossing</b> (ညာ→ဘယ်)'],
      ['ကုလားထိုင် ၂၀ ကို CO နဲ့ တစ်ခုချင်း', '<b>ARRAY</b>'],
      ['MIRROR ပြီး မူလ ဖျက်မိ', 'Erase source objects? → <b>N</b>']
    ],
    prac: [
      ['စားပွဲဝိုင်း ပတ်လည် ကုလားထိုင် ၆ လုံး?', '<b>AR → Polar</b> · Items 6 · 360°'],
      ['ထောင့်ဝိုင်း Radius 300?', '<b>F → R → 300</b>'],
      ['အခန်း Plan ပုံကို 1/2 ချုံ့ချင်?', '<b>SC</b> → ရွေး → Base point → <b>0.5</b>']
    ],
    quiz: [
      ['ညာ → ဘယ် ဆွဲရွေး?', ['Crossing — ထိတာ အားလုံး', 'Window — အပြည့်ဝင်တာ', 'ဘာမှမရွေး'], 0, 'အစိမ်း Crossing။', 'ဖြတ်။'],
      ['ထောင့်တည့် ဆုံစေ?', ['FILLET Radius 0', 'OFFSET', 'SCALE'], 0, 'R0 = ထောင့်ချွန်။', 'သုည။'],
      ['စက်ဝိုင်းပတ် ထပ်ကူး?', ['Polar Array', 'Rectangular Array', 'MIRROR'], 0, 'Polar = ဗဟိုပတ်။', 'ဝင်ရိုးစွန်း။']
    ]
  }),

  'cad-04': D({
    deep: [
      ['Dimension Style (D)', 'D → New → "PM-100" → <b>Text</b> height 2.5 · <b>Arrows</b> — Architectural tick (Plan)/Closed filled (Mechanical) · <b>Primary Units</b> — Precision 0 · <b>Fit → Use overall scale</b> (သို့) <b>Annotative</b> ✓။ Annotative ဆိုရင် Viewport Scale အလိုက် စာအရွယ် အလိုလို ညှိ — Scale မျိုးစုံ ထုတ်ရင် အကောင်းဆုံး။'],
      ['Baseline vs Continue', '<b>DCO (Continue)</b> — အတိုင်းအတာ ဆက်တိုက် တစ်တန်းတည်း (နံရံ → ပြတင်း → နံရံ)။ <b>DBA (Baseline)</b> — အမှတ်တစ်ခုတည်းကနေ အထပ်ထပ် (စက်ပစ္စည်း)။ <b>QDIM</b> — Object အများကြီး ရွေးပြီး Dimension တစ်ခါတည်း။ Plan ပုံမှာ — အတွင်း Chain + အပြင် Overall ၂ တန်း။'],
      ['Text နဲ့ Leader', '<b>MT (MTEXT)</b> — စာပိုဒ် · <b>DT</b> — စာကြောင်းတို · <b>MLD (MLEADER)</b> — မြှားနဲ့ မှတ်ချက် ("230 mm Brick wall")။ Text Style (ST) မှာ Font — Arial/Romans.shx။ မြန်မာစာ — Unicode Font (Myanmar Text) နဲ့ MTEXT ထဲ ရိုက်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Annotative Dimension', steps: ['D → PM-ANNO → Fit → Annotative ✓ · Text 2.5', 'Model space ညာအောက် Annotation scale 1:100', 'DLI ဆွဲ → စာ အရွယ် 250 (2.5 × 100) အလိုလို'],
        check: 'Viewport 1:50 မှာ ပြရင် 125 အလိုလို' },
      { t: 'ဥပမာ ၃ — အခန်း ဘေးတစ်ဖက် Chain', steps: ['DLI — နံရံထောင့် → ပြတင်းအစ (1200)', 'DCO — ပြတင်းအဆုံး (1500) → နံရံထောင့် (1300)', 'အပြင်တန်း DLI — Overall 4000'],
        check: '1200 + 1500 + 1300 = 4000' }
    ],
    err: [
      ['Dimension ကို Explode ပြီး ဂဏန်း ပြင်', 'ပုံကို <b>အမှန်ဆွဲ</b> — Dimension အလိုလို မှန်'],
      ['Scale 1:100 မှာ Text 2.5 ချန် (မမြင်ရ)', '<b>Annotative</b> (သို့) Overall scale 100'],
      ['Dimension ကို Wall layer ပေါ် ဆွဲ', '<b>A-DIM</b> layer သီးသန့်']
    ],
    prac: [
      ['Chain dimension Command?', '<b>DCO</b> (DIMCONTINUE)'],
      ['1:100 ပုံနှိပ် စာ 2.5 mm — Model space Text height (Annotative မသုံးရင်)?', '2.5 × 100 = <b>250</b>'],
      ['အခန်း 4000×3000 မှာ ပြတင်း/တံခါး Chain + Overall Dimension ထည့်ပါ', 'အတွင်း <b>DCO</b> · အပြင် DLI Overall · စုစုပေါင်း ကိုက်လား စစ်']
    ],
    quiz: [
      ['Dimension Style ဖွင့်?', ['D', 'DS', 'DI'], 0, 'D = DIMSTYLE။', 'D။'],
      ['Scale အလိုက် စာ အလိုလို?', ['Annotative', 'Explode', 'Hatch'], 0, 'Annotation scale နဲ့ ညှိ။', 'မှတ်စု။'],
      ['မြှား + မှတ်ချက်?', ['MLEADER', 'DLI', 'DCO'], 0, 'Multileader။', 'Leader။']
    ]
  }),

  'cad-05': D({
    deep: [
      ['Layer နာမည် စံ (AIA ပုံစံ)', '<b>A-WALL</b> (နံရံ) · <b>A-DOOR</b> · <b>A-GLAZ</b> (ပြတင်း) · <b>A-FURN</b> (ပရိဘောဂ) · <b>A-DIM</b> · <b>A-TEXT</b> · <b>A-HATCH</b> · <b>S-COLS</b> (တိုင်) · <b>E-LITE</b> (မီး) · <b>DEFPOINTS</b> (Auto — မထုတ်)။ ရှေ့ဆုံးစာလုံး — A Architectural, S Structural, E Electrical, P Plumbing။'],
      ['Lineweight နဲ့ Linetype', 'နံရံ 0.50 mm (ထူ) · တံခါး/ပြတင်း 0.25 · ပရိဘောဂ 0.18 · Dimension/Text 0.18။ Status bar မှာ <b>Show Lineweight</b> ဖွင့်ကြည့်။ Linetype — HIDDEN (အပေါ်ထပ်/မမြင်ရ)၊ CENTER (ဗဟိုမျဉ်း) — LA → Linetype → Load။ အစက်တွေ မပေါ်ရင် <b>LTSCALE</b> ပြင် (1:100 → 100)။'],
      ['Layer tool အသုံးဝင်', '<b>LAYISO</b> — ရွေးထားတဲ့ Layer ပဲ ပြ · <b>LAYUNISO</b> — ပြန် · <b>LAYOFF / LAYFRZ</b> — နှိပ်ရုံနဲ့ ပိတ် · <b>MA (MATCHPROP)</b> — Object တစ်ခုရဲ့ Layer/Properties ကို တခြားကို ကူး · <b>LAYMCUR</b> — ရွေးထားတဲ့ Object ရဲ့ Layer ကို Current လုပ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Layer Table', steps: ['LA → New ×6 → နာမည်/အရောင်/Lineweight'],
        table: [['Layer', 'Color', 'Lineweight', 'Linetype'], ['A-WALL', 'White', '0.50', 'Continuous'], ['A-DOOR', 'Yellow', '0.25', 'Continuous'], ['A-FURN', '8 (Gray)', '0.18', 'Continuous'], ['A-DIM', 'Green', '0.18', 'Continuous'], ['A-OVHD', 'Cyan', '0.18', 'HIDDEN']],
        check: 'Template (.dwt) ထဲ သိမ်း — ဖိုင်တိုင်း ပြန်မဆောက်' },
      { t: 'ဥပမာ ၃ — ပရိဘောဂ မပါတဲ့ ပုံ ထုတ်', steps: ['A-FURN → Freeze (❄)', 'Plot', 'ပြီးရင် Thaw'],
        check: 'Layer ခွဲထားလို့ ပုံ ၂ မျိုး ဖိုင်တစ်ခုထဲက' }
    ],
    err: [
      ['Object တွေကို Layer 0 ပေါ် အကုန်ဆွဲ', 'Current layer ကို <b>အရင်</b> ရွေးပြီးမှ ဆွဲ'],
      ['Object အရောင်ကို Properties မှာ တိုက်ရိုက် အနီ ပြောင်း', 'Color = <b>ByLayer</b>'],
      ['Off နဲ့ Freeze ကို တူတူထင်', 'Freeze = တွက်ချက်မှုပါ ရပ် (<b>ပိုမြန်</b>)၊ Off = ဖုံးရုံ']
    ],
    prac: [
      ['Layer တစ်ခုတည်း ပြချင်?', '<b>LAYISO</b>'],
      ['HIDDEN မျဉ်း အစက် မပေါ်?', '<b>LTSCALE</b> တိုး (ဥပမာ 100)'],
      ['ကိုယ့် Template မှာ Layer ၈ ခု (Wall, Door, Window, Furn, Dim, Text, Hatch, Grid) ဆောက်ပါ', 'နာမည် စံ · <b>Color/Lineweight</b> · .dwt Save']
    ],
    quiz: [
      ['Properties ကူး?', ['MA (MATCHPROP)', 'CO', 'LA'], 0, 'Match properties။', 'ကိုက်ညီ။'],
      ['ထုတ်တဲ့အခါ မပါတဲ့ Layer (Auto)?', ['DEFPOINTS', '0', 'A-WALL'], 0, 'Dimension ရဲ့ Defpoints — Plot မထွက်။', 'Definition points။'],
      ['Object Color?', ['ByLayer', 'Red', 'ByBlock အမြဲ'], 0, 'Layer က ထိန်းချုပ်။', 'Layer အလိုက်။']
    ]
  }),

  'cad-06': D({
    deep: [
      ['Grid line (တိုင်မျဉ်း) နဲ့ စ', 'Plan ပုံ — <b>Grid</b> (A, B, C… / 1, 2, 3…) ကို CENTER linetype နဲ့ အရင် ဆွဲ၊ တိုင် (S-COLS) ကို Grid ဆုံရာ။ နံရံ — Grid ကနေ <b>Offset 115</b> နှစ်ဘက် (230 mm နံရံ) (သို့) <b>MLINE</b> (Justification Zero, Scale 230)။ ပြီးရင် Fillet R0/TRIM နဲ့ ထောင့်ပိတ်။'],
      ['Block နဲ့ Attribute', '<b>B (BLOCK)</b> — တံခါး၊ ကုလားထိုင်ကို Block လုပ် → <b>I (INSERT)</b> နဲ့ ထပ်ထည့် — တစ်ခု ပြင်ရင် အားလုံး ပြောင်း။ <b>ATTDEF</b> — Block ထဲ ပြောင်းလဲနိုင်တဲ့ စာ (အခန်းနာမည်၊ တံခါး Code)။ <b>W (WBLOCK)</b> — Block ကို ဖိုင်သီးခြား — Project တိုင်း ပြန်သုံး Library။'],
      ['Hatch နဲ့ Area', '<b>H (HATCH)</b> — နံရံ အတွင်း ANSI31၊ ကြမ်းခင်း Tile — Pattern + Scale။ Pick internal point နဲ့ ဧရိယာ ရွေး (ပုံ ပိတ်မှ ရ)။ <b>AA (AREA)</b> → O (Object) → PLINE နှိပ် → m² (mm² ÷ 1,000,000)။ အခန်း ဧရိယာကို Field နဲ့ စာထဲထည့်ရင် အခန်းပြင်ရင် အလိုလို ပြောင်း။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ဧရိယာ တွက်', steps: ['အခန်း အတွင်း 3600 × 3000 mm', 'AA → 10,800,000 mm²', '÷ 1,000,000 = 10.8 m²', 'ft² — 10.8 × 10.764 = 116.25 ft²'],
        check: '3.6 × 3.0 = 10.8 m²' },
      { t: 'ဥပမာ ၃ — တံခါး Block + Attribute', steps: ['တံခါး 900 ဆွဲ (ချပ် + Arc)', 'ATTDEF → Tag: CODE, Default: D1', 'B → Name: DOOR-900 → Base point: Hinge', 'I → DOOR-900 → CODE: D2, D3…'],
        check: 'DATAEXTRACTION နဲ့ တံခါး စာရင်း Excel ထုတ်လို့ရ' }
    ],
    err: [
      ['ကုလားထိုင် ၃၀ ကို Copy (Block မဟုတ်)', '<b>Block</b> — ဖိုင် သေး၊ ပြင်လွယ်'],
      ['Hatch "boundary not closed"', '<b>FILLET R0 / JOIN</b> နဲ့ ပိတ်'],
      ['mm² ကို m² ထင်', '<b>÷ 1,000,000</b>']
    ],
    prac: [
      ['5000 × 4000 mm အခန်း — m²?', '<b>20 m²</b>'],
      ['230 mm နံရံ Grid အလယ် — Offset ဘယ်လောက်?', 'နှစ်ဘက်ကို <b>115</b>'],
      ['အိပ်ခန်း ၂ ခန်း + ဧည့်ခန်း + ရေချိုးခန်း Plan ကို Grid → Wall → Door/Window Block → Furn → Dim → Text → Area အစဉ်နဲ့ ဆွဲပါ', 'အခန်းတိုင်း <b>AREA</b> ဖော်ပြ · Layer စံ']
    ],
    quiz: [
      ['Block ကို ဖိုင်သီးခြား ထုတ်?', ['WBLOCK', 'BLOCK', 'EXPLODE'], 0, 'Write Block။', 'W။'],
      ['Block ထဲ ပြောင်းနိုင်တဲ့ စာ?', ['Attribute (ATTDEF)', 'MTEXT', 'Leader'], 0, 'Attribute definition။', 'အရည်အသွေး။'],
      ['Hatch Pattern နံရံ?', ['ANSI31', 'SOLID အမြဲ', 'GRAVEL'], 0, 'ANSI31 စောင်းမျဉ်း။', 'ANSI။']
    ]
  }),

  'cad-07': D({
    deep: [
      ['3D Workspace နဲ့ View', 'Status bar ⚙ → <b>3D Modeling</b> workspace။ View — ViewCube (ညာအပေါ်) နှိပ် (Top, Front, SE Isometric)။ <b>Shift + Wheel</b> ဖိဆွဲ — 3D Orbit။ Visual Styles (<b>VS</b>) — 2D Wireframe, Conceptual, Realistic, Shaded with edges။'],
      ['PRESSPULL နဲ့ UCS', '<b>PRESSPULL</b> — ပိတ်ထားတဲ့ ဧရိယာ အတွင်း နှိပ်ပြီး ဆွဲတင်ရုံနဲ့ 3D — Boundary မလို။ <b>UCS</b> — အလုပ်လုပ်မယ့် မျက်နှာပြင် ပြောင်း — UCS → Face (သို့) <b>Dynamic UCS (F6)</b> — Solid မျက်နှာပေါ် Cursor တင်ရင် UCS အလိုလို။ မူလ ပြန် — UCS → W (World)။'],
      ['Solid ပြင်ဆင်', '<b>FILLETEDGE</b> — အစွန်ဝိုင်း · <b>SLICE</b> — ဖြတ် · <b>SHELL</b> (SOLIDEDIT) — အတွင်း အခေါင်း · <b>3DMOVE / 3DROTATE</b> — Gizmo နဲ့ · <b>SECTIONPLANE</b> — ဖြတ်ပိုင်း။ 3D Print အတွက် <b>3DPRINT</b>/EXPORT → .stl။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — အိမ် 3D အမြန်', steps: ['2D Plan (Wall PLINE ပိတ်) ရှိပြီး', 'PRESSPULL → နံရံ အတွင်း နှိပ် → 3000 (အမြင့်)', 'ပြတင်း — BOX 1500×230×1200 ကို နံရံ 900 အမြင့်မှာ ထား', 'SU → နံရံ ရွေး Enter → Box ရွေး Enter'],
        check: 'VS → Realistic · SE Isometric နဲ့ ကြည့်' },
      { t: 'ဥပမာ ၃ — ဖန်ခွက် REVOLVE', steps: ['Front view — ခွက်ရဲ့ ဘေးတစ်ခြမ်း Profile PLINE (ပိတ်)', 'REV → Profile ရွေး → Axis: ဗဟိုမျဉ်း အမှတ် ၂ ခု → 360'],
        check: 'ဝိုင်းတဲ့ ပစ္စည်း (ခွက်၊ ပုလင်း၊ တိုင်) = REVOLVE' }
    ],
    err: [
      ['Open PLINE ကို Extrude — Surface ဖြစ်', 'PLINE <b>C (Close)</b> ပိတ်ပြီးမှ'],
      ['UCS လှည့်ထားပြီး 2D ဆက်ဆွဲ — ပုံ စောင်း', '<b>UCS → W</b> ပြန်'],
      ['SUBTRACT အစဉ် ပြောင်းပြန် (ပြတင်း ကျန်)', 'ပထမ — <b>ကျန်စေချင်တာ</b> (နံရံ)၊ ဒုတိယ — ဖယ်မှာ']
    ],
    prac: [
      ['3D Orbit အမြန်?', '<b>Shift + Mouse wheel</b>'],
      ['Boundary မဆွဲဘဲ ဧရိယာ နှိပ်ဆွဲတင်?', '<b>PRESSPULL</b>'],
      ['စားပွဲ (ထိပ် 1200×600×30 + ခြေထောက် 4 ခု 50×50×720) ကို 3D ဆောက်ပြီး UNION လုပ်ပါ', 'BOX ×5 · 3DMOVE · <b>UNI</b> · Realistic']
    ],
    quiz: [
      ['3D Print ဖိုင်?', ['.stl', '.dwt', '.ctb'], 0, 'STL က 3D Printer စံ။', 'Slicer ဖတ်။'],
      ['UCS မူလ ပြန်?', ['UCS → W', 'UCS → F', 'Z → E'], 0, 'World UCS။', 'ကမ္ဘာ။'],
      ['ဝိုင်းပစ္စည်း Profile လှည့်?', ['REVOLVE', 'EXTRUDE', 'SLICE'], 0, 'ဝင်ရိုးပတ် လှည့်။', 'လည်။']
    ]
  }),

  'cad-08': D({
    deep: [
      ['Paper size နဲ့ Title block', 'Layout tab → Right-click → <b>Page Setup Manager</b> → Printer: <b>DWG To PDF.pc3</b> → Paper: ISO A3 (420 × 297) → Plot scale 1:1 (Layout က စက္ကူ အရွယ်အမှန်) → Plot style: <b>monochrome.ctb</b>။ Title block (ဘောင် + ဆိုင်/ပုံဆွဲသူ/ရက်စွဲ/Scale/ပုံနံပါတ်) ကို Layout ထဲ Block (Attribute ပါ) အဖြစ် ထည့်။'],
      ['Viewport နဲ့ Scale', '<b>MV (MVIEW)</b> — Layout ထဲ Viewport ဆွဲ → Viewport ထဲ Double-click → ညာအောက် <b>Viewport Scale</b> 1:100 ရွေး → Pan နဲ့ နေရာချ → Double-click အပြင် → Viewport ဘောင်ရွေး → <b>Display Locked: Yes</b> (Zoom မှားလုပ်လည်း Scale မပျက်)။ Viewport ဘောင်ကို <b>DEFPOINTS</b>/VPORT layer (No plot) ပေါ်ထား။'],
      ['Scale ရွေးနည်း', 'A3 Paper ထဲ ဆံ့ဖို့ — ပုံ Model အရွယ် ÷ Paper အသုံးပြုနိုင်တဲ့ အရွယ်။ အိမ် 15 m × 10 m — A3 ထဲ 380 × 260 mm ဝင်ရ → 15000 ÷ 380 ≈ 39 → <b>1:50</b> (300 × 200 mm)။ Plan 1:100/1:50 · Detail 1:20/1:10 · Site 1:200/1:500။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Scale တွက်', steps: ['Plan 12000 × 8000 mm · A3 သုံးလို့ရ 380 × 260', '1:50 → 240 × 160 mm ✓', '1:20 → 600 × 400 mm ✗ (မဆံ့)'],
        table: [['Scale', 'စက္ကူပေါ် အရွယ်', 'A3 ဆံ့?'], ['1:100', '120 × 80', '✓ (သေး)'], ['1:50', '240 × 160', '✓ (အကောင်း)'], ['1:20', '600 × 400', '✗']],
        check: '12000 ÷ 50 = 240' },
      { t: 'ဥပမာ ၃ — Sheet Set PDF', steps: ['Layout ၃ ခု — Plan, Elevation, Section', 'Layout tab အားလုံး Shift ရွေး → Right-click → Publish Selected Layouts', 'Publish to: PDF → ဖိုင် တစ်ခုထဲ'],
        check: 'Client ကို PDF တစ်ဖိုင်ထဲ စာမျက်နှာ ၃' }
    ],
    err: [
      ['Model space ကနေ Window နဲ့ Plot (Scale "Fit")', '<b>Layout + Viewport Scale</b> — စံ Scale'],
      ['Viewport Lock မလုပ် — Scroll ပြီး Scale ပျက်', '<b>Display Locked: Yes</b>'],
      ['အရောင်ပုံ ထုတ် — အဝါမျဉ်း မှိန်', '<b>monochrome.ctb</b>']
    ],
    prac: [
      ['PDF ထုတ် Printer?', '<b>DWG To PDF.pc3</b>'],
      ['20 m × 14 m Plan — A3 (380 × 260) — Scale?', '1:50 → 400 × 280 ✗ · <b>1:100</b> → 200 × 140 ✓'],
      ['ကိုယ့် Plan ကို A3 Layout + Title block + Viewport 1:50 Lock + PDF ထုတ်ပါ', 'Page Setup · MV · <b>Lock</b> · monochrome · Plot']
    ],
    quiz: [
      ['Viewport Scale မပျက်အောင်?', ['Display Locked: Yes', 'Freeze', 'Explode'], 0, 'Lock လုပ်။', 'သော့။'],
      ['A3 အရွယ်?', ['420 × 297 mm', '297 × 210 mm', '594 × 420 mm'], 0, 'A3 = 420 × 297။', 'A4 ရဲ့ ၂ ဆ။'],
      ['Layout အများ PDF တစ်ဖိုင်?', ['Publish', 'Ctrl + S', 'Export DXF'], 0, 'Publish က Sheet set။', 'ထုတ်ဝေ။']
    ]
  })
};
