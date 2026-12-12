// 03 Advanced Office — detailed sections
const D = require('./_D');

module.exports = {
  'ao-01': D({
    deep: [
      ['Heading အဆင့်နဲ့ Navigation Pane', 'Heading 1 = အခန်း၊ Heading 2 = အခန်းခွဲ၊ Heading 3 = အပိုင်းငယ်။ View → <b>Navigation Pane</b> (Ctrl + F) ဖွင့်ရင် ခေါင်းစဉ် အားလုံး ဘယ်ဘက်မှာ ပေါ်ပြီး နှိပ်ရင် ခုန်သွား၊ ဆွဲရွှေ့ရင် အခန်းလိုက် နေရာပြောင်း။ Shortcut — Ctrl + Alt + 1 / 2 / 3။'],
      ['Section break နဲ့ စာမျက်နှာ နံပါတ်', 'မျက်နှာဖုံး + မာတိကာမှာ နံပါတ် မပြချင်ရင် Layout → Breaks → <b>Section Break (Next Page)</b>။ ဒုတိယ Section ရဲ့ Footer မှာ <b>Link to Previous</b> ပိတ်ပြီး Page Number → Format → Start at 1။ Section တစ်ခုချင်း Portrait/Landscape ခွဲလို့လည်း ရ။'],
      ['Caption, Cross-reference, Footnote', 'ပုံ/ဇယားကို References → <b>Insert Caption</b> ("ပုံ 1") — ပုံအသစ်ထည့်ရင် နံပါတ် အလိုလို ပြောင်း။ စာထဲမှာ "ပုံ 3 ကိုကြည့်ပါ" ကို <b>Cross-reference</b> နဲ့ ထည့်ရင် နံပါတ် ပြောင်းလည်း မှန်။ ကိုးကား — Insert Footnote (Ctrl + Alt + F)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ဝန်ထမ်းလက်စွဲ ဖွဲ့စည်းပုံ', steps: ['စာမျက်နှာ 1 — မျက်နှာဖုံး', 'စာမျက်နှာ 2 — မာတိကာ → Section Break (Next Page)', 'အခန်း 1 — စည်းကမ်း (H1) → 1.1 အချိန် (H2) → 1.2 ခွင့် (H2)', 'Footer — Link to Previous ပိတ် → နံပါတ် 1 က စ'],
        check: 'References → Update Table → Update entire table' },
      { t: 'ဥပမာ ၃ — Style Modify', steps: ['Heading 1 ပေါ် Right-click → Modify', 'Font: Pyidaungsu 16 Bold, Navy, Space before 18 pt', 'Normal: 12 pt, Line spacing 1.5 (မြန်မာစာ ဖတ်ရလွယ်)'],
        check: 'Style တစ်ခါ ပြင် = ခေါင်းစဉ် အားလုံး ပြောင်း' }
    ],
    err: [
      ['ခေါင်းစဉ်ကို Bold + Font ကြီး နဲ့ လက်နဲ့ ပြင်တာ', '<b>Heading Style</b> ပေး — မာတိကာ ပါ'],
      ['မာတိကာကို လက်နဲ့ ရိုက်တာ', 'References → <b>Table of Contents</b> (အလိုလို)'],
      ['စာပြင်ပြီး မာတိကာ Update မလုပ်တာ', 'TOC နှိပ် → <b>Update Table</b> (F9)']
    ],
    prac: [
      ['Heading 2 Shortcut?', '<b>Ctrl + Alt + 2</b>'],
      ['မျက်နှာဖုံးမှာ နံပါတ် မပြချင် — အလွယ်ဆုံးနည်း?', 'Header & Footer → <b>Different First Page</b> ✓'],
      ['အခန်း ၃ ခန်း၊ အခန်းခွဲ ၂ ခုစီ ပါတဲ့ စာတမ်း ရေးပြီး TOC ထည့်ပါ', 'H1 × 3 · H2 × 6 → References → <b>Table of Contents → Automatic Table 1</b>']
    ],
    quiz: [
      ['Navigation Pane ဖွင့်?', ['Ctrl + F', 'Ctrl + N', 'F5'], 0, 'Ctrl + F က Navigation Pane (Search) ဖွင့်။', 'ရှာဖွေတဲ့ Pane။'],
      ['Section ခွဲပြီး နံပါတ် သီးခြား စချင်ရင် ဘာပိတ်ရမလဲ?', ['Link to Previous', 'Track Changes', 'Ruler'], 0, 'အရင် Section နဲ့ ချိတ်တာ ဖြုတ်။', 'ယခင်နဲ့ ချိတ်ချက်။'],
      ['ပုံနံပါတ် အလိုလို?', ['Insert Caption', 'Footnote', 'Bookmark'], 0, 'Caption က နံပါတ် စဉ်တိုင်း။', 'ပုံအောက် စာ။']
    ]
  }),

  'ao-02': D({
    deep: [
      ['Mail Merge အဆင့် ၆ ဆင့်', 'Mailings → <b>Start Mail Merge</b> (Letters/Labels/Envelopes) → <b>Select Recipients</b> → Use an Existing List (Excel) → <b>Insert Merge Field</b> → <b>Preview Results</b> → <b>Finish & Merge</b> (Edit Individual Documents / Print / Send Email)။ Excel ဖိုင်ကို ပိတ်ထားမှ ချိတ်လို့ ချောတယ်။'],
      ['Excel စာရင်း ပြင်ဆင်ပုံ', 'အတန်း 1 = ခေါင်းစဉ် (Name, Course, Date, Grade) — Space/သင်္ကေတ မပါ။ အတန်းလွတ် မရှိ။ ငွေ/ရက်စွဲ ပုံစံ မှားတတ်လို့ Excel မှာ <b>TEXT()</b> နဲ့ စာအဖြစ် ပြင်ထားရင် လုံခြုံ — ဥပမာ =TEXT(C2,"dd-mm-yyyy")။'],
      ['Rules — အခြေအနေအလိုက် စာ', 'Mailings → <b>Rules → If…Then…Else</b> — Grade = "Distinction" ဆိုရင် "ထူးချွန်စွာ" လို့ ထည့်၊ မဟုတ်ရင် ဘာမှမထည့်။ Recipients ကို Filter လုပ်ပြီး အောင်သူကိုပဲ Certificate ထုတ်လို့ရ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ကျောင်းလခ သတိပေးစာ', steps: ['Excel — Name, Phone, Course, Due (ကျန်ငွေ)', 'Word — "လေးစားအပ်ပါသော «Name» ... «Course» သင်တန်းကြေး ฿«Due» ကျန်ပါသေးသည်"', 'Edit Recipient List → Filter: Due > 0', 'Finish → Edit Individual Documents → PDF'],
        check: 'ကျန်ငွေ ရှိသူတွေ အတွက်ပဲ စာ ထွက်' },
      { t: 'ဥပမာ ၃ — Label (စာအိတ်ကပ်)', steps: ['Start Mail Merge → Labels → A4 Label 3 × 7', 'Select Recipients → Excel', '«Name» / «Address» ထည့် → <b>Update Labels</b>', 'Preview → Finish & Merge'],
        check: 'Update Labels မနှိပ်ရင် ပထမ Label တစ်ခုတည်း ဖြည့်' }
    ],
    err: [
      ['Excel ဖိုင် ဖွင့်ထားရင်း ချိတ်တာ', 'Excel <b>ပိတ်</b>ပြီးမှ Select Recipients'],
      ['ငွေက 15900.0000001 လို ပေါ်တာ', 'Excel မှာ <b>=TEXT(D2,"#,##0")</b> ကော်လံ သုံး'],
      ['Preview မလုပ်ဘဲ တန်း Print တာ', '<b>Preview Results</b> နဲ့ ၃–၄ စောင် စစ်']
    ],
    prac: [
      ['Labels မှာ ပထမ တစ်ခုပဲ ဖြည့်တယ် — ဘာ မနှိပ်ရသေးလဲ?', '<b>Update Labels</b>'],
      ['Grade က "Pass" ဆိုမှ Certificate ထုတ်ချင် — ဘာသုံး?', 'Edit Recipient List → <b>Filter</b> (Grade = Pass)'],
      ['ကျောင်းသား ၅ ယောက် စာရင်းနဲ့ ဖိတ်စာ Mail Merge လုပ်ပါ', 'Field — «Name», «Course», «Date» → <b>Finish & Merge → Edit Individual Documents</b>']
    ],
    quiz: [
      ['Mail Merge ရဲ့ Data source ပုံမှန်?', ['Excel စာရင်း', 'PowerPoint', 'ပုံ'], 0, 'အတန်းတစ်ခု = စာ တစ်စောင်။', 'စာရင်း။'],
      ['If…Then…Else ဘယ်မှာ?', ['Mailings → Rules', 'Insert → Shapes', 'Layout'], 0, 'Rules ထဲမှာ အခြေအနေ စာ။', 'စည်းမျဉ်း။'],
      ['စာ တစ်စောင်ချင်း ပြင်လို့ရအောင် ထုတ်?', ['Edit Individual Documents', 'Print Documents', 'Send Email'], 0, 'Document အသစ်ထဲ အကုန်ထုတ်။', 'ပြင်လို့ရတဲ့ ဖိုင်။']
    ]
  }),

  'ao-03': D({
    deep: [
      ['Data Validation အမျိုးအစား', 'Data → Data Validation → Allow — <b>List</b> (Dropdown)၊ <b>Whole number</b> (1–100)၊ <b>Decimal</b>၊ <b>Date</b> (ယနေ့ထက် မကျော်)၊ <b>Text length</b> (ဖုန်း 9–11 လုံး)၊ <b>Custom</b> (=COUNTIF($A:$A,A2)=1 — ထပ်မနေရ)။ <b>Input Message</b> နဲ့ ဘာထည့်ရမလဲ ညွှန်ပြ၊ <b>Error Alert</b> နဲ့ မှားရင် တား။'],
      ['Dropdown ကို Sheet တခြားက စာရင်းနဲ့', 'Lists Sheet မှာ ဆိုင်စာရင်း A2:A6 → Table (Ctrl+T) ပြောင်း → Name: <b>ShopList</b>။ Validation → List → Source: <b>=ShopList</b>။ ဆိုင်အသစ် စာရင်းထဲ ထည့်ရင် Dropdown မှာ အလိုလို ပေါ်။'],
      ['Conditional Formatting — Formula နဲ့', 'Home → Conditional Formatting → New Rule → <b>Use a formula</b>။ အတန်း တစ်ခုလုံး အရောင်ပြောင်း — Range A2:H100 ရွေးပြီး <b>=$G2<=$H2</b> (လက်ကျန် ≤ Reorder)။ $G — ကော်လံ ပုံသေ၊ 2 — အတန်း ရွေ့။ Data Bars၊ Color Scales၊ Icon Sets က ဂဏန်းကို မြင်သာအောင်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ဖုန်းနံပါတ် စစ်', steps: ['C2:C200 ရွေး → Data Validation', 'Allow: Text length · between 9 and 11', 'Error Alert: "ဖုန်းနံပါတ် ၉–၁၁ လုံး ဖြစ်ရပါမယ်"'],
        check: 'ဂဏန်း 0 နဲ့ စတာ ပျောက်မှာစိုးရင် ကော်လံကို Text format' },
      { t: 'ဥပမာ ၃ — သက်တမ်းကုန်ခါနီး အနီပြ', steps: ['D = Warranty ကုန်ရက်', 'Rule: =AND($D2>=TODAY(),$D2-TODAY()<=30) → ဝါ', 'Rule: =$D2<TODAY() → အနီ'],
        check: 'ရက် ၃၀ အတွင်း ကုန်မယ် = ဝါ · ကုန်ပြီ = အနီ' }
    ],
    err: [
      ['Formula rule မှာ =$G$2<=$H$2 (Absolute အပြည့်)', '<b>=$G2<=$H2</b> — အတန်း ရွေ့ရမယ်'],
      ['Rule အများကြီး ထပ်နေတာ', 'Manage Rules မှာ <b>အစဉ်</b> စီ · မလိုတာ ဖျက်'],
      ['Dropdown Source ကို "TCL,KT,YGN" ရိုက်ထည့်ပြီး မကြာခဏ ပြင်ရတာ', '<b>Table + Named range</b> စာရင်း သုံး']
    ],
    prac: [
      ['အမှတ် 0–100 ပဲ ထည့်ခွင့်?', 'Validation → <b>Whole number between 0 and 100</b>'],
      ['A ကော်လံမှာ Code ထပ်မနေစေချင်?', 'Custom → <b>=COUNTIF($A:$A,A2)=1</b>'],
      ['ငွေ 1,000,000 ကျော်ရင် စိမ်းပြချင်?', 'Highlight Cells Rules → <b>Greater Than 1000000</b> → Green']
    ],
    quiz: [
      ['Dropdown လုပ်ရန်?', ['Data Validation → List', 'Conditional Formatting', 'Sort'], 0, 'List = Dropdown။', 'ရွေးစရာ စာရင်း။'],
      ['အတန်းလိုက် အရောင် Formula =$G2<=$H2 ရဲ့ $?', ['ကော်လံ ပုံသေ', 'အတန်း ပုံသေ', 'နှစ်ခုလုံး'], 0, 'ကော်လံ G ကိုပဲ စစ်၊ အတန်း ရွေ့။', '$ က G ရှေ့။'],
      ['TODAY() က?', ['ယနေ့ ရက်စွဲ', 'အချိန်', 'နှစ်'], 0, 'ဖိုင်ဖွင့်တိုင်း ယနေ့ ရက်။', 'Today။']
    ]
  }),

  'ao-04': D({
    deep: [
      ['Chart ရွေးနည်း — မေးခွန်းနဲ့ ကိုက်', '<b>နှိုင်းယှဉ်</b> (ဆိုင်ချင်း) — Column/Bar (နာမည်ရှည်ရင် Bar) · <b>အချိန်နဲ့ ပြောင်းလဲ</b> — Line · <b>အစိတ်အပိုင်း</b> (၅ ခုထက်နည်း) — Pie/Doughnut · <b>ဆက်စပ်မှု</b> (ကြော်ငြာ vs အရောင်း) — Scatter · <b>ပစ်မှတ် vs အမှန်</b> — Combo (Column + Line)။'],
      ['Chart ကို ရှင်းအောင်', 'ခေါင်းစဉ်ကို <b>ပြောချင်တဲ့ အချက်</b> ("YGN ရောင်းအား အမြင့်ဆုံး") ထား · Gridline နည်း · 3D မသုံး · Data label တိုက်ရိုက် ထည့်ရင် Legend မလို · Column ကို ကြီး→ငယ် Sort · Y axis ကို <b>0 က စ</b> (မစရင် ကွာခြားချက် ချဲ့ပြ — လှည့်စားသလို ဖြစ်)။'],
      ['Combo chart နဲ့ Secondary axis', 'အရောင်း (သန်းချီ) နဲ့ Margin % ကို တစ်ပုံထဲ ပြချင်ရင် — Insert → Combo → အရောင်း Column၊ Margin Line + <b>Secondary Axis</b> ✓။ Sparklines (Insert → Sparklines) — Cell တစ်ခုထဲမှာ Trend အသေး။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Target vs Actual Combo', steps: ['B — Target, C — Actual (ဆိုင်အလိုက်)', 'Insert → Combo: Actual = Clustered Column, Target = Line with markers', 'ခေါင်းစဉ်: "KT ပဲ ပစ်မှတ် မပြည့်"'],
        table: [['ဆိုင်', 'Target', 'Actual'], ['TCL', '7,000,000', '8,000,000'], ['KT', '6,000,000', '5,500,000'], ['YGN', '11,000,000', '12,000,000']],
        check: 'KT 5.5 < 6.0 → ခေါင်းစဉ် မှန်' },
      { t: 'ဥပမာ ၃ — Pie ကို Bar ပြောင်း', steps: ['ပစ္စည်းအမျိုးအစား ၉ ခု Pie — အစိတ်ငယ်တွေ မမြင်ရ', 'Bar chart ပြောင်း + ကြီး→ငယ် Sort', 'Top 5 + "အခြား" ပေါင်း'],
        check: 'Pie က ၅ ခုထက် ပိုရင် ဖတ်ရခက်' }
    ],
    err: [
      ['လအလိုက် Trend ကို Pie နဲ့ ပြတာ', 'အချိန် = <b>Line</b>'],
      ['Y axis ကို 7,000,000 က စတာ', 'Column chart Y axis = <b>0</b> က စ'],
      ['3D Chart၊ အရောင် ၁၀ မျိုး', '2D · အရောင် ၁–၂ · <b>အရေးကြီးတာ</b>ကိုပဲ အရောင်တောက်']
    ],
    prac: [
      ['Jan–Dec ဝင်ငွေ ပြချင် — Chart?', '<b>Line</b>'],
      ['ဆိုင် ၄ ခု ဝေစု % — Chart?', '<b>Pie/Doughnut</b> (၅ ခုအောက်)'],
      ['ဆိုင် ၃ ခု ၃ လ အရောင်း Clustered Column ဆွဲပြီး ခေါင်းစဉ်ကို အချက်အဖြစ် ရေးပါ', 'ဥပမာ — "YGN က ၃ လဆက် ဦးဆောင်" · Data labels ✓ · <b>Gridline ဖျက်</b>']
    ],
    quiz: [
      ['ကြော်ငြာစရိတ် vs အရောင်း ဆက်စပ်မှု?', ['Scatter', 'Pie', 'Doughnut'], 0, 'ဂဏန်း ၂ ခု ဆက်စပ် = Scatter။', 'အစက်တွေ။'],
      ['ဂဏန်းပမာဏ မတူတဲ့ Series ၂ ခု တစ်ပုံထဲ?', ['Secondary axis', 'Pie', 'Legend ဖျက်'], 0, 'ညာဘက် Axis နောက်တစ်ခု။', 'ဒုတိယ Axis။'],
      ['Cell ထဲ Trend အသေး?', ['Sparklines', 'SmartArt', 'Slicer'], 0, 'Sparklines = Cell chart။', 'Spark = မီးပွား သေးသေး။']
    ]
  }),

  'ao-05': D({
    deep: [
      ['Slide Master vs Layout', 'View → <b>Slide Master</b>။ ထိပ်ဆုံး Slide ကြီး = <b>Master</b> (Logo၊ Font၊ နောက်ခံ — အားလုံးအတွက်)၊ အောက်က Slide သေးတွေ = <b>Layout</b> (Title Slide၊ Title and Content…)။ Master ကို ပြင်ရင် Layout အားလုံး ပြောင်း၊ Layout တစ်ခုကို ပြင်ရင် အဲဒီ Layout သုံးတဲ့ Slide ပဲ ပြောင်း။'],
      ['Theme Colors နဲ့ Fonts', 'Slide Master → <b>Colors → Customize Colors</b> — Brand အရောင် (Navy #0B1F3A၊ Gold #F2B705) ထည့်ပြီး နာမည်ပေး။ <b>Fonts → Customize</b> — Heading/Body Font သတ်မှတ်။ ပြီးရင် Shape၊ Chart၊ SmartArt အားလုံး Brand အရောင်နဲ့ အလိုလို ထွက်။'],
      ['Custom Layout နဲ့ Placeholder', 'Insert Layout → <b>Insert Placeholder</b> (Picture/Text/Chart) — "ဆရာ မိတ်ဆက်" Layout (ပုံ + နာမည် + ဘွဲ့) လို ထပ်သုံးမယ့် ပုံစံ ဆောက်။ Close Master View → Home → New Slide မှာ ကိုယ့် Layout ပေါ်။ File → Save As → <b>.potx</b> (Template)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Brand Theme', steps: ['Colors → Customize: Text/Background Dark 1 = Navy, Accent 1 = Gold, Accent 2 = Teal', 'Fonts → Heading: Pyidaungsu Bold, Body: Pyidaungsu', 'Master — ညာအောက် Logo, Footer: learn.pmbusiness.cloud', 'Save Current Theme (.thmx)'],
        check: 'Word/Excel မှာလည်း .thmx ကို သုံးလို့ရ — Brand တစ်ပြေးညီ' },
      { t: 'ဥပမာ ၃ — "ဆရာ မိတ်ဆက်" Layout', steps: ['Slide Master → Insert Layout → Rename: Teacher', 'Picture placeholder (ဘယ်) + Text placeholder (ညာ)', 'Close Master View → New Slide → Teacher'],
        check: 'ဆရာ ၈ ယောက် Slide က ပုံစံ အတူတူ' }
    ],
    err: [
      ['Logo ကို Slide တိုင်း Copy-Paste လုပ်တာ', '<b>Master</b>ပေါ်မှာ တစ်ခါပဲ'],
      ['Slide တစ်ချပ်ချင်း Font ပြောင်းတာ', '<b>Theme Fonts</b> ပြောင်း'],
      ['Template ကို .pptx နဲ့ သိမ်းပြီး တစ်ခါသုံးပြီး ထပ်ရေးတာ', '<b>.potx</b> — ဖွင့်တိုင်း ဖိုင်အသစ်']
    ],
    prac: [
      ['Slide Master ဘယ်မှာ?', '<b>View → Slide Master</b>'],
      ['Template ဖိုင် Extension?', '<b>.potx</b>'],
      ['ကိုယ့်ဆိုင်/သင်တန်း Brand Template (Logo, အရောင် ၂, Font ၁) ဆောက်ပါ', 'Master Logo · Custom Colors · Custom Fonts · <b>.potx Save</b>']
    ],
    quiz: [
      ['Master ပြင်ရင်?', ['Layout အားလုံး ပြောင်း', 'Slide ၁ ချပ်ပဲ', 'ဘာမှ မပြောင်း'], 0, 'Master က အပေါ်ဆုံး။', 'မိခင်။'],
      ['Brand အရောင်ကို Chart ပါ သုံးအောင်?', ['Theme Colors', 'Font color တစ်ခုချင်း', 'Picture'], 0, 'Theme colors က Object အားလုံး။', 'Theme။'],
      ['ပုံထည့်ရန် နေရာ ကြိုသတ်မှတ်?', ['Picture placeholder', 'Text box', 'WordArt'], 0, 'Layout မှာ Placeholder ထည့်။', 'နေရာ ကြိုချ။']
    ]
  }),

  'ao-06': D({
    deep: [
      ['Animation ၄ မျိုး', '<b>Entrance</b> (ဝင်) — Fade, Fly In · <b>Emphasis</b> (အလေးပေး) — Pulse, Grow · <b>Exit</b> (ထွက်) — Fade Out · <b>Motion Path</b> (လမ်းကြောင်း)။ Animation Pane ဖွင့်ပြီး အစဉ် စီ၊ Start: <b>On Click / With Previous / After Previous</b>။ Bullet ကို "By paragraph" နဲ့ တစ်ကြောင်းချင်း ပေါ်။'],
      ['Morph transition', 'Slide ကို Duplicate (Ctrl + D) → ဒုတိယ Slide မှာ Object နေရာ/အရွယ်/အရောင် ပြောင် → ဒုတိယ Slide ကို Transitions → <b>Morph</b>။ PowerPoint က ပြောင်းလဲမှုကို ချောချောမွေ့မွေ့ Animation လုပ်ပေး။ Object နာမည် တူမှ ချိတ်လို့ Selection Pane မှာ စစ်။'],
      ['တင်ပြချိန် Shortcut', '<b>B</b> — Screen အမည်း (ပရိသတ်ကို ပြောနေတုန်း) · <b>W</b> — အဖြူ · <b>နံပါတ် + Enter</b> — Slide ခုန် · <b>Ctrl + P</b> — ဘောပင် · <b>Ctrl + L</b> — Laser pointer · <b>Esc</b> — ရပ်။ Presenter view — နောက် Slide + Notes + အချိန် မြင်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Morph နဲ့ Laptop Zoom', steps: ['Slide 1 — Laptop ပုံ အသေး (ညာ) + ခေါင်းစဉ်', 'Ctrl + D → Slide 2 — Laptop ပုံ ကြီး (အလယ်) + Spec', 'Slide 2 → Transitions → Morph (1.0 sec)'],
        check: 'ပုံ ချဲ့လာသလို ချောမွေ့' },
      { t: 'ဥပမာ ၃ — အချိန် ခွဲဝေ', steps: ['တင်ပြချိန် ၁၀ မိနစ် → Slide ၈–၁၀ ချပ်', 'Slide Show → Rehearse Timings နဲ့ လေ့ကျင့်', 'Slide တစ်ချပ် ၁ မိနစ် ကျော်ရင် ခွဲ'],
        check: 'Rehearse ရလဒ်ကို မသိမ်းချင်ရင် "No"' }
    ],
    err: [
      ['စာလုံး တစ်လုံးချင်း Bounce/Spin Animation', '<b>Fade/Appear</b> ရိုးရိုး — အချက်အရေးကြီး ပေါ်လွင်'],
      ['Slide ပြောင်းတိုင်း Transition မတူ', 'Transition <b>တစ်မျိုးတည်း</b> (သို့) Morph'],
      ['Presenter view မသုံးဘဲ Notes စာရွက် ကိုင်တာ', 'Slide Show → <b>Use Presenter View</b> ✓']
    ],
    prac: [
      ['Screen ကို ခဏ အမည်းလုပ်?', '<b>B</b>'],
      ['Slide 7 ကို တန်းခုန်?', '<b>7 + Enter</b>'],
      ['Slide ၂ ချပ် Morph နဲ့ ခေါင်းစဉ် နေရာရွှေ့ Animation လုပ်ပါ', 'Ctrl + D · ခေါင်းစဉ် ရွှေ့ · <b>Transitions → Morph</b>']
    ],
    quiz: [
      ['ဝင်လာတဲ့ Animation အမျိုးအစား?', ['Entrance', 'Exit', 'Emphasis'], 0, 'Entrance = ဝင်။', 'Enter။'],
      ['Morph အလုပ်လုပ်ဖို့?', ['Slide ၂ ခုမှာ Object တူတူ ရှိ', 'Video ထည့်', 'Font ပြောင်း'], 0, 'Object တူကို ပြောင်းလဲမှု ဆက်။', 'Duplicate။'],
      ['Laser pointer?', ['Ctrl + L', 'Ctrl + P', 'B'], 0, 'Ctrl + L = Laser။', 'L = Laser။']
    ]
  }),

  'ao-07': D({
    deep: [
      ['OneDrive / Google Drive ကွာခြားချက်', '<b>OneDrive</b> — Microsoft 365 (Word/Excel/PPT) နဲ့ AutoSave၊ Desktop app ထဲက တိုက်ရိုက် တပြိုင်နက်ပြင်။ <b>Google Drive</b> — Docs/Sheets/Slides အခမဲ့ 15 GB (Gmail ပါ မျှသုံး)။ နှစ်ခုလုံး — Version history၊ Share link၊ ဖုန်းကနေ ဖွင့်။ ရုံးတစ်ခုလုံး <b>တစ်မျိုးတည်း</b> ရွေးသုံး။'],
      ['Comment, @Mention, Suggesting', 'စာ ရွေး → <b>Comment</b> (Ctrl + Alt + M) → <b>@နာမည်</b> ရိုက်ရင် အဲဒီလူဆီ Email အသိပေး + Task assign။ Google Docs — <b>Suggesting mode</b>၊ Word — <b>Track Changes</b> (Ctrl + Shift + E) — ပြင်တာကို မူလပိုင်ရှင်က Accept/Reject။'],
      ['Sync နဲ့ Offline', 'OneDrive/Drive Desktop app က ကွန်ပျူတာ Folder နဲ့ Cloud ကို <b>Sync</b>။ ☁ = Cloud ထဲပဲ (Online only)၊ ✓ = ကွန်ပျူတာထဲ ရှိ။ အင်တာနက် မကောင်းတဲ့နေရာ သွားမယ်ဆို ဖိုင်ကို "Always keep on this device" လုပ်ထား။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Link မျှဝေမှု အဆင့်', steps: ['ငွေစာရင်း — Specific people, Can view', 'ဆိုင်မန်နေဂျာ ဖြည့်ရမယ့် Sheet — Specific people, Can edit', 'ကျောင်းသား သင်ခန်းစာ PDF — Anyone with the link, View', 'ပုံသေကာလ — Link expiry (OneDrive Business)'],
        check: 'အရေးကြီးလေ ကန့်သတ်လေ' },
      { t: 'ဥပမာ ၃ — အစီရင်ခံစာ Review', steps: ['ရေးသူ — Track Changes ✓ ပြီး Review တောင်း', 'GM — စာပြင် + Comment "@SaiPai ဂဏန်း စစ်ပေး"', 'MD — Accept All / Reject တစ်ချို့', 'ပြီးရင် Track Changes ပိတ်ပြီး PDF ထုတ်'],
        check: 'ပြင်တာ အားလုံး ဘယ်သူ ပြင်လဲ မှတ်တမ်း ရှိ' }
    ],
    err: [
      ['Email attachment နဲ့ ဗားရှင်း ၅ ခု (Final, Final2…) ဖြစ်တာ', 'Cloud ဖိုင် <b>တစ်ခုတည်း</b> + Link မျှဝေ'],
      ['ဝန်ထမ်းဟောင်းကို Share ဖြုတ်ဖို့ မေ့တာ', 'Manage access → <b>Remove</b> · ဝန်ထမ်း ထွက်တိုင်း စစ်'],
      ['Track Changes ဖွင့်လျက် ပြင်ပြီး Client ကို ပို့တာ', 'Accept/Reject ပြီး <b>PDF</b> ပို့']
    ],
    prac: [
      ['Word Track Changes Shortcut?', '<b>Ctrl + Shift + E</b>'],
      ['တစ်ယောက်ကို Comment ထဲ Task ပေးချင်?', '<b>@နာမည်</b> + Assign to'],
      ['Google Doc တစ်ခုကို သူငယ်ချင်းနဲ့ Suggesting mode နဲ့ ပြင်ကြည့်ပါ', 'ညာအပေါ် ✏ → <b>Suggesting</b> → ပြင် → ပိုင်ရှင် Accept']
    ],
    quiz: [
      ['ပြင်တာကို ပိုင်ရှင်က လက်ခံ/ငြင်း လုပ်ရအောင်?', ['Track Changes / Suggesting', 'Print', 'Zoom'], 0, 'ပြင်ဆင်မှု အဆိုပြု mode။', 'အကြံပြု။'],
      ['☁ icon က?', ['Cloud ထဲပဲ ရှိ', 'ဖိုင် ပျက်', 'Share ပြီး'], 0, 'Online only။', 'တိမ်။'],
      ['ငွေစာရင်း Share အသင့်တော်ဆုံး?', ['Specific people', 'Anyone with the link — Edit', 'Public'], 0, 'လူ သတ်မှတ်ပြီးမှ။', 'ကန့်သတ်။']
    ]
  }),

  'ao-08': D({
    deep: [
      ['Excel အချိန်ချွေ Shortcut', '<b>Ctrl + Arrow</b> — Data အစွန်ဆုံး ခုန် · <b>Ctrl + Shift + Arrow</b> — အစွန်ထိ ရွေး · <b>Ctrl + ;</b> — ယနေ့ရက် · <b>Ctrl + D</b> — အပေါ်က ကူး · <b>Ctrl + 1</b> — Format Cells · <b>F2</b> — Cell ပြင် · <b>Ctrl + Page Down</b> — နောက် Sheet · <b>Alt + Enter</b> — Cell ထဲ စာကြောင်းသစ်။'],
      ['Flash Fill နဲ့ Text functions', 'ကော်လံ A မှာ "Aung Aung - 0911111111" — B2 မှာ "Aung Aung" ရိုက်ပြီး <b>Ctrl + E</b> နှိပ်ရင် ကျန်အတန်းတွေ အလိုလို ခွဲ။ Formula နဲ့ — <b>LEFT, RIGHT, MID, LEN, TRIM, UPPER, PROPER</b>၊ ပေါင်း — <b>=A2&" "&B2</b> (သို့) TEXTJOIN။'],
      ['Quick Access Toolbar နဲ့ Template', 'မကြာခဏ သုံးတဲ့ ခလုတ် (Save as PDF, Print preview) ကို Right-click → <b>Add to Quick Access Toolbar</b> — Alt + 1, Alt + 2 နဲ့ ခေါ်။ Quotation၊ Invoice၊ Report လို ထပ်လုပ်ရတဲ့ ဖိုင်ကို <b>.xltx / .dotx</b> Template အဖြစ် သိမ်း — အမြဲ ဗလာ မိတ္တူ အသစ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Flash Fill', steps: ['A: "PM001 Aung Aung"', 'B2 မှာ "PM001" · C2 မှာ "Aung Aung" ရိုက်', 'B3 မှာ Ctrl + E · C3 မှာ Ctrl + E'],
        table: [['A (မူလ)', 'B Code', 'C နာမည်'], ['PM001 Aung Aung', 'PM001', 'Aung Aung'], ['PM002 Mya Mya', 'PM002', 'Mya Mya'], ['PM003 Hla Hla', 'PM003', 'Hla Hla']],
        check: 'Pattern ကို ပထမ ၁–၂ ကြောင်းနဲ့ သင်ပေး' },
      { t: 'ဥပမာ ၃ — Quotation Template', steps: ['Logo၊ လိပ်စာ၊ Quotation No. (=TEXT(TODAY(),"yymmdd")&"-01")', 'ပစ္စည်း XLOOKUP ဈေး · VAT · စုစုပေါင်း Formula', 'Input Cell ကို အဝါ၊ Formula Cell ကို Protect', 'Save As → Excel Template (.xltx)'],
        check: 'ဝန်ထမ်းက အဝါ Cell ပဲ ဖြည့် — Formula မပျက်' }
    ],
    err: [
      ['Mouse နဲ့ Data အတန်း ၅၀၀၀ ကို ဆွဲရွေးတာ', '<b>Ctrl + Shift + ↓</b>'],
      ['နာမည်ခွဲဖို့ တစ်ကြောင်းချင်း ကူးရိုက်တာ', '<b>Flash Fill (Ctrl + E)</b> / Text to Columns'],
      ['Template ကို ဖွင့်ပြီး မူလဖိုင်ပေါ် ထပ်သိမ်းတာ', '<b>.xltx</b> — ဖွင့်တိုင်း Book1 အသစ်']
    ],
    prac: [
      ['ယနေ့ရက်စွဲ ထည့် Shortcut?', '<b>Ctrl + ;</b>'],
      ['A2="aung", B2="aung" → "Aung Aung" ဖြစ်အောင်?', '<b>=PROPER(A2&" "&B2)</b>'],
      ['ကိုယ်သုံးတဲ့ Shortcut ၁၀ ခု စာရင်းလုပ်ပြီး Mouse မသုံးဘဲ ဇယားတစ်ခု ဆောက်ကြည့်ပါ', 'Ctrl+T, Ctrl+Shift+L, Alt+=, Ctrl+1, F4, <b>Ctrl+E</b> …']
    ],
    quiz: [
      ['Flash Fill?', ['Ctrl + E', 'Ctrl + F', 'Ctrl + R'], 0, 'Ctrl + E = Flash fill။', 'E။'],
      ['Cell ထဲ စာကြောင်းသစ်?', ['Alt + Enter', 'Shift + Enter', 'Ctrl + Enter'], 0, 'Alt + Enter က Cell ထဲ Line break။', 'Alt။'],
      ['Excel Template Extension?', ['.xltx', '.xlsx', '.csv'], 0, 't = template။', 'T ပါ။']
    ]
  })
};
