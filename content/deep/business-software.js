// 02 Business Software & Solution — detailed sections
const D = require('./_D');

module.exports = {
  'xl-01': D({
    deep: [
      ['Google Sheet ရဲ့ အခြေခံ ဖွဲ့စည်းပုံ', '<b>Spreadsheet</b> (ဖိုင်တစ်ခု) ထဲမှာ <b>Sheet</b> (Tab) အများကြီး ရှိနိုင်တယ်၊ Sheet တစ်ခုမှာ Column (A, B, C…) နဲ့ Row (1, 2, 3…) ဆုံရာ <b>Cell</b> ရှိတယ်။ sheets.new ကို Browser မှာ ရိုက်ရင် Sheet အသစ် ချက်ချင်း ဖွင့်တယ်။ ဖိုင်တွေ Google Drive ထဲ အလိုလို သိမ်းတယ်။'],
      ['Share အဆင့် ၃ မျိုး', '<b>Viewer</b> — ကြည့်ရုံ · <b>Commenter</b> — မှတ်ချက်ပေးရ · <b>Editor</b> — ပြင်ရ။ "Anyone with the link" ဖွင့်ရင် Link ရသူ အားလုံး ဝင်နိုင်လို့ ငွေကြေးစာရင်းအတွက် <b>Restricted</b> + Email နဲ့ တစ်ယောက်ချင်း Share။ Sheet တစ်ခုကို ကာချင်ရင် Data → <b>Protect sheets and ranges</b>။'],
      ['Excel နဲ့ ကွာခြားချက်', 'Sheet — အခမဲ့၊ အွန်လိုင်း၊ တပြိုင်နက် ပြင်၊ Version history။ Excel — Data များများ (သိန်းချီ အတန်း)၊ Power Query၊ Offline မြန်။ Function အများစု (SUM, IF, VLOOKUP, XLOOKUP, SUMIF) နှစ်ခုလုံးမှာ <b>အတူတူ</b>ပဲ။ File → Download → .xlsx နဲ့ ပြောင်းလို့ရ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ဆိုင်တိုင်း ဖြည့်တဲ့ Sheet ကို ကာကွယ်ခြင်း', steps: ['Tab ၃ ခု — TCL, KT, YGN', 'TCL Tab ကို Protect → TCL မန်နေဂျာ Email ပဲ ပြင်ခွင့်', 'Summary Tab ကို Protect → MD ပဲ ပြင်ခွင့်', 'ကျန်သူတွေ — Viewer'],
        check: 'တစ်ဆိုင်က တခြားဆိုင်ရဲ့ ဂဏန်း မှားပြင်မိတာ ကာကွယ်' },
      { t: 'ဥပမာ ၃ — Version history နဲ့ ပြန်ယူ', steps: ['တစ်ယောက်ယောက်က ကော်လံ C ကို ဖျက်မိ', 'File → Version history → See version history (Ctrl + Alt + Shift + H)', 'မနေ့က Version ရွေး → Restore'],
        check: 'ဘယ်သူ ဘာပြင်လဲ အရောင်နဲ့ ပြ' }
    ],
    err: [
      ['ငွေစာရင်း Sheet ကို "Anyone with the link — Editor" ဖွင့်ထားတာ', '<b>Restricted</b> + လူတစ်ဦးချင်း Share'],
      ['ဖိုင်ကို Download ပြီး Email နဲ့ ပြန်ပို့ပို့ ပြင်တာ', 'Link တစ်ခုတည်းမှာ <b>တပြိုင်နက်</b> ပြင် — Version မရော'],
      ['Tab နာမည် Sheet1, Sheet2 ထားတာ', '<b>TCL, KT, Summary</b> လို အဓိပ္ပာယ်ရှိ နာမည်']
    ],
    prac: [
      ['ဆရာက မှတ်ချက်ပဲ ပေးစေချင် — ဘယ် Permission?', '<b>Commenter</b>'],
      ['Sheet အသစ် အမြန်ဆုံး ဖွင့်နည်း?', 'Browser မှာ <b>sheets.new</b>'],
      ['ကိုယ့် လစဉ် အသုံးစရိတ် Sheet လုပ်ပြီး သူငယ်ချင်းကို Viewer အဖြစ် Share ပါ', 'Share → Email ထည့် → <b>Viewer</b> → Send']
    ],
    quiz: [
      ['ဖိုင်ရဲ့ ယခင် ပုံစံ ပြန်ယူချင်ရင်?', ['Version history', 'Ctrl + P', 'Share'], 0, 'Version history က အချိန်အလိုက် သိမ်းထား။', 'History = သမိုင်း။'],
      ['Sheet တစ်ခုကို တချို့ပဲ ပြင်ခွင့်ပေးချင်ရင်?', ['Protect sheets and ranges', 'Freeze', 'Filter'], 0, 'Protect နဲ့ ခွင့်ပြုသူ သတ်မှတ်။', 'ကာကွယ်။'],
      ['Google Sheet ကို Excel ဖိုင် ပြောင်းနည်း?', ['File → Download → .xlsx', 'Share', 'Print'], 0, 'Download ကနေ ပုံစံ ရွေး။', 'ဖိုင် ထုတ်ယူ။']
    ]
  }),

  'xl-02': D({
    deep: [
      ['Mixed reference — $A1 နဲ့ A$1', '<b>$A$1</b> — ကော်လံ ရော အတန်းပါ မရွေ့ · <b>$A1</b> — ကော်လံ ပုံသေ၊ အတန်း ရွေ့ · <b>A$1</b> — အတန်း ပုံသေ၊ ကော်လံ ရွေ့။ F4 ကို နှိပ်တိုင်း A1 → $A$1 → A$1 → $A1 → A1 လှည့်ပြောင်းတယ်။ အမြှောက်ဇယား (ဒေါင်လိုက် × အလျားလိုက်) လို ဇယားမှာ Mixed သုံးရတယ်။'],
      ['Error အမျိုးအစားများ', '<b>#DIV/0!</b> — သုညနဲ့ စား · <b>#VALUE!</b> — စာကို ဂဏန်းလို တွက် · <b>#REF!</b> — ဖျက်လိုက်တဲ့ Cell ကို ညွှန်း · <b>#NAME?</b> — Function နာမည် စာလုံးပေါင်း မှား · <b>#N/A</b> — ရှာတာ မတွေ့။ <b>=IFERROR(formula, 0)</b> နဲ့ Error အစား တန်ဖိုး ပြလို့ရ။'],
      ['Percentage တွက်နည်း', 'တိုးနှုန်း % = <b>(အသစ် − အဟောင်း) ÷ အဟောင်း</b>။ Cell ကို % Format ပေးရင် 0.25 က 25% ပြ (×100 ထပ်မလုပ်ရ)။ လျှော့ဈေး — <b>=ဈေး*(1−10%)</b>၊ VAT ပေါင်း — <b>=ဈေး*(1+7%)</b>။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — အမြှောက်ဇယား (Mixed reference)', steps: ['A2:A6 မှာ 1–5 (ဒေါင်)၊ B1:F1 မှာ 1–5 (အလျား)', 'B2 မှာ =$A2*B$1', 'B2 ကို F6 အထိ ကူး'],
        table: [['', '1', '2', '3'], ['1', '1', '2', '3'], ['2', '2', '4', '6'], ['3', '3', '6', '9']],
        check: '$A2 — ကော်လံ A မှာ ကပ် · B$1 — အတန်း 1 မှာ ကပ်' },
      { t: 'ဥပမာ ၃ — တိုးနှုန်း %', steps: ['Nov အရောင်း 8,000,000 · Dec 9,200,000', '=(C2−B2)/B2 → 0.15', '% Format → 15%'],
        check: '(9.2 − 8.0) ÷ 8.0 = 0.15' }
    ],
    err: [
      ['=B2*C2*100 လုပ်ပြီး % Format ပါ ပေးတာ', '% Format က ×100 <b>အလိုလို</b> လုပ်ပြီးသား'],
      ['ငွေလဲနှုန်း Cell ကို $ မပါဘဲ ကူးတာ', '<b>$F$1</b> — ကူးရင် မရွေ့အောင်'],
      ['#DIV/0! ကို ချန်ထားတာ', '<b>=IFERROR(B2/C2,0)</b> (သို့) =IF(C2=0,"",B2/C2)']
    ],
    prac: [
      ['ဈေး 15,900 ကို 12% လျှော့ — Formula နဲ့ အဖြေ?', '<b>=15900*(1−12%)</b> = 13,992'],
      ['A1 ကို F4 ၃ ခါ နှိပ်ရင်?', '$A$1 → A$1 → <b>$A1</b>'],
      ['=VLOKUP(A2,B:C,2,FALSE) က ဘာ Error ပေးမလဲ?', '<b>#NAME?</b> — VLOOKUP စာလုံးပေါင်း မှား']
    ],
    quiz: [
      ['#REF! ဘာကြောင့်?', ['သုညနဲ့ စား', 'ညွှန်းထားတဲ့ Cell ဖျက်ခံရ', 'စာလုံးပေါင်း မှား'], 1, 'Reference ပျောက် = #REF!။', 'REF = Reference။'],
      ['ကော်လံ ပုံသေ၊ အတန်း ရွေ့ — ဘယ်ဟာ?', ['$A1', 'A$1', '$A$1'], 0, '$ က A ရှေ့မှာ = ကော်လံ ပုံသေ။', '$ ရှေ့က အရာ မရွေ့။'],
      ['5,000 → 6,000 တိုးနှုန်း?', ['20%', '16.7%', '1,000%'], 0, '(6000−5000)/5000 = 20%။', 'အဟောင်းနဲ့ စား။']
    ]
  }),

  'xl-03': D({
    deep: [
      ['Nested IF နဲ့ IFS', 'အဆင့် ၃ ခုထက် ပိုရင် — <b>=IF(B2>=80,"A",IF(B2>=60,"B","C"))</b>။ အသစ် <b>IFS</b> က ပိုဖတ်ရလွယ် — =IFS(B2>=80,"A",B2>=60,"B",TRUE,"C")။ <b>ကြီးတာ အရင်</b> စစ်ရမယ် — 60 အရင်စစ်ရင် 85 ကလည်း "B" ဖြစ်သွားမယ်။'],
      ['AND / OR နဲ့ ပေါင်းသုံး', '<b>=IF(AND(B2>=50,C2>=80%),"အောင်","ကျ")</b> — အမှတ် 50 ကျော် <b>ပြီး</b> တက်ရောက်မှု 80% ကျော်မှ အောင်။ <b>OR</b> — တစ်ခုခု မှန်ရင် မှန်။'],
      ['SUMIFS / COUNTIFS / AVERAGEIFS', 'စည်းကမ်း ၂ ခုထက် ပိုရင် S ပါတဲ့ Function — <b>=SUMIFS(ငွေကော်လံ, ဆိုင်ကော်လံ,"TCL", လကော်လံ,"Dec")</b>။ SUMIFS မှာ ပေါင်းမယ့် ကော်လံက <b>ရှေ့ဆုံး</b>၊ SUMIF မှာ နောက်ဆုံး — ရောတတ်တယ်။ စာ နဲ့ နှိုင်း — ">"&E1 လို ချိတ်ရ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ကော်မရှင် အဆင့်', steps: ['ရောင်းရငွေ 10M ကျော် → 3%', '5M ကျော် → 2%', 'ကျန် → 1%', '=B2*IFS(B2>10000000,3%,B2>5000000,2%,TRUE,1%)'],
        table: [['ဝန်ထမ်း', 'ရောင်းရငွေ', 'နှုန်း', 'ကော်မရှင်'], ['Aung', '12,000,000', '3%', '360,000'], ['Mya', '7,000,000', '2%', '140,000'], ['Hla', '3,000,000', '1%', '30,000']],
        check: '12M × 3% = 360,000' },
      { t: 'ဥပမာ ၃ — SUMIFS ဆိုင် + ပစ္စည်း', steps: ['A — ဆိုင်၊ B — ပစ္စည်း၊ C — ငွေ', 'TCL ဆိုင်က Laptop ရောင်းရငွေ', '=SUMIFS(C:C, A:A,"TCL", B:B,"Laptop")', 'TCL မှာ Laptop ဘယ်နှခါ ရောင်း — =COUNTIFS(A:A,"TCL",B:B,"Laptop")'],
        check: 'SUMIFS — ပေါင်းမယ့် ကော်လံ အရင်' }
    ],
    err: [
      ['Nested IF မှာ သေးတာ အရင် စစ်တာ', '<b>ကြီးတာ အရင်</b> (>=80 → >=60 → ကျန်)'],
      ['SUMIFS မှာ ပေါင်းမယ့်ကော်လံကို နောက်ဆုံး ထားတာ', 'SUMIFS(<b>sum_range</b>, criteria_range1, criteria1, …)'],
      ['စာ စည်းကမ်းကို " " မပါဘဲ ရေးတာ (=COUNTIF(A:A,TCL))', '<b>"TCL"</b> — စာကို မျက်တောင်အဖွင့်အပိတ်']
    ],
    prac: [
      ['အမှတ် 75 — =IF(B2>=80,"A",IF(B2>=60,"B","C")) ရလဒ်?', '<b>B</b>'],
      ['A ကော်လံမှာ "KT" ဘယ်နှခါ ပါလဲ Formula?', '<b>=COUNTIF(A:A,"KT")</b>'],
      ['ငွေ 1,000,000 ကျော်တဲ့ အရောင်းတွေရဲ့ စုစုပေါင်း?', '<b>=SUMIF(C:C,">1000000")</b>']
    ],
    quiz: [
      ['AND(TRUE, FALSE) ရလဒ်?', ['TRUE', 'FALSE', 'Error'], 1, 'AND က အားလုံး မှန်မှ TRUE။', 'နှစ်ခုလုံး လို။'],
      ['SUMIFS ရဲ့ ပထမ argument?', ['ပေါင်းမယ့် ကော်လံ', 'စည်းကမ်း', 'စည်းကမ်း ကော်လံ'], 0, 'sum_range က ရှေ့ဆုံး။', 'S ပါရင် ပေါင်းမယ့်ဟာ အရင်။'],
      ['=IF(OR(A1>10,B1>10),"Yes","No") — A1=5, B1=12', ['Yes', 'No', 'Error'], 0, 'B1>10 မှန်လို့ OR = TRUE။', 'တစ်ခု မှန်ရင် လုံလောက်။']
    ]
  }),

  'xl-04': D({
    deep: [
      ['VLOOKUP ရဲ့ ကန့်သတ်ချက်', 'VLOOKUP က ရှာမယ့် ကော်လံ <b>ဘယ်ဘက်ဆုံး</b>မှာ ရှိမှ ရတယ်၊ ဘယ်ဘက်ကို ပြန်ယူလို့ မရ။ ကော်လံ နံပါတ် (3) ကို ရိုက်ထည့်ရလို့ ကော်လံ ထပ်ထည့်ရင် အဖြေ မှားသွားတယ်။ <b>XLOOKUP</b> (Excel 365/2021၊ Google Sheets) မှာ ဒီပြဿနာ မရှိ။'],
      ['XLOOKUP အပြည့်အစုံ', '<b>=XLOOKUP(ရှာမည်, ရှာကော်လံ, ယူကော်လံ, "မတွေ့ရင်", match_mode)</b>။ 4th argument မှာ "မရှိပါ" ထည့်ရင် #N/A မပေါ်။ ယူကော်လံ နေရာမှာ ကော်လံ ၂ ခု (C:D) ပေးရင် တစ်ခါတည်း ၂ ခု ယူ။'],
      ['INDEX + MATCH (Excel ဟောင်းအတွက်)', '<b>=INDEX(ယူကော်လံ, MATCH(ရှာမည်, ရှာကော်လံ, 0))</b>။ MATCH က အတန်းနံပါတ် ရှာ၊ INDEX က အဲဒီ အတန်းက တန်ဖိုး ယူ။ 0 = အတိအကျ။ ဘယ်ဘက်ကို ယူလို့ရပြီး Excel ဗားရှင်း အားလုံးမှာ အလုပ်လုပ်တယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — XLOOKUP မတွေ့ရင် စာပြ', steps: ['ဈေးစာရင်း Sheet — A: Code, B: နာမည်, C: ဈေး', 'Invoice — =XLOOKUP(A2, Price!A:A, Price!C:C, "Code မှား")', 'Code "LP-99" မရှိ → "Code မှား" ပြ'],
        check: '#N/A အစား နားလည်လွယ်တဲ့ စာ' },
      { t: 'ဥပမာ ၃ — INDEX/MATCH ဘယ်ဘက် ယူ', steps: ['A: နာမည်, B: Code', 'Code "LP-01" ရဲ့ နာမည် လိုချင် (Code က ညာဘက်မှာ)', '=INDEX(A:A, MATCH("LP-01", B:B, 0))'],
        table: [['A နာမည်', 'B Code'], ['ThinkPad E14', 'LP-01'], ['HP 15s', 'LP-02'], ['Dell Vostro', 'LP-03']],
        check: 'MATCH → 2 (အတန်း) → INDEX → ThinkPad E14 (ခေါင်းစဉ်အတန်း ပါလို့ 2)' }
    ],
    err: [
      ['VLOOKUP 4th argument ချန်တာ', '<b>FALSE</b> (သို့) 0 — အတိအကျ ရှာ'],
      ['ရှာမယ့် Code မှာ Space ပိုပါတာ ("LP-01 ")', '<b>=TRIM()</b> နဲ့ ရှင်း'],
      ['ဈေးစာရင်း Range ကို $ မပါဘဲ ကူးတာ', '<b>$A$2:$C$100</b> (သို့) Table/ကော်လံ အပြည့် A:C']
    ],
    prac: [
      ['Code A2 ရဲ့ ဈေး (Price sheet ကော်လံ C) — XLOOKUP?', '<b>=XLOOKUP(A2,Price!A:A,Price!C:C)</b>'],
      ['VLOOKUP နဲ့ အတူတူ ရေးပါ (Code A ကော်လံ၊ ဈေး C ကော်လံ)', '<b>=VLOOKUP(A2,Price!A:C,3,FALSE)</b>'],
      ['#N/A ပေါ်ရင် အကြောင်း ၂ ခု?', 'Code <b>မရှိ</b> (သို့) <b>Space/စာလုံးပုံစံ</b> မတူ (ဂဏန်း vs စာ)']
    ],
    quiz: [
      ['VLOOKUP က ဘယ်ဘက်ကို ယူလို့?', ['ရ', 'မရ', 'Sheet မှာပဲ ရ'], 1, 'ရှာကော်လံ ဘယ်ဆုံး ဖြစ်ရ။', 'V = ဒေါင်၊ ညာဘက်ကိုပဲ။'],
      ['MATCH(…, …, 0) ရဲ့ 0?', ['အတိအကျ', 'အနီးစပ်ဆုံး', 'သုည ပြ'], 0, '0 = Exact match။', 'VLOOKUP FALSE နဲ့ တူ။'],
      ['XLOOKUP မှာ မတွေ့ရင် စာပြချင်?', ['4th argument', 'IF', 'TRIM'], 0, 'if_not_found argument။', 'ထပ်ဖြည့်လို့ရတဲ့ နေရာ။']
    ]
  }),

  'xl-05': D({
    deep: [
      ['Data table ရဲ့ စည်းကမ်း', 'အတန်း ၁ = <b>ခေါင်းစဉ်</b> တစ်ကြောင်းတည်း · အတန်းတစ်ခု = မှတ်တမ်း တစ်ခု · ကော်လံ တစ်ခု = အချက်အလက် အမျိုးအစား တစ်ခု (ရက်စွဲ၊ ဆိုင်၊ ပစ္စည်း၊ အရေ၊ ငွေ)။ Merge cells၊ အတန်းလွတ်၊ ကော်လံထဲ စုစုပေါင်း ရောထည့်တာ မလုပ်ရ — Filter၊ Pivot၊ Formula အားလုံး ပျက်တယ်။'],
      ['Table (Ctrl + T) ရဲ့ အကျိုး', 'Table ပြောင်းရင် — အတန်းအသစ် ထည့်တိုင်း Formula/Format အလိုလို ဆင်း၊ Filter ခလုတ် အလိုလို၊ Formula မှာ <b>=SUM(Sales[Amount])</b> လို ကော်လံနာမည်နဲ့ ရေးလို့ရ (Structured reference)။ Table Design → Total Row ဖွင့်ရင် အောက်ဆုံးမှာ စုစုပေါင်း။'],
      ['Sort, Filter, Freeze', '<b>Ctrl + Shift + L</b> — Filter ဖွင့်/ပိတ်။ View → <b>Freeze Panes → Freeze Top Row</b> — Scroll လုပ်လည်း ခေါင်းစဉ် မြင်။ Sort လုပ်ရင် Table တစ်ခုလုံး ရွေးထား (ကော်လံ တစ်ခုတည်း Sort ရင် Data ကွဲ)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — စတော့ စာရင်း', steps: ['ကော်လံ — Code, ပစ္စည်း, အဖွင့်, ဝင်, ထွက်, လက်ကျန်, Reorder level', 'လက်ကျန် =D2+E2−F2', 'အခြေအနေ =IF(G2<=H2,"မှာရန်","OK")'],
        table: [['Code', 'ပစ္စည်း', 'အဖွင့်', 'ဝင်', 'ထွက်', 'လက်ကျန်', 'Reorder', 'အခြေအနေ'], ['LP-01', 'ThinkPad', '10', '5', '12', '3', '4', 'မှာရန်'], ['MS-01', 'Mouse', '50', '0', '20', '30', '15', 'OK']],
        check: '10 + 5 − 12 = 3 ≤ 4 → မှာရန်' },
      { t: 'ဥပမာ ၃ — Table Total Row', steps: ['Data ရွေး → Ctrl + T → My table has headers ✓', 'Table Design → Table Name: Sales', 'Total Row ✓ → Amount ကော်လံ Sum ရွေး', 'တခြား Sheet မှာ =SUM(Sales[Amount])'],
        check: 'အတန်းအသစ် ထည့်လည်း Total အလိုလို ပြောင်း' }
    ],
    err: [
      ['ခေါင်းစဉ်ကို Merge လုပ်ပြီး ၂ ကြောင်း ထားတာ', 'ခေါင်းစဉ် <b>တစ်ကြောင်းတည်း</b> · Merge အစား Center Across Selection'],
      ['ကော်လံ တစ်ခုတည်း Sort လုပ်တာ', 'Table တစ်ခုလုံး ရွေးပြီး <b>Data → Sort</b>'],
      ['ရက်စွဲကို "12 Dec" လို စာအဖြစ် ရိုက်တာ', '<b>Date format</b> — Filter/Sort မှန်']
    ],
    prac: [
      ['Filter ဖွင့်/ပိတ် Shortcut?', '<b>Ctrl + Shift + L</b>'],
      ['အဖွင့် 20, ဝင် 15, ထွက် 28 — လက်ကျန်?', '20 + 15 − 28 = <b>7</b>'],
      ['ဆိုင် နေ့စဉ် အရောင်း ၁၀ ကြောင်း ဇယားလုပ်ပြီး Ctrl + T၊ Total Row၊ Freeze ထည့်ပါ', 'ကော်လံ — ရက်စွဲ၊ ဆိုင်၊ ပစ္စည်း၊ အရေ၊ ဈေး၊ <b>ငွေ = အရေ × ဈေး</b>']
    ],
    quiz: [
      ['Table ပြောင်း Shortcut?', ['Ctrl + T', 'Ctrl + L', 'Alt + T'], 0, 'Ctrl + T = Table။', 'T = Table။'],
      ['Data table မှာ မလုပ်သင့်တာ?', ['Merge cells', 'ခေါင်းစဉ် ၁ ကြောင်း', 'Date format'], 0, 'Merge က Filter/Sort ပျက်။', 'Pivot မကြိုက်တာ။'],
      ['=SUM(Sales[Amount]) က?', ['Sales Table ရဲ့ Amount ကော်လံ ပေါင်း', 'Sheet နာမည်', 'Error'], 0, 'Structured reference။', 'Table + ကော်လံ နာမည်။']
    ]
  }),

  'xl-06': D({
    deep: [
      ['Gross margin နဲ့ Mark-up', '<b>Gross margin %</b> = (ရောင်းဈေး − ဝယ်ဈေး) ÷ <b>ရောင်းဈေး</b> · <b>Mark-up %</b> = (ရောင်းဈေး − ဝယ်ဈေး) ÷ <b>ဝယ်ဈေး</b>။ 10,000 နဲ့ဝယ် 12,500 နဲ့ရောင်း — Margin 20%၊ Mark-up 25%။ Margin 25% လိုချင်ရင် ရောင်းဈေး = ဝယ်ဈေး ÷ (1 − 25%)။'],
      ['Break-even (အရှုံးအမြတ် ညီချက်)', 'ပုံသေ ကုန်ကျ (ဆိုင်ခ၊ လစာ) ကို ဖုံးဖို့ ဘယ်လောက် ရောင်းရမလဲ — <b>Break-even sales = Fixed cost ÷ Gross margin %</b>။ ပုံသေ 1,500,000 · Margin 25% → 6,000,000 ရောင်းမှ အမြတ် သုည။ အဲဒီ ကျော်တဲ့ အရောင်းတိုင်းရဲ့ 25% က အမြတ်။'],
      ['Scenario — Best / Base / Worst', 'ယူဆချက် Cell (တိုးနှုန်း၊ Margin) ကို ပြောင်းရုံနဲ့ ရလဒ် ပြောင်းအောင် တည်ဆောက်။ Data → What-If Analysis → <b>Goal Seek</b> — "Net profit 2,000,000 ရဖို့ အရောင်း ဘယ်လောက်လိုလဲ" ကို အလိုလို ရှာပေး။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Break-even', steps: ['ဆိုင်ခ 600,000 + လစာ 800,000 + မီး 100,000 = Fixed 1,500,000', 'Gross margin 25%', 'Break-even = 1,500,000 ÷ 25% = 6,000,000', 'အရောင်း 8,000,000 ဆိုရင် အမြတ် = (8,000,000 − 6,000,000) × 25% = 500,000'],
        check: '8,000,000 × 25% − 1,500,000 = 500,000' },
      { t: 'ဥပမာ ၃ — Scenario ၃ မျိုး', steps: ['အရောင်း 8M · Fixed 1.5M', 'Margin ပဲ ပြောင်းကြည့်'],
        table: [['', 'Worst', 'Base', 'Best'], ['Margin', '20%', '25%', '30%'], ['Gross profit', '1,600,000', '2,000,000', '2,400,000'], ['Net profit', '100,000', '500,000', '900,000']],
        check: 'Margin 5% ကွာတာနဲ့ အမြတ် 400,000 ကွာ' }
    ],
    err: [
      ['Mark-up နဲ့ Margin ကို တူတူထင်တာ', 'Margin — <b>ရောင်းဈေး</b>နဲ့ စား · Mark-up — <b>ဝယ်ဈေး</b>နဲ့ စား'],
      ['ယူဆချက် ဂဏန်းကို Formula ထဲ ရိုက်ထည့်တာ (=B2*1.1)', 'ယူဆချက် Cell သီးသန့် — <b>=B2*(1+$F$1)</b>'],
      ['ငွေသား ဝင်တာကို အမြတ်လို့ ထင်တာ', 'အမြတ် = ဝင်ငွေ − <b>ကုန်ကျ အားလုံး</b> (အကြွေး၊ စတော့ ပါ)']
    ],
    prac: [
      ['ဝယ် 8,000 · Margin 20% လိုချင် — ရောင်းဈေး?', '8,000 ÷ (1 − 20%) = <b>10,000</b>'],
      ['Fixed 2,000,000 · Margin 20% — Break-even?', '2,000,000 ÷ 20% = <b>10,000,000</b>'],
      ['ဝယ် 12,000 ရောင်း 15,000 — Mark-up နဲ့ Margin?', 'Mark-up = 3,000/12,000 = <b>25%</b> · Margin = 3,000/15,000 = <b>20%</b>']
    ],
    quiz: [
      ['Break-even = ?', ['Fixed ÷ Margin %', 'Sales × Margin', 'Fixed − Sales'], 0, 'ပုံသေကုန်ကျ ဖုံးဖို့ အရောင်း။', 'အမြတ် သုည အမှတ်။'],
      ['Goal Seek ဘာလုပ်လဲ?', ['ရလဒ် လိုချင်တာ ရဖို့ Input ကို ရှာ', 'ဇယား အရောင်', 'Chart'], 0, 'ပန်းတိုင်ကနေ ပြန်တွက်။', 'Goal = ပန်းတိုင်။'],
      ['ဝယ် 100 ရောင်း 125 — Margin?', ['25%', '20%', '125%'], 1, '25 ÷ 125 = 20%။', 'ရောင်းဈေးနဲ့ စား။']
    ]
  }),

  'xl-07': D({
    deep: [
      ['Sheet ချိတ်ဆက်ပုံ ၃ မျိုး', '(၁) Sheet တစ်ခုထဲ — <b>=TCL!B5</b> (၂) Sheet နာမည်မှာ Space ပါရင် — <b>=\'Kengtung Shop\'!B5</b> (၃) ဖိုင်အပြင်ဘက် — <b>=[Sales.xlsx]TCL!B5</b> (ဖိုင်ရွှေ့ရင် Link ပျက်လို့ ရှောင်)။ Google Sheets မှာ ဖိုင်ချင်း — <b>IMPORTRANGE</b>။'],
      ['3D SUM', 'Sheet တွေ ပုံစံ တူတူ ဖြစ်ရင် <b>=SUM(TCL:YGN!B5)</b> — TCL နဲ့ YGN ကြားက Sheet အားလုံးရဲ့ B5 ပေါင်း။ Sheet အသစ်ကို အကြား (TCL နဲ့ YGN ကြား) ဆွဲထည့်ရင် အလိုလို ပါ၊ အပြင်ထားရင် မပါ။'],
      ['Named range', 'Cell တစ်ခုကို နာမည်ပေး — Formulas → Define Name → <b>ExRate</b>။ ပြီးရင် =B2*ExRate လို ရေးလို့ရ — $F$1 ထက် ဖတ်ရလွယ်၊ Sheet တိုင်းက သုံးလို့ရ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — 3D SUM Summary', steps: ['Sheet — TCL, KT, YGN (B5 = လစဉ် အရောင်း)', 'Summary!B2 =SUM(TCL:YGN!B5)', 'TGI Sheet အသစ်ကို KT နဲ့ YGN ကြား ထည့် → အလိုလို ပေါင်း'],
        table: [['ဆိုင်', 'B5'], ['TCL', '8,000,000'], ['KT', '5,500,000'], ['YGN', '12,000,000'], ['Summary', '25,500,000']],
        check: '8 + 5.5 + 12 = 25.5 M' },
      { t: 'ဥပမာ ၃ — Named range ငွေလဲနှုန်း', steps: ['Settings!B1 = 0.0072 (ကျပ် → ဘတ်)', 'Define Name → MMK2THB', 'ဆိုင် Sheet တိုင်း =C5*MMK2THB'],
        check: 'နှုန်းပြောင်းရင် Settings တစ်နေရာပဲ ပြင်' }
    ],
    err: [
      ['ဆိုင် Sheet တွေ ပုံစံ မတူဘဲ 3D SUM သုံးတာ', 'Sheet အားလုံး <b>Template တူ</b> (B5 = အရောင်း အမြဲ)'],
      ['တခြားဖိုင်ကို Link ပြီး ဖိုင်ရွှေ့တာ', 'Sheet တစ်ဖိုင်ထဲ စု (သို့) Google Sheets <b>IMPORTRANGE</b>'],
      ['Summary ကို ဂဏန်း ကူးထည့်တာ', '<b>Formula နဲ့ ချိတ်</b> — ဆိုင်က ပြင်ရင် အလိုလို ပြောင်း']
    ],
    prac: [
      ['Sheet "KT Shop" ရဲ့ C10 ကို ညွှန်းပါ', "<b>='KT Shop'!C10</b>"],
      ['Jan မှ Dec Sheet ၁၂ ခုရဲ့ D20 ပေါင်း', '<b>=SUM(Jan:Dec!D20)</b>'],
      ['Sheet ၃ ခု (A, B, C) နဲ့ Summary လုပ်ပြီး B ကို ပြင်ရင် Summary ပြောင်းလား စစ်ပါ', '<b>=SUM(A:C!B2)</b> — ပြောင်းရင် ချိတ်ဆက်မှု မှန်']
    ],
    quiz: [
      ['Sheet နာမည်မှာ Space ပါရင်?', ["'Sheet Name'!A1", 'Sheet Name!A1', '"Sheet Name"!A1'], 0, 'Single quote နဲ့ အုပ်။', "' ' သုံး။"],
      ['=SUM(TCL:YGN!B5) ကို ဘာခေါ်လဲ?', ['3D reference', 'XLOOKUP', 'Pivot'], 0, 'Sheet အများကြီး ဖြတ်ပေါင်း။', 'အထပ်လိုက်။'],
      ['Google Sheets ဖိုင်ချင်း ဆွဲယူ?', ['IMPORTRANGE', 'VLOOKUP', 'SUMIF'], 0, 'IMPORTRANGE(url, range)။', 'Import။']
    ]
  }),

  'xl-08': D({
    deep: [
      ['Pivot Table အတွက် Data ပြင်ဆင်', 'Pivot က Data <b>ရှင်းမှ</b> မှန်တယ် — ခေါင်းစဉ် တစ်ကြောင်း၊ အတန်းလွတ် မရှိ၊ ရက်စွဲ Date format၊ ဆိုင်နာမည် စာလုံးပေါင်း တူ ("TCL" vs "Tcl" ဆို ၂ ခု ကွဲ)။ Data ကို <b>Table (Ctrl+T)</b> ပြောင်းပြီးမှ Pivot ဆောက်ရင် Data အသစ် ထည့်ပြီး Refresh နှိပ်ရုံနဲ့ ပါ။'],
      ['Values ရဲ့ တွက်ပုံ ပြောင်းနည်း', 'Values က ပုံမှန် <b>Sum</b>။ Value Field Settings → Count (ဘယ်နှခါ ရောင်း)၊ Average၊ Max။ <b>Show Values As → % of Grand Total</b> — ဆိုင်တစ်ခုချင်း ဝေစု %။ ရက်စွဲကို Rows ထဲ ဆွဲရင် Right-click → <b>Group → Months</b>။'],
      ['Dashboard ဆောက်နည်း', 'Pivot ၂–၃ ခု + PivotChart + <b>Slicer</b> (Insert → Slicer → ဆိုင်) — Slicer တစ်ခုကို Pivot အားလုံး ချိတ်ချင်ရင် Slicer → Report Connections။ Data → <b>Refresh All (Ctrl + Alt + F5)</b>။ Google Sheets မှာ Insert → Pivot table၊ Filter ကို Slicer အဖြစ် ထည့်လို့ရ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ဆိုင်အလိုက် % ဝေစု', steps: ['Rows — ဆိုင် · Values — ငွေ (Sum)', 'ငွေကို Values ထဲ ထပ်ဆွဲ → Show Values As → % of Grand Total'],
        table: [['ဆိုင်', 'ငွေ', '% ဝေစု'], ['YGN', '12,000,000', '47.1%'], ['TCL', '8,000,000', '31.4%'], ['KT', '5,500,000', '21.6%'], ['Grand Total', '25,500,000', '100%']],
        check: '12 ÷ 25.5 = 47.06%' },
      { t: 'ဥပမာ ၃ — လအလိုက် Group', steps: ['Rows — ရက်စွဲ → Right-click → Group → Months', 'Columns — ပစ္စည်းအမျိုးအစား', 'Values — အရေ (Count)', 'PivotChart → Line'],
        check: 'ဘယ်လမှာ Laptop ရောင်းအား အမြင့်ဆုံးလဲ မြင်' }
    ],
    err: [
      ['Data အသစ်ထည့်ပြီး Refresh မလုပ်တာ', 'Data → <b>Refresh All</b>'],
      ['"TCL", "Tcl", "TCL " ရောနေတာ', 'Pivot မတိုင်ခင် <b>TRIM/Find & Replace</b> နဲ့ ညှိ'],
      ['Pivot ပေါ်မှာ ဂဏန်း လက်နဲ့ ပြင်တာ', '<b>မူလ Data</b>မှာ ပြင် → Refresh']
    ],
    prac: [
      ['ပစ္စည်းအလိုက် ဘယ်နှခါ ရောင်းလဲ — Values ကို ဘာ ပြောင်းမလဲ?', 'Value Field Settings → <b>Count</b>'],
      ['Refresh All Shortcut?', '<b>Ctrl + Alt + F5</b>'],
      ['အရောင်း ၃၀ ကြောင်း Data နဲ့ ဆိုင်×လ Pivot + Slicer (ပစ္စည်း) လုပ်ပါ', 'Rows ဆိုင် · Columns လ · Values ငွေ · <b>Slicer</b> ပစ္စည်း']
    ],
    quiz: [
      ['Pivot Data ရဲ့ ဝေစု % ပြ?', ['Show Values As → % of Grand Total', 'Sort', 'Freeze'], 0, 'Values ပြပုံ ပြောင်း။', 'Show Values As။'],
      ['ရက်စွဲကို လအလိုက် စု?', ['Group → Months', 'Filter', 'Count'], 0, 'Right-click → Group။', 'အုပ်စုဖွဲ့။'],
      ['Slicer က?', ['ခလုတ်နဲ့ Filter လုပ်', 'Chart အရောင်', 'Cell ပေါင်း'], 0, 'နှိပ်ရုံနဲ့ Filter။', 'ခလုတ် Filter။']
    ]
  })
};
