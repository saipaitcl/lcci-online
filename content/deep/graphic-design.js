// 05 Graphic Design For Beginners — detailed sections
const D = require('./_D');

module.exports = {
  'gd-01': D({
    deep: [
      ['Visual hierarchy — ဘာကို အရင်မြင်စေချင်လဲ', 'ကြည့်သူက <b>အကြီးဆုံး → အရောင်တောက်ဆုံး → အလယ် → အပေါ်</b> ကို အရင်မြင်တယ်။ Design တိုင်းမှာ (၁) အဓိက စာ/ပုံ တစ်ခု (၂) အသေးစိတ် (၃) CTA (ဆက်သွယ်ရန်) — အဆင့် ၃ ဆင့်ပဲ ထား။ အရာအားလုံး ကြီးနေရင် ဘာမှ ထင်မနေဘူး။'],
      ['CARP တစ်ခုချင်း', '<b>Contrast</b> — မတူရင် အများကြီး မတူစေ (24pt နဲ့ 26pt မဟုတ်၊ 24 နဲ့ 60)။ <b>Alignment</b> — Object တိုင်း မမြင်ရတဲ့ မျဉ်းတစ်ခုခုနဲ့ ညီ။ <b>Repetition</b> — အရောင်၊ Font၊ Icon style ထပ်သုံးပြီး တစ်စုတည်း ဖြစ်စေ။ <b>Proximity</b> — ဆက်စပ်တာ နီးနီး၊ မဆက်စပ်တာ ဝေးဝေး။'],
      ['Design Brief', 'မစခင် မေးခွန်း ၅ ခု — <b>ဘယ်သူ့အတွက်</b> (ကျောင်းသား၊ လုပ်ငန်းရှင်) · <b>ဘာပြောချင်</b> (Message တစ်ကြောင်း) · <b>ဘယ်မှာ ပြမလဲ</b> (FB, ပိုစတာ A3) · <b>အရွယ်အစား</b> · <b>ဘာလုပ်စေချင်</b> (ဖုန်းဆက်၊ Messenger)။ Brief မရှိရင် ပြင်ရ အကြိမ်ကြိမ် ဖြစ်တယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Hierarchy ၃ ဆင့်', steps: ['အဆင့် ၁ — "LCCI Level 1 ဖွင့်ပါပြီ" (60pt Bold)', 'အဆင့် ၂ — ရက်စွဲ၊ အချိန်၊ ကြေး (24pt)', 'အဆင့် ၃ — ဖုန်း + QR (20pt, Gold ဘောင်)'],
        check: '၃ စက္ကန့်အတွင်း ဘာကြော်ငြာလဲ သိရ' },
      { t: 'ဥပမာ ၃ — Brief ဖြည့်ပုံ', steps: ['ဘယ်သူ — Grade 10 ပြီး ကျောင်းသား + မိဘ', 'Message — "၃ လနဲ့ Excel ကျွမ်းကျင်"', 'နေရာ — Facebook (1080×1350)', 'CTA — Messenger ပို့ပါ'],
        check: 'Brief ကို Client လက်မှတ်/အတည်ပြုချက် ယူ' }
    ],
    err: [
      ['စာအားလုံး Bold + ကြီး', 'အရေးကြီးဆုံး <b>တစ်ခု</b>ပဲ ကြီး'],
      ['Object တွေ Center/Left/Right ရောချထားတာ', 'Alignment <b>တစ်မျိုး</b> ရွေး (Left align က အလွယ်ဆုံး)'],
      ['နေရာလွတ်ကို ပုံ/စာ နဲ့ ပြည့်အောင် ဖြည့်တာ', '<b>White space</b> က ဇိမ်ရှိ၊ ဖတ်ရလွယ်']
    ],
    prac: [
      ['ပိုစတာမှာ ဖုန်းနံပါတ်နဲ့ လိပ်စာ ကပ်လျက် ထားတာ ဘယ် Principle?', '<b>Proximity</b> — ဆက်သွယ်ရန် အုပ်စု'],
      ['ခေါင်းစဉ် 28pt, စာ 26pt — ဘာ ပြဿနာ?', '<b>Contrast</b> နည်း — ခေါင်းစဉ်ကို 48pt+'],
      ['ဆိုင်ရဲ့ Facebook post တစ်ခုကို CARP ၄ ချက်နဲ့ ဝေဖန်ရေးပါ', 'တစ်ချက်ချင်း — <b>ကောင်းတာ + ပြင်ရန်</b>']
    ],
    quiz: [
      ['Design မစခင် ဘာလိုလဲ?', ['Brief', 'Font', 'Filter'], 0, 'Brief က ရည်ရွယ်ချက်။', 'လမ်းညွှန်။'],
      ['Hierarchy ဆိုတာ?', ['အရေးကြီးမှု အစဉ်', 'အရောင် အမျိုးမျိုး', 'Layer'], 0, 'ဘာ အရင် မြင်စေမလဲ။', 'အဆင့်။'],
      ['Repetition ဥပမာ?', ['Post တိုင်း Brand အရောင် တူ', 'Font ၅ မျိုး', 'ပုံ ကြီး'], 0, 'ထပ်သုံးလို့ မှတ်မိ။', 'ထပ်ခါ။']
    ]
  }),

  'gd-02': D({
    deep: [
      ['Color wheel နဲ့ Harmony', '<b>Complementary</b> — ဆန့်ကျင်ဘက် (Navy + Orange/Gold) ထင်ရှား · <b>Analogous</b> — ဘေးချင်းကပ် (အပြာ + Teal + အစိမ်း) ငြိမ် · <b>Triadic</b> — တြိဂံ ၃ ရောင် ရွှင်လန်း · <b>Monochrome</b> — အရောင်တစ်ခုရဲ့ အနု/အရင့်။ color.adobe.com မှာ Harmony rule ရွေးပြီး စမ်း။'],
      ['HEX, RGB, CMYK', '<b>HEX</b> (#0B1F3A) — Web/Canva/Photoshop · <b>RGB</b> (11, 31, 58) — Screen · <b>CMYK</b> (C 100 M 80 Y 40 K 60) — ပုံနှိပ်။ RGB အရောင်တောက်တွေ (Neon) ကို CMYK မှာ ပုံနှိပ်ရင် မှိုင်းသွားတယ် — ပုံနှိပ်မယ့် ဖိုင်ကို CMYK mode နဲ့ စစ်။'],
      ['Contrast နဲ့ ဖတ်ရလွယ်မှု', 'စာနဲ့ နောက်ခံ Contrast အနည်းဆုံး <b>4.5:1</b> (WCAG)။ အဝါ နောက်ခံ + အဖြူစာ — ဖတ်မရ၊ Navy နောက်ခံ + အဖြူ/Gold — ကောင်း။ အရောင်ရဲ့ စိတ်ခံစားမှု — အပြာ ယုံကြည်မှု၊ အနီ အရေးပေါ်/လျှော့ဈေး၊ အစိမ်း ကျန်းမာ/ငွေ၊ ရွှေ အဆင့်မြင့်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — 60-30-10 အသုံးချ', steps: ['60% — အဖြူ/ခရမ်းနု နောက်ခံ', '30% — Navy (ခေါင်းစဉ်ဘား၊ စာ)', '10% — Gold (CTA ခလုတ်၊ လျှော့ဈေး Badge)'],
        table: [['အပိုင်း', 'အရောင်', 'HEX'], ['Dominant 60%', 'Off-white', '#F7F5EF'], ['Secondary 30%', 'Navy', '#0B1F3A'], ['Accent 10%', 'Gold', '#F2B705']],
        check: 'Accent က CTA ပေါ်မှာ — မျက်လုံး အဲဒီကို သွား' },
      { t: 'ဥပမာ ၃ — ပုံထဲက အရောင် ယူ', steps: ['ပစ္စည်းပုံ ထည့်', 'Eyedropper (I) နဲ့ ပုံထဲက အရောင် ၂ ရောင် ယူ', 'စာ/ဘောင်ကို အဲဒီ အရောင်နဲ့ — ပုံနဲ့ ဟန်ချက်ညီ'],
        check: 'Canva — Styles → Photo colors' }
    ],
    err: [
      ['အရောင် ၆–၇ ရောင် ရောသုံး', 'အဓိက <b>၂–၃</b> ရောင်ပဲ'],
      ['ပုံနှိပ်ဖိုင်ကို RGB နဲ့ ပို့', '<b>CMYK</b> စစ် + ဆိုင်ကို PDF/X'],
      ['ပုံ ရှုပ်နေတဲ့ နောက်ခံပေါ် စာ တိုက်ရိုက်', 'စာနောက် <b>အမှောင် Overlay</b> (Opacity 40–60%)']
    ],
    prac: [
      ['Navy ရဲ့ Complementary အရောင် အုပ်စု?', '<b>Orange / Gold</b>'],
      ['Screen ပြမှာ — RGB လား CMYK လား?', '<b>RGB</b>'],
      ['ကိုယ့်ဆိုင်အတွက် 60-30-10 Palette ကို HEX နဲ့ ရေးပါ', 'Dominant · Secondary · <b>Accent (CTA)</b>']
    ],
    quiz: [
      ['ပုံနှိပ်အတွက် Color mode?', ['RGB', 'CMYK', 'HEX'], 1, 'Cyan Magenta Yellow Key — မင်။', 'မင် ၄ ရောင်။'],
      ['စာ Contrast အနည်းဆုံး (WCAG)?', ['2:1', '4.5:1', '10:1'], 1, '4.5:1 က စံ။', 'ငါး နီးပါး။'],
      ['ဆန့်ကျင်ဘက် အရောင်တွဲ?', ['Complementary', 'Analogous', 'Monochrome'], 0, 'Color wheel ပေါ် ဆန့်ကျင်ဘက်။', 'ဖြည့်စွက်။']
    ]
  }),

  'gd-03': D({
    deep: [
      ['Font အမျိုးအစား ၄ မျိုး', '<b>Serif</b> (Times, Georgia) — ခြေထောက်ပါ၊ ပညာရပ်/စာအုပ် · <b>Sans-serif</b> (Inter, Roboto, Arial) — ခေတ်မီ၊ Screen · <b>Script</b> — လက်ရေး၊ ဖိတ်စာ (ခေါင်းစဉ်ပဲ) · <b>Display</b> — ထူးခြား၊ ခေါင်းစဉ်ကြီးပဲ။ မြန်မာ — Pyidaungsu (စံ)၊ Noto Sans Myanmar၊ Padauk (Google Fonts) — Unicode ဖြစ်ရ။'],
      ['Spacing ၃ မျိုး', '<b>Leading</b> (Line spacing) — စာကြောင်းကြား၊ မြန်မာစာ 1.6–1.8 ဆ (အောက်ကပ်/အပေါ်တင် ထိမှာစိုး) · <b>Tracking</b> — စာလုံးအားလုံးကြား (ခေါင်းစဉ် ကြီးရင် နည်းနည်း ကျဉ်း) · <b>Kerning</b> — စာလုံး ၂ လုံးကြား (AV, To) သီးသန့်။'],
      ['Font pairing', 'Font ၂ မျိုးကို <b>ကွဲပြားအောင်</b> တွဲ — Serif ခေါင်းစဉ် + Sans စာ၊ (သို့) Sans တစ်မျိုးတည်းကို Weight ကွဲ (Black 900 + Regular 400)။ မြန်မာ+English ရောရင် အမြင့် (x-height) နီးစပ်တာ ရွေး။ fonts.google.com မှာ "Pairings" ကြည့်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Type scale', steps: ['အခြေ 16 px × 1.25 ဆ တိုးတိုင်း', 'Caption 13 · Body 16 · H3 20 · H2 25 · H1 31 · Display 39'],
        table: [['အဆင့်', 'Size', 'Weight'], ['Display', '39', 'Black'], ['H1', '31', 'Bold'], ['Body', '16', 'Regular'], ['Caption', '13', 'Regular']],
        check: 'အရွယ် အစဉ်ညီ = Design သပ်ရပ်' },
      { t: 'ဥပမာ ၃ — မြန်မာ ခေါင်းစဉ် ပြင်ခြင်း', steps: ['ပြဿနာ — "ကွန်ပျူတာ" ရဲ့ ျ နဲ့ အောက်စာကြောင်း ထိ', 'Line spacing 1.0 → 1.6', 'ခေါင်းစဉ် ၂ ကြောင်းကို ဘောင်ထဲ ညီညီ'],
        check: 'မြန်မာစာ Leading ကို English ထက် ကျယ်' }
    ],
    err: [
      ['Font ၄–၅ မျိုး ရော', '<b>၂ မျိုး</b>ထက် မပို'],
      ['စာကိုယ် တစ်ပိုဒ်လုံး Script font', 'Script ကို <b>ခေါင်းစဉ်တို</b>ပဲ'],
      ['Zawgyi font နဲ့ Design ထုတ်', '<b>Unicode</b> font — ပြင်သူ ဘယ်စက်မှာမဆို မှန်']
    ],
    prac: [
      ['စာကြောင်းကြား နေရာကို ဘာခေါ်?', '<b>Leading</b>'],
      ['ဖိတ်စာ ခေါင်းစဉ် + စာကိုယ် Font pair တစ်ခု ရွေးပါ', 'ဥပမာ — <b>Playfair Display + Inter</b> (မြန်မာ — Pyidaungsu)'],
      ['Body 16 × 1.25 scale — H2 (၂ ဆင့်တက်)?', '16 × 1.25 × 1.25 = <b>25</b>']
    ],
    quiz: [
      ['စာလုံး ၂ လုံးကြား ညှိ?', ['Kerning', 'Leading', 'Tracking'], 0, 'Kerning = အတွဲ တစ်ခု။', 'အတွဲ။'],
      ['Screen ပေါ် ဖတ်ရလွယ်တာ?', ['Sans-serif', 'Script', 'Display'], 0, 'ရိုးရှင်း ရှင်းလင်း။', 'ခြေထောက်မပါ။'],
      ['မြန်မာ Leading?', ['1.0', '1.6–1.8', '3.0'], 1, 'ဆင့်တွေ မထိအောင်။', 'ပိုကျယ်။']
    ]
  }),

  'gd-04': D({
    deep: [
      ['Grid system', 'Canvas ကို ကော်လံ (Social 4–6၊ A4 12) နဲ့ ခွဲ၊ ကြား <b>Gutter</b>၊ အစွန် <b>Margin</b>။ Object တိုင်း Grid ပေါ် ချ — လက်နဲ့ ညှိတာထက် ညီညာ။ Canva — File → View settings → Show rulers and guides → Add guides (column)။'],
      ['Reading pattern — Z နဲ့ F', '<b>Z-pattern</b> — စာနည်း Design (ပိုစတာ၊ Ad) — ဘယ်အပေါ် Logo → ညာအပေါ် → ထောင့်ဖြတ် → ညာအောက် CTA။ <b>F-pattern</b> — စာများ (Website၊ Newsletter) — ဘယ်ဘက်ကနေ ဒေါင်လိုက် Scan။ Rule of thirds — အဓိက Object ကို ၃ ပုံ ၁ မျဉ်းဆုံ နေရာ။'],
      ['ပုံနှိပ်ဖိုင် ပြင်ဆင်', '<b>Bleed 3 mm</b> — နောက်ခံ/ပုံကို အစွန်ကျော် ချဲ့ (ဖြတ်တဲ့အခါ အဖြူစ မကျန်)။ <b>Safe zone</b> — စာ/Logo ကို အစွန်က 5 mm အတွင်း။ <b>300 dpi</b>၊ CMYK၊ PDF (Print)။ A4 = 210 × 297 mm → Bleed ပါ 216 × 303 mm။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Facebook 1080×1350 Grid', steps: ['Margin 60 px လေးဘက်', '6 columns · Gutter 20 px', 'ပုံ — col 1–6 အပေါ် 55%', 'ခေါင်းစဉ် col 1–5 · CTA col 4–6 အောက်'],
        check: 'ဖုန်းမှာ Feed ထဲ 4:5 က နေရာ အများဆုံး ယူ' },
      { t: 'ဥပမာ ၃ — A5 Flyer Bleed', steps: ['A5 = 148 × 210 mm', 'Bleed ပါ = 154 × 216 mm', 'Safe zone — အစွန်က 5 mm', 'Export — PDF Print · Crop marks & bleed ✓'],
        check: '148 + 3 + 3 = 154' }
    ],
    err: [
      ['စာကို အစွန်ကပ်ထား (ပုံနှိပ်ရင် ပြတ်)', '<b>Safe zone</b> 5 mm'],
      ['Object တွေ Grid မပါဘဲ မျက်စိနဲ့ ချ', '<b>Guides/Snap</b> သုံး'],
      ['CTA ကို ဘယ်အပေါ်ထောင့် ထားတာ (Z-layout)', 'CTA = <b>ညာအောက်</b> (ဖတ်ပြီးဆုံးရာ)']
    ],
    prac: [
      ['A4 Bleed 3 mm ပါ အရွယ်?', '<b>216 × 303 mm</b>'],
      ['Website Blog page — ဘယ် Pattern?', '<b>F-pattern</b>'],
      ['ဆိုင် Promotion ပိုစတာ A4 ကို Z-layout နဲ့ Sketch ဆွဲပါ', 'Logo (ဘယ်အပေါ်) → ခေါင်းစဉ် → ပုံ → <b>CTA ညာအောက်</b>']
    ],
    quiz: [
      ['Bleed ပုံမှန်?', ['3 mm', '30 mm', '0 mm'], 0, 'အစွန် 3 mm ချဲ့။', 'သုံး။'],
      ['ပုံနှိပ် Resolution?', ['72 dpi', '150 dpi', '300 dpi'], 2, 'ပုံနှိပ်စံ 300 dpi။', 'သုံးရာ။'],
      ['ကော်လံကြား နေရာ?', ['Gutter', 'Margin', 'Bleed'], 0, 'Gutter = ကော်လံကြား။', 'မြောင်း။']
    ]
  }),

  'gd-05': D({
    deep: [
      ['Selection tools', '<b>Object Selection / Select Subject</b> (AI နဲ့ လူ/ပစ္စည်း အလိုလို ရွေး) · <b>Quick Selection (W)</b> — ဆွဲရင်း ချဲ့ · <b>Lasso (L)</b> — လက်နဲ့ · <b>Marquee (M)</b> — စတုဂံ/ဘဲဥ။ Select → <b>Select and Mask</b> — ဆံပင်လို အစွန်ကို Refine Edge Brush နဲ့ သပ်ရပ်အောင်။'],
      ['Adjustment layer', 'Layer → New Adjustment Layer — <b>Brightness/Contrast, Levels, Curves, Hue/Saturation</b>။ ပုံကို တိုက်ရိုက် မပြင်ဘဲ အပေါ်ကနေ ထပ်ပြင်လို့ <b>Non-destructive</b> — နောက်မှ ပြန်ပြင်/ဖျက်ရ။ Alt + Click (Layer ကြား) = Clipping mask — အောက် Layer တစ်ခုတည်းကိုပဲ သက်ရောက်။'],
      ['Shortcut အရေးကြီး', '<b>Ctrl + J</b> — Layer ကူး · <b>Ctrl + T</b> — Free Transform (Shift = အချိုးမပျက်) · <b>Ctrl + Z / Ctrl + Alt + Z</b> — နောက်ပြန် · <b>[ ]</b> — Brush အရွယ် · <b>Space</b> ဖိ — Hand · <b>Ctrl + 0</b> — Fit screen · <b>X</b> — Foreground/Background လဲ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — အမှောင်ပုံ တောက်ပအောင်', steps: ['Ctrl + J (မူလ အရံ)', 'Curves Adjustment — အလယ်ကို အပေါ် ဆွဲ', 'Hue/Saturation — Saturation +10', 'မျက်နှာပဲ ပိုလင်းချင်ရင် Mask ပေါ် အမည်း Brush နဲ့ ကျန်တာ ဖုံး'],
        check: 'Layer ပိတ်/ဖွင့် 👁 နဲ့ Before/After စစ်' },
      { t: 'ဥပမာ ၃ — Export အရွယ်', steps: ['File → Export → Export As', 'FB — 1080 × 1350 JPG 80%', 'Website — WebP/PNG', 'Print — File → Save As → PDF (300 dpi)'],
        table: [['ရည်ရွယ်ချက်', 'Format', 'အရွယ်'], ['FB Post', 'JPG', '1080×1350'], ['Story/Reel', 'JPG', '1080×1920'], ['Logo (ဖောက်ထွင်း)', 'PNG', 'Transparent']],
        check: 'PSD မူရင်းကို အမြဲ သိမ်း' }
    ],
    err: [
      ['Eraser နဲ့ နောက်ခံ ဖျက်တာ', '<b>Layer Mask</b> — ပြန်ပြင်ရ'],
      ['ပုံကို Shift မဖိဘဲ ဆွဲချဲ့ (ပုံ ပုံပျက်)', 'Ctrl + T + <b>အချိုးသော့</b> 🔗'],
      ['Layer ၅၀ ကို နာမည်မပေး', '<b>Group (Ctrl + G)</b> + နာမည်']
    ],
    prac: [
      ['Layer ကူး Shortcut?', '<b>Ctrl + J</b>'],
      ['ပစ္စည်းပုံ ကို နောက်ခံ အဖြူ ပြောင်းပါ', 'Select Subject → <b>Layer Mask</b> → အောက်မှာ အဖြူ Layer'],
      ['Adjustment layer ကို အောက် Layer တစ်ခုတည်းပဲ သက်ရောက်စေ?', '<b>Clipping mask</b> (Alt + Click)']
    ],
    quiz: [
      ['Non-destructive ပြင်နည်း?', ['Adjustment layer', 'Image → Adjustments တိုက်ရိုက်', 'Eraser'], 0, 'မူလ ပုံ မထိ။', 'Layer သီးသန့်။'],
      ['Brush အရွယ် ပြောင်း?', ['[ ]', 'Ctrl + B', 'Tab'], 0, 'လေးထောင့်ကွင်း။', 'ကွင်း။'],
      ['ဖောက်ထွင်း နောက်ခံ Export?', ['PNG', 'JPG', 'BMP'], 0, 'PNG က Transparency ထောက်ပံ့။', 'JPG မရ။']
    ]
  }),

  'gd-06': D({
    deep: [
      ['Copywriting — ပိုစတာစာ', 'ခေါင်းစဉ် <b>စကားလုံး ၇ လုံးအောက်</b>၊ အကျိုးကျေးဇူးကို ပြော ("Excel ကျွမ်းကျင်ပြီး အလုပ်ရ" — "Excel သင်တန်း" ထက် ကောင်း)။ စာကိုယ် — ဘာ / ဘယ်တော့ / ဘယ်မှာ / ဘယ်လောက်။ CTA — ကြိယာနဲ့ ("ယခု Messenger ပို့ပါ")။'],
      ['ပုံ ရွေးချယ်ခြင်း', 'ကိုယ်ပိုင် ဓာတ်ပုံ (ဆိုင်၊ ကျောင်းသား — ခွင့်ပြုချက်နဲ့) က Stock ထက် ယုံကြည်ရ။ Stock ဆိုရင် Unsplash/Pexels (အခမဲ့ Commercial)၊ Google Images က ပုံ <b>မကူးနဲ့</b> (မူပိုင်ခွင့်)။ ပုံ Resolution — အနည်းဆုံး Design အရွယ်။'],
      ['Smart Object နဲ့ Template', 'ပုံကို Right-click → <b>Convert to Smart Object</b> — ချုံ့/ချဲ့ အကြိမ်ကြိမ်လုပ်လည်း မဝါး၊ Double-click နဲ့ ပုံလဲ။ Post အမျိုးအစားတိုင်း PSD Template တစ်ခု (Layer: Photo, Headline, Details, CTA, Logo) — အပတ်စဉ် ပုံနဲ့ စာ လဲရုံ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Copy ပြင်ခြင်း', steps: ['မူလ — "PM Computer Training Center မှ Graphic Design သင်တန်း အသစ် ဖွင့်လှစ်မည် ဖြစ်ပါသဖြင့်…"', 'ပြင် — ခေါင်းစဉ်: "ဖုန်းနဲ့ Design ဆွဲတတ်ပြီ"', 'အသေးစိတ်: "Jan 6 · စနေ/တနင်္ဂနွေ · ฿3,500"', 'CTA: "နေရာ ၁၅ ယောက်ပဲ — Messenger ပို့ပါ"'],
        check: 'ခေါင်းစဉ်ကို ဖတ်ရုံနဲ့ အကျိုး သိ' },
      { t: 'ဥပမာ ၃ — Smart Object Template', steps: ['Template.psd — Photo (Smart Object), Headline, Price, CTA', 'Photo Layer Double-click → ပုံအသစ် ထည့် → Save', 'Headline/Price စာ ပြင် → Export'],
        check: 'Post အသစ် ၅ မိနစ်နဲ့ ပြီး' }
    ],
    err: [
      ['Google Images က ပုံ ယူသုံး', '<b>ကိုယ်ပိုင်</b> ပုံ (သို့) Unsplash/Pexels'],
      ['ဖုန်းနံပါတ်ကို အသေး မှိန်မှိန်', 'CTA ကို <b>Accent အရောင်</b> + ကြီး'],
      ['Desktop မှာပဲ ကြည့်ပြီး တင်', '<b>ဖုန်း</b>ပေါ်မှာ ပို့ကြည့်ပြီးမှ တင်']
    ],
    prac: [
      ['ပုံ ချုံ့ချဲ့ အကြိမ်ကြိမ်လုပ်လည်း မဝါးအောင်?', '<b>Smart Object</b>'],
      ['"Laptop အရောင်းပွဲ" ခေါင်းစဉ်ကို အကျိုးကျေးဇူး ပြောတဲ့ပုံ ပြန်ရေးပါ', 'ဥပမာ — "<b>ကျောင်းသုံး Laptop ฿2,000 သက်သာ</b>"'],
      ['ဆိုင် Promotion Post 1080×1350 ကို Brief → Copy → Layout → Design → Export အဆင့်နဲ့ လုပ်ပါ', 'အဆင့်တိုင်း <b>ဆရာ စစ်</b>ပြီးမှ ဆက်']
    ],
    quiz: [
      ['CTA ကောင်း?', ['"ယခု Messenger ပို့ပါ"', '"ကျေးဇူးတင်ပါသည်"', '"PM Computer"'], 0, 'လုပ်ဆောင်ချက် ကြိယာ။', 'ဘာလုပ်ရမလဲ ပြော။'],
      ['အခမဲ့ Commercial ပုံ ဆိုက်?', ['Unsplash', 'Google Images', 'Facebook'], 0, 'Unsplash license က အခမဲ့ သုံးခွင့်။', 'Stock photo။'],
      ['ခေါင်းစဉ် အရှည်?', ['စကားလုံး ၇ အောက်', '၃၀', '၅၀'], 0, 'တစ်ချက်ကြည့် ဖတ်ပြီး။', 'တိုတို။']
    ]
  }),

  'gd-07': D({
    deep: [
      ['Vector vs Raster', '<b>Raster</b> (Photoshop, JPG, PNG) — Pixel အစက်တွေ၊ ချဲ့ရင် ဝါး။ <b>Vector</b> (Illustrator, SVG, AI, EPS, PDF) — သင်္ချာ မျဉ်း/Point၊ ဆိုင်းဘုတ်အကြီးထိ ချဲ့လည်း ကြည်။ Logo၊ Icon၊ စာ Design — Vector · ဓာတ်ပုံ — Raster။'],
      ['Shape Builder နဲ့ Pathfinder', '<b>Shape Builder (Shift + M)</b> — ထပ်နေတဲ့ Shape တွေကို ဆွဲပေါင်း (Drag)၊ Alt + Click နဲ့ ဖယ်။ <b>Pathfinder</b> panel — Unite, Minus Front, Intersect, Exclude။ Shape ရိုးရိုး (စက်ဝိုင်း၊ စတုဂံ) ပေါင်းပြီး Icon ဆောက်တာ Pen ထက် လွယ်။'],
      ['Artboard နဲ့ Export', 'Artboard (Shift + O) — ဖိုင်တစ်ခုထဲ စာမျက်နှာ အများ (Logo အရောင် ၃ မျိုး၊ Size အမျိုးမျိုး)။ File → <b>Export → Export for Screens</b> — Artboard အားလုံး PNG/SVG/PDF တစ်ခါတည်း။ စာကို <b>Create Outlines (Ctrl + Shift + O)</b> — Font မရှိတဲ့ စက်မှာလည်း မပျက်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Shape Builder နဲ့ Cloud icon', steps: ['စက်ဝိုင်း ၃ ခု ထပ် + အောက်က Rounded rectangle', 'အားလုံး ရွေး → Shift + M', 'ဆွဲပေါင်း → တိမ် Shape တစ်ခု', 'Fill Navy · Stroke မရှိ'],
        check: 'Pen tool မသုံးဘဲ Icon' },
      { t: 'ဥပမာ ၃ — Logo ဖိုင် ပို့ခြင်း', steps: ['Artboard ၃ ခု — Color, White, Black', 'Type → Create Outlines', 'Export for Screens — SVG + PNG (1x, 3x)', 'Save As — logo.ai + logo.pdf'],
        check: 'ပုံနှိပ်ဆိုင် — PDF/AI · Web — SVG · Social — PNG' }
    ],
    err: [
      ['Logo ကို Photoshop JPG နဲ့ ဆွဲ', 'Logo = <b>Vector</b> (Illustrator)'],
      ['Pen tool နဲ့ Point အများကြီး', 'Point <b>နည်းနည်း</b> — ကွေးလျော့ ချော'],
      ['Font ပါတဲ့ .ai ဖိုင်ကို ပုံနှိပ်ဆိုင် ပို့', '<b>Create Outlines</b> ပြီးမှ']
    ],
    prac: [
      ['Shape Builder Shortcut?', '<b>Shift + M</b>'],
      ['ဆိုင်းဘုတ် 3 m အတွက် Logo ဖိုင် Format?', '<b>Vector — AI / PDF / SVG</b>'],
      ['Shape ရိုးရိုး ၃ ခု ပေါင်းပြီး Icon ၃ ခု (Home, Phone, Mail) ဆွဲပါ', 'Shape Builder · Stroke အထူ <b>တူ</b> · Corner radius တူ']
    ],
    quiz: [
      ['ချဲ့လည်း မဝါး?', ['Vector', 'Raster', 'JPG'], 0, 'သင်္ချာ Path။', 'မျဉ်း။'],
      ['Artboard အားလုံး တစ်ခါတည်း ထုတ်?', ['Export for Screens', 'Print', 'Save for Web (Legacy)'], 0, 'Export for Screens။', 'Screens။'],
      ['Create Outlines?', ['Ctrl + Shift + O', 'Ctrl + O', 'Shift + O'], 0, 'Ctrl + Shift + O။', 'Outline။']
    ]
  }),

  'gd-08': D({
    deep: [
      ['Logo အမျိုးအစား ၅ မျိုး', '<b>Wordmark</b> — နာမည်ပဲ (Google) · <b>Lettermark</b> — အတိုကောက် (PM, IBM) · <b>Pictorial</b> — ပုံ (Apple) · <b>Combination</b> — ပုံ + နာမည် (လုပ်ငန်းသေးအတွက် အကောင်းဆုံး) · <b>Emblem</b> — ဘောင်ထဲ (ကျောင်း၊ အဖွဲ့)။ အသေး 32 px (Favicon) မှာလည်း မှတ်မိရ။'],
      ['Social media အရွယ်အစား', 'FB Post 1080×1080 / <b>1080×1350</b> · Story/Reel/TikTok <b>1080×1920</b> (အပေါ်/အောက် 250 px Safe zone — UI ဖုံး) · FB Cover 851×315 (ဖုန်းမှာ ဘေး ဖြတ်) · Profile 320×320 (စက်ဝိုင်း ဖြတ်) · YouTube Thumbnail 1280×720။'],
      ['Brand guideline စာမျက်နှာ', 'Logo (Clear space — Logo ပတ်လည် "P" အမြင့်လောက် လွတ်) · မလုပ်ရ (ဆွဲဆန့်၊ အရောင်ပြောင်း၊ Shadow) · Color HEX/CMYK · Font · Photo style · Post Template။ ဝန်ထမ်း/Designer အသစ် ဒီတစ်မျက်နှာနဲ့ Brand ညီ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Logo Test', steps: ['အသေး 32 px — မှတ်မိလား', 'တစ်ရောင် (အမည်း/အဖြူ) — အလုပ်လုပ်လား', 'အမှောင်/အလင်း နောက်ခံ — ၂ ခုလုံး', 'Profile စက်ဝိုင်းထဲ — မပြတ်'],
        check: '၄ ချက်လုံး အောင်မှ Logo အတည်ပြု' },
      { t: 'ဥပမာ ၃ — Post Template Set', steps: ['Product (ပုံ + ဈေး)', 'Tip (Icon + စာ ၃ ကြောင်း)', 'Testimonial (မျက်နှာ + Quote)', 'Event (ရက်စွဲ ကြီး)'],
        table: [['Template', 'Size', 'အရောင်'], ['Product', '1080×1350', 'Navy + Gold'], ['Tip', '1080×1080', 'White + Navy'], ['Story', '1080×1920', 'Gold']],
        check: 'Feed ကြည့်ရင် Brand တစ်ခုတည်း မှန်း သိ' }
    ],
    err: [
      ['Logo ထဲ အသေးစိတ်/Gradient အများကြီး', '<b>ရိုးရှင်း</b> — အသေးမှာ မှတ်မိ'],
      ['Story မှာ စာကို အပေါ်ဆုံး ထား (UI ဖုံး)', '<b>Safe zone</b> — အလယ် 1080×1420'],
      ['Logo ကို ဆွဲဆန့် (Stretch)', 'Shift နဲ့ <b>အချိုး</b>ကျ ချုံ့ချဲ့']
    ],
    prac: [
      ['TikTok ဗီဒီယို အရွယ်?', '<b>1080 × 1920</b> (9:16)'],
      ['"PM" Logo — ဘယ်အမျိုးအစား?', '<b>Lettermark</b>'],
      ['ကိုယ့်ဆိုင်/နာမည် Logo Sketch ၅ ခု → Vector ၁ ခု → Logo Test ၄ ချက် လုပ်ပါ', 'အသေး · တစ်ရောင် · <b>အမှောင်/အလင်း</b> · စက်ဝိုင်း']
    ],
    quiz: [
      ['လုပ်ငန်းသေး အတွက် သင့်တော်တဲ့ Logo?', ['Combination', 'Pictorial only', 'Emblem'], 0, 'ပုံ + နာမည် — မသိသေးသူ မှတ်မိ။', 'ပေါင်း။'],
      ['YouTube Thumbnail?', ['1280×720', '1080×1920', '320×320'], 0, '16:9။', 'အလျား။'],
      ['Logo ပတ်လည် လွတ်နေရာ?', ['Clear space', 'Bleed', 'Gutter'], 0, 'Clear space က Logo ကို ကာကွယ်။', 'ရှင်းလင်း နေရာ။']
    ]
  })
};
