// LCCI Level 3 — Advanced Accounting (a3-01 … a3-10)
const L = require('./_L');

module.exports = {
  'a3-01': L({
    wh: 'အစုစပ်ပြောင်းလဲမှု — Partner အသစ် ဝင် / ဟောင်း ထွက်',
    w: 'Partner ဝင်/ထွက်တိုင်း အစုစပ်ဟောင်း <b>ပြီးဆုံး</b>ပြီး အသစ် စတယ်လို့ ယူဆတယ်။ ဒါကြောင့် (၁) ပိုင်ဆိုင်မှုတွေကို ယနေ့တန်ဖိုးနဲ့ <b>Revaluation</b> ပြန်လုပ် (၂) <b>Goodwill</b> ကို တန်ဖိုးဖြတ် (၃) အမြတ်/အရှုံးကို Partner ဟောင်းတွေကြား <b>အချိုးဟောင်း</b>နဲ့ ခွဲ — Partner အသစ်က သူ မဝင်ခင်က တိုးလာတဲ့ တန်ဖိုးကို မရသင့်လို့။',
    wx: 'Ko Aung နဲ့ Ko Min ဆိုင်ကို ၅ နှစ် လုပ်ပြီး ဆိုင်ခန်း တန်ဖိုး တက်လာ — Ma Hla အသစ်ဝင်ရင် အဲဒီ တန်ဖိုးတိုးကို Aung နဲ့ Min ပဲ ရသင့်တယ်။',
    yh: 'တရားမျှတမှု',
    y: 'Revaluation နဲ့ Goodwill မလုပ်ရင် Partner ဟောင်းတွေ ဆယ်စုနှစ်ချီ တည်ဆောက်ခဲ့တဲ့ တန်ဖိုးကို Partner အသစ်က အလကား ရသွားမယ်။ Partner ထွက်တဲ့အခါလည်း ထွက်သူကို တန်ဖိုး အမှန်နဲ့ ပေးရမယ်။',
    hh: 'ဝင်/ထွက် အဆင့်',
    rules: [
      ['Revaluation account', ['Asset တန်ဖိုးတက် → Dr Asset · Cr Revaluation', 'Asset တန်ဖိုးကျ → Dr Revaluation · Cr Asset', 'Balance (အမြတ်) → Partner Capital ကို <b>အချိုးဟောင်း</b>']],
      ['Goodwill (မထားရင်)', ['ဖန်တီး — Dr Goodwill · Cr Capitals (<b>အချိုးဟောင်း</b>)', 'ဖျက် — Dr Capitals (<b>အချိုးသစ်</b>) · Cr Goodwill', 'Partner ထွက် — ပေးရမယ့်ငွေ = Capital + Current + ဝေစု']]
    ],
    et: 'ဥပမာ — Ma Hla ဝင်ခြင်း (A:B 3:2 → A:B:C 2:2:1)',
    steps: ['A Capital 5,000,000 · B 4,000,000', 'Revaluation — Property +1,000,000 · Inventory −200,000 → အမြတ် 800,000 → A 480,000 · B 320,000', 'C ငွေ 3,000,000 ထည့်', 'Goodwill 1,500,000 (မထား) — Cr A 900,000 B 600,000 · Dr A 600,000 B 600,000 C 300,000'],
    table: [['Capital', 'A', 'B', 'C'], ['အစ / ထည့်ငွေ', '5,000,000', '4,000,000', '3,000,000'], ['Revaluation', '480,000', '320,000', '—'], ['Goodwill Cr (3:2)', '900,000', '600,000', '—'], ['Goodwill Dr (2:2:1)', '(600,000)', '(600,000)', '(300,000)'], ['အသစ်', '5,780,000', '4,320,000', '2,700,000']],
    check: 'C က Goodwill 300,000 "ဝယ်" — A ကို 300,000 သွား (A ရဲ့ အချိုး 3/5 → 2/5 လျော့လို့)',
    gl: [['Admission', 'Partner အသစ် ဝင်ခြင်း'], ['Retirement', 'Partner ထွက်ခြင်း'], ['Revaluation account', 'တန်ဖိုး ပြန်သတ်မှတ် စာရင်း'], ['Goodwill', 'အမည်ကောင်း တန်ဖိုး'], ['Old / New ratio', 'အချိုး ဟောင်း / သစ်']],
    quiz: [
      ['Revaluation အမြတ်ကို ဘယ်အချိုးနဲ့ ခွဲ?', ['အချိုးဟောင်း', 'အချိုးသစ်', 'အညီအမျှ'], 0, 'ဝင်ခါနီး တိုးလာတာ — Partner ဟောင်းများ ပိုင်။', 'Partner အသစ် မဝင်ခင်က ဖြစ်ခဲ့တာ။'],
      ['Goodwill ကို စာအုပ်ထဲ မထားရင် ဖျက်တဲ့ Dr?', ['Capitals အချိုးသစ်', 'Capitals အချိုးဟောင်း', 'Bank'], 0, 'အစုစပ်အသစ် Partner အားလုံး ဖျက်။', 'ဖျက်ချိန်မှာ ဘယ်သူတွေ ပိုင်ရှင်လဲ။'],
      ['Property 4,000,000 → 5,000,000 Entry?', ['Dr Property · Cr Revaluation 1,000,000', 'Dr Revaluation · Cr Property', 'Dr Bank · Cr Property'], 0, 'Asset တိုး — Dr Asset။', 'တန်ဖိုး တက်တာ။']
    ],
    take: ['ဝင်/ထွက် = အစုစပ်ဟောင်း ပြီး', 'Revaluation + Goodwill → အချိုးဟောင်း', 'Goodwill ဖျက် → အချိုးသစ်']
  }),

  'a3-02': L({
    wh: 'အစုစပ် ဖျက်သိမ်းခြင်း — Realisation account',
    w: 'အစုစပ်ကို ပိတ်ရင် ပိုင်ဆိုင်မှုတွေ ရောင်း၊ ကြွေးတွေ ဆပ်ပြီး ကျန်ငွေကို Partner တွေကို ပြန်ပေးတယ်။ ရောင်းရငွေနဲ့ စာအုပ်တန်ဖိုး ကွာတာကို <b>Realisation account</b> မှာ စုပြီး အမြတ်/အရှုံးကို အချိုးအတိုင်း ခွဲတယ်။ နောက်ဆုံး Bank = Capital စုစုပေါင်း ဖြစ်ရမယ်။',
    wx: 'ကွန်ပျူတာဆိုင် ပိတ်တော့ ပစ္စည်းတွေကို ဈေးလျှော့ ရောင်းရ — ရှုံးတာကို Partner တွေ အချိုးအတိုင်း ခံရ။',
    yh: 'ပိတ်ရင်လည်း စနစ်တကျ',
    y: 'ဘယ်သူ ဘယ်လောက် ပြန်ရမလဲ အငြင်းမပွားဖို့ — ပစ္စည်းတစ်ခုချင်း ရောင်းရငွေ၊ ကုန်ကျစရိတ်၊ ကြွေးဆပ်ငွေ အားလုံး တစ်နေရာထဲ ဖော်ပြ။',
    hh: 'Realisation အဆင့်',
    rules: [
      ['Realisation account', ['Dr — Asset တွေ (Bank မပါ) စာအုပ်တန်ဖိုး', 'Dr — ဖျက်သိမ်းစရိတ်၊ ကြွေးဆပ်ငွေ', 'Cr — Liabilities စာအုပ်တန်ဖိုး', 'Cr — Asset ရောင်းရငွေ']],
      ['ပိတ်', ['ကွာ = အမြတ်/အရှုံး → Capitals (အချိုးအတိုင်း)', 'Capital ကျန်ငွေကို Bank နဲ့ ပေး', 'Bank = 0 ဖြစ်ရမယ်']]
    ],
    et: 'ဥပမာ — A & B (1:1) ပိတ်',
    steps: ['Equipment 2,000,000 → ရောင်း 1,500,000', 'Inventory 1,200,000 → 1,000,000 · Receivables 800,000 → ရ 750,000', 'Payables 900,000 → ဆပ် 880,000 · စရိတ် 50,000', 'Realisation Dr 4,930,000 · Cr 4,150,000 → <b>Loss 780,000</b> → A 390,000 · B 390,000'],
    table: [['', 'A', 'B'], ['Capital', '2,000,000', '1,600,000'], ['Loss on realisation', '(390,000)', '(390,000)'], ['Bank ပေး', '1,610,000', '1,210,000']],
    check: 'Bank 500,000 + 3,250,000 − 50,000 − 880,000 = 2,820,000 = 1,610,000 + 1,210,000',
    gl: [['Dissolution', 'ဖျက်သိမ်းခြင်း'], ['Realisation account', 'ငွေဖော် စာရင်း'], ['Proceeds', 'ရောင်းရငွေ'], ['Loss on realisation', 'ငွေဖော်ရှုံး']],
    quiz: [
      ['Realisation account ရဲ့ Cr ဘက်?', ['ရောင်းရငွေ + Liabilities', 'Asset စာအုပ်တန်ဖိုး', 'စရိတ်'], 0, 'ရတာ + Liability စာအုပ်တန်ဖိုး Cr။', 'Asset ကို Dr ပို့ထားပြီ။'],
      ['Realisation loss ကို?', ['အချိုးအတိုင်း Capital Dr', 'Bank', 'နောက်နှစ်'], 0, 'အရှုံးကို Partner တွေ ခံ။', 'ပိုင်ရှင်တွေ ခံရ။'],
      ['နောက်ဆုံး Bank balance?', ['သုည', 'Capital စုစုပေါင်း ကျန်', 'Loss'], 0, 'အားလုံး ပေးပြီး Bank = 0။', 'ပိတ်တာ။']
    ],
    take: ['Asset → Realisation Dr', 'ရောင်းရငွေ → Cr', 'Loss/Profit → Capitals → Bank 0']
  }),

  'a3-03': L({
    wh: 'ကုမ္ပဏီ ထုတ်ပြန် ရှင်းတမ်း (IAS 1)',
    w: 'Limited company က ထုတ်ပြန်တဲ့ ရှင်းတမ်းကို <b>IAS 1</b> ပုံစံနဲ့ ပြရတယ် — <b>Statement of profit or loss</b>၊ <b>Statement of financial position</b>၊ <b>Statement of changes in equity</b>၊ Cash flows၊ Notes။ ကုန်ကျစရိတ်ကို <b>Distribution costs</b> (ရောင်း/ပို့) နဲ့ <b>Administrative expenses</b> (ရုံး) ခွဲ၊ <b>Finance costs</b> (အတိုး) နဲ့ <b>Tax</b> ကို သီးခြားပြ။',
    wx: 'ပို့ဆောင်ရေးကား Depreciation က Distribution၊ ရုံး ကွန်ပျူတာ Depreciation က Administrative။',
    yh: 'နိုင်ငံတကာ နှိုင်းယှဉ်လို့ရ',
    y: 'ပုံစံ တူတူ ဖြစ်မှ ရင်းနှီးမြှုပ်နှံသူ၊ ဘဏ်က ကုမ္ပဏီချင်း နှိုင်းလို့ရ။ LCCI Level 3 မှာ ပုံစံမှန်အတွက် အမှတ် သီးသန့် ပေးတယ်။',
    hh: 'Statement of profit or loss ပုံစံ',
    rules: [
      ['အစဉ်', ['Revenue', '− Cost of sales = Gross profit', '− Distribution costs − Administrative expenses', '= Profit from operations', '− Finance costs = Profit before tax', '− Tax = Profit for the year']],
      ['ခွဲခြား', ['Distribution — ရောင်းဝန်ထမ်း၊ ကြော်ငြာ၊ ပို့ကား', 'Admin — ရုံးလစာ၊ စာရင်းစစ်ခ၊ ရုံးငှား', 'Finance — Loan / Debenture အတိုး', 'Dividends → SOCE (P/L မဟုတ်)']]
    ],
    et: 'ဥပမာ',
    steps: ['Revenue 20,000,000 − COS 12,000,000 = GP 8,000,000', 'Distribution 1,800,000 · Admin 2,200,000 → PFO 4,000,000', 'Finance costs 400,000 → PBT 3,600,000', 'Tax 900,000 → Profit for the year 2,700,000'],
    table: [['', '฿'], ['Revenue', '20,000,000'], ['Cost of sales', '(12,000,000)'], ['Gross profit', '8,000,000'], ['Distribution costs', '(1,800,000)'], ['Administrative expenses', '(2,200,000)'], ['Profit from operations', '4,000,000'], ['Finance costs', '(400,000)'], ['Profit before tax', '3,600,000'], ['Tax', '(900,000)'], ['Profit for the year', '2,700,000']],
    check: '8,000 − 1,800 − 2,200 − 400 − 900 = 2,700 (ထောင်)',
    gl: [['Revenue', 'ဝင်ငွေ'], ['Distribution costs', 'ဖြန့်ဖြူးရေး ကုန်ကျ'], ['Administrative expenses', 'စီမံခန့်ခွဲ ကုန်ကျ'], ['Finance costs', 'ငွေကြေး ကုန်ကျ (အတိုး)'], ['SOCE', 'Equity ပြောင်းလဲမှု ရှင်းတမ်း']],
    quiz: [
      ['Debenture အတိုး?', ['Finance costs', 'Admin', 'Distribution'], 0, 'ချေးငွေ အတိုး = Finance costs။', 'ငွေချေး ကုန်ကျ။'],
      ['ကြော်ငြာ?', ['Distribution costs', 'Administrative', 'Cost of sales'], 0, 'ရောင်းရေး ကုန်ကျ။', 'ရောင်းဖို့။'],
      ['Dividends paid ဘယ်မှာ?', ['SOCE', 'P/L expense', 'Cost of sales'], 0, 'Equity ခွဲဝေ — SOCE။', 'ကုန်ကျ မဟုတ်။']
    ],
    take: ['P/L — Revenue မှ Profit for the year', 'Distribution vs Admin ခွဲ', 'Dividends → SOCE']
  }),

  'a3-04': L({
    wh: 'ပိုင်ဆိုင်မှု (PPE) — Cost, Revaluation, Impairment',
    w: '<b>IAS 16</b> အရ PPE ရဲ့ <b>Cost</b> ထဲ — ဝယ်ဈေး + ပို့ခ + တပ်ဆင်ခ + စမ်းသပ်ခ (အသုံးပြုနိုင်အောင် လုပ်တဲ့ ကုန်ကျ) ပါတယ်။ ဝန်ထမ်းသင်တန်း၊ ပြုပြင်ထိန်းသိမ်းခ — Expense။ နောက်ပိုင်း <b>Revaluation model</b> ရွေးရင် တန်ဖိုးတက်တာကို <b>Revaluation surplus</b> (Equity) ထဲ ထည့်တယ်။ တန်ဖိုးက ပြန်ရနိုင်ငွေထက် များနေရင် <b>Impairment</b> (IAS 36) လျော့ရတယ်။',
    wx: 'ဆိုင်ခန်း ဝယ်တုန်းက ၁ ကုဋေ — အခု ၁ ကုဋေ ၂ သန်း ဖြစ်လာရင် Revaluation surplus 4,000,000 (Acc dep ဖယ်ပြီး)။',
    yh: 'ရှင်းတမ်းမှာ တန်ဖိုး အမှန်',
    y: 'Cost မှားထည့်ရင် Depreciation မှား၊ အမြတ်မှား။ Revaluation နဲ့ Impairment က ပိုင်ဆိုင်မှု တန်ဖိုးကို ယနေ့အခြေအနေနဲ့ ကိုက်စေတယ်။',
    hh: 'စည်းကမ်း',
    rules: [
      ['Cost ထဲ ပါ / မပါ', ['ပါ — ဝယ်ဈေး၊ Import duty၊ ပို့ခ၊ တပ်ဆင်၊ စမ်းသပ်', 'မပါ — သင်တန်း၊ Maintenance၊ ဈေးလျှော့ (နုတ်)', 'မပါ — ကြော်ငြာ၊ ရုံးစရိတ်']],
      ['Revaluation · Impairment', ['Acc dep ဖယ် → Dr Asset · Cr Revaluation surplus', 'နောက်ပိုင်း Dep = Revalued ÷ ကျန်သက်တမ်း', 'Recoverable = FV − costs to sell နဲ့ Value in use ထဲက <b>ကြီးတာ</b>', 'CA > Recoverable → Impairment loss']]
    ],
    et: 'ဥပမာ — Building revaluation',
    steps: ['Cost 10,000,000 · Acc dep 2,000,000 → CA 8,000,000', 'Revalued 12,000,000', 'Dr Acc dep 2,000,000 · Dr Building 2,000,000 · Cr Revaluation surplus 4,000,000', 'ကျန်သက်တမ်း ၄၀ နှစ် → Dep = 300,000 / နှစ်'],
    table: [['', '฿'], ['Carrying amount (မပြင်ခင်)', '8,000,000'], ['Revalued amount', '12,000,000'], ['Revaluation surplus', '4,000,000'], ['Depreciation အသစ် (÷40)', '300,000']],
    check: '12,000,000 − 8,000,000 = 4,000,000 · 12,000,000 ÷ 40 = 300,000',
    gl: [['PPE', 'မြေ၊ အဆောက်အဦ၊ စက်ပစ္စည်း'], ['Carrying amount', 'စာအုပ်တန်ဖိုး'], ['Revaluation surplus', 'တန်ဖိုးပြန်သတ် ပိုငွေ'], ['Impairment', 'တန်ဖိုး ကျဆင်းခြင်း'], ['Recoverable amount', 'ပြန်ရနိုင်ငွေ'], ['Value in use', 'အသုံးပြု တန်ဖိုး']],
    quiz: [
      ['Cost ထဲ မပါတာ?', ['ဝန်ထမ်း သင်တန်းခ', 'တပ်ဆင်ခ', 'ပို့ခ'], 0, 'Training — Expense။', 'စက်ကို အသုံးပြုနိုင်အောင် လုပ်တာ မဟုတ်။'],
      ['Revaluation surplus က?', ['Equity', 'Income (P/L)', 'Current liability'], 0, 'Equity reserve (OCI မှတဆင့်)။', 'ရောင်းပြီးသား အမြတ် မဟုတ်။'],
      ['CA 3M · FV−costs 2.2M · VIU 2.5M — Impairment?', ['500,000', '800,000', '0'], 0, 'Recoverable = 2.5M (ကြီးတာ) → 3.0 − 2.5 = 0.5M။', 'နှစ်ခုထဲက ကြီးတာ ယူ။']
    ],
    take: ['Cost = အသုံးပြုနိုင်အောင် ကုန်ကျ', 'Revaluation → Equity surplus', 'Recoverable = ကြီးတာ · CA ပိုရင် Impair']
  }),

  'a3-05': L({
    wh: 'Provisions, Contingencies နဲ့ နှစ်ကုန်ပြီးနောက် ဖြစ်ရပ်',
    w: '<b>Provision</b> (IAS 37) = ပမာဏ/အချိန် မသေချာတဲ့ ကြွေး — (၁) ယခင်ဖြစ်ရပ်ကြောင့် တာဝန် ရှိ (၂) ငွေထွက်ဖို့ <b>Probable</b> (ဖြစ်နိုင်ခြေ ၅၀% ကျော်) (၃) ခန့်မှန်းလို့ရ — ၃ ချက်ပြည့်ရင် မှတ်။ ဖြစ်နိုင်ရုံ (Possible) ဆို <b>Contingent liability</b> — Note မှာပဲ ဖော်ပြ။ <b>IAS 10</b> — နှစ်ကုန်ပြီး ရှင်းတမ်း မထုတ်ခင် ဖြစ်ရပ်ကို <b>Adjusting</b> (နှစ်ကုန်ကတည်းက အခြေအနေ) / <b>Non-adjusting</b> (နောက်မှ ဖြစ်) ခွဲ။',
    wx: 'Laptop အာမခံ ၁ နှစ် ပေးထား — နောက်နှစ် ပြင်ပေးရမယ့် စရိတ်ကို ယခုနှစ် Provision ထား။',
    yh: 'ဆုံးရှုံးနိုင်ခြေကို ဖုံးမထား',
    y: 'ကြွေးဖြစ်နိုင်တာကို မပြရင် ရင်းနှီးသူ လှည့်စားခံရ။ ဒါပေမဲ့ မသေချာတာကို ကြွေးလို့ မှတ်ရင်လည်း အမြတ် လျှော့ပြသလို ဖြစ်။',
    hh: 'ဆုံးဖြတ်ချက် ဇယား',
    rules: [
      ['IAS 37', ['Probable + ခန့်မှန်းရ → <b>Provision</b> (Liability)', 'Possible → <b>Contingent liability</b> (Note)', 'Remote → ဘာမှ မလုပ်', 'Contingent asset — Virtually certain မှ မှတ်']],
      ['IAS 10', ['Adjusting — ဝယ်သူ ဒေဝါလီ (နှစ်ကုန် ကြွေး)၊ Inventory NRV ကျ၊ တရားရုံး ဆုံးဖြတ်', 'Non-adjusting — နှစ်ကုန်ပြီး မီးလောင်၊ ရှယ်ယာ ထုတ်၊ Dividend ကြေညာ → Note']]
    ],
    et: 'ဥပမာ — Warranty provision (Expected value)',
    steps: ['ဒီနှစ် Laptop 2,000 လုံး ရောင်း', '80% — ပြဿနာ မရှိ · 15% — အသေး (ပြင်ခ စုစုပေါင်း 500,000) · 5% — အကြီး (2,000,000)', 'Expected = 0 + 15% × 500,000 + 5% × 2,000,000 = 175,000', 'Dr Warranty expense · Cr Provision 175,000'],
    table: [['ရလဒ်', 'ဖြစ်နိုင်ခြေ', 'ကုန်ကျ', 'Expected'], ['မရှိ', '80%', '0', '0'], ['အသေး', '15%', '500,000', '75,000'], ['အကြီး', '5%', '2,000,000', '100,000'], ['စုစုပေါင်း', '100%', '', '175,000']],
    check: '75,000 + 100,000 = 175,000',
    gl: [['Provision', 'ခန့်မှန်း ကြွေး'], ['Contingent liability', 'ဖြစ်နိုင်ခြေ ကြွေး'], ['Probable', 'ဖြစ်နိုင်ခြေ မြင့်'], ['Adjusting event', 'ပြင်ရမယ့် ဖြစ်ရပ်'], ['Non-adjusting event', 'Note ပဲ ဖော်ပြ']],
    quiz: [
      ['တရားစွဲခံရ — ရှုံးနိုင်ခြေ 30%?', ['Contingent liability (Note)', 'Provision', 'ဘာမှ မလုပ်'], 0, 'Possible — Note။', '၅၀% မရောက်။'],
      ['နှစ်ကုန်ပြီး ၂ ပတ် ဂိုဒေါင် မီးလောင်?', ['Non-adjusting', 'Adjusting', 'Provision'], 0, 'နှစ်ကုန်တုန်းက မရှိတဲ့ အခြေအနေ။', 'နောက်မှ ဖြစ်။'],
      ['နှစ်ကုန်တုန်းက ကြွေးရှိသူ ဒေဝါလီ (နှစ်ကုန်ပြီး သိ)?', ['Adjusting', 'Non-adjusting', 'Contingent'], 0, 'ကြွေးက နှစ်ကုန်မှာ ရှိပြီးသား — ပြင်။', 'အခြေအနေ နှစ်ကုန်ကတည်းက။']
    ],
    take: ['Probable + ခန့်မှန်းရ = Provision', 'Possible = Note', 'Adjusting = နှစ်ကုန် အခြေအနေ']
  }),

  'a3-06': L({
    wh: 'Inventory တန်ဖိုး — FIFO နဲ့ AVCO',
    w: 'ဈေးနှုန်း ပြောင်းနေရင် ရောင်းတဲ့ ကုန်ရဲ့ ကုန်ကျ ဘယ်လောက်လဲ ဆုံးဖြတ်ရ။ <b>FIFO</b> (First in, first out) — အရင်ဝယ်တာ အရင်ထွက် → လက်ကျန်က <b>နောက်ဆုံးဈေး</b>။ <b>AVCO</b> (Weighted average) — ဝယ်တိုင်း ပျမ်းမျှဈေး ပြန်တွက်။ IAS 2 က LIFO ကို ခွင့်မပြု။ ဘယ်နည်းပဲသုံးသုံး နှစ်ကုန်မှာ Cost နဲ့ NRV နိမ့်တာ။',
    wx: 'Mouse ကို အရင် ฿50 နဲ့ ဝယ်၊ နောက် ฿56 — ဈေးတက်နေရင် FIFO က လက်ကျန် တန်ဖိုး ပိုမြင့် → အမြတ် ပိုမြင့်။',
    yh: 'COGS နဲ့ အမြတ် တိုက်ရိုက် ပြောင်း',
    y: 'ဈေးတက်ချိန် FIFO — COGS နိမ့်၊ အမြတ်မြင့်၊ Inventory မြင့်။ AVCO က ဈေးအတက်အကျကို ချောမွေ့စေ။ နည်းလမ်း နှစ်တိုင်း မပြောင်းရ (Consistency)။',
    hh: 'Stock card ဖြည့်နည်း',
    rules: [
      ['FIFO', ['ထွက်တိုင်း အဟောင်းဆုံး Batch က အရင်ယူ', 'Batch ကုန်ရင် နောက် Batch', 'လက်ကျန် = နောက်ဆုံး ဝယ်ဈေးများ']],
      ['AVCO', ['ဝယ်တိုင်း — (လက်ကျန်တန်ဖိုး + ဝယ်ငွေ) ÷ (လက်ကျန် + ဝယ်အရေ)', 'ထွက်တိုင်း — လက်ရှိ ပျမ်းမျှနဲ့', 'ဒသမ ၂ နေရာ']]
    ],
    et: 'ဥပမာ — Mouse stock card (January)',
    steps: ['1 Jan လက်ကျန် 100 @ 50 · 5 Jan ဝယ် 200 @ 56', '10 Jan ရောင်း 250', '20 Jan ဝယ် 150 @ 60 · 25 Jan ရောင်း 120', 'လက်ကျန် 80 ခု'],
    table: [['', 'FIFO', 'AVCO'], ['10 Jan COGS', '13,400', '13,500'], ['25 Jan COGS', '7,000', '7,020'], ['စုစုပေါင်း COGS', '20,400', '20,520'], ['Closing inventory (80)', '4,800', '4,680']],
    check: 'နှစ်နည်းလုံး COGS + Closing = 25,200 (5,000 + 11,200 + 9,000)',
    gl: [['FIFO', 'အရင်ဝင် အရင်ထွက်'], ['AVCO', 'ပျမ်းမျှ ကုန်ကျ'], ['Stock card', 'ကုန်ပစ္စည်း မှတ်တမ်းကတ်'], ['COGS', 'ရောင်းကုန် ကုန်ကျ'], ['Consistency', 'တသမတ်တည်း']],
    quiz: [
      ['ဈေးတက်ချိန် FIFO ရဲ့ Closing inventory?', ['ပိုမြင့်', 'ပိုနိမ့်', 'တူ'], 0, 'လက်ကျန်က နောက်ဆုံး (ဈေးကြီး) ဈေး။', 'ဘယ် Batch ကျန်လဲ။'],
      ['IAS 2 ခွင့်မပြုတဲ့ နည်း?', ['LIFO', 'FIFO', 'AVCO'], 0, 'LIFO ကို IFRS ခွင့်မပြု။', 'နောက်ဝင် အရင်ထွက်။'],
      ['100 @ 50 + 200 @ 56 — AVCO?', ['54', '53', '55'], 0, '16,200 ÷ 300 = 54။', 'ပမာဏ အလေးချိန်။']
    ],
    take: ['FIFO — လက်ကျန် = ဈေးသစ်', 'AVCO — ဝယ်တိုင်း ပျမ်းမျှ ပြန်', 'COGS + Closing = စုစုပေါင်း ဝယ်ငွေ']
  }),

  'a3-07': L({
    wh: 'Marginal costing vs Absorption costing',
    w: '<b>Absorption costing</b> — Fixed production overhead ကို ထုတ်ကုန် တစ်ခုချင်းထဲ ထည့် (OAR — Overhead absorption rate)၊ Closing inventory ထဲလည်း Fixed OH ပါ။ <b>Marginal costing</b> — Variable cost ပဲ ကုန်ကျထဲထည့်၊ Fixed OH အကုန်ကို ကာလ ကုန်ကျ (Period cost) အဖြစ် ချက်ချင်း နုတ်။ ထုတ်တာ ≠ ရောင်းတာ ဖြစ်ရင် အမြတ် ကွာ။',
    wx: '3D print စက်ငှားခ လစဉ် ပုံသေ — Absorption က ပစ္စည်းတစ်ခုချင်း ကုန်ကျထဲ ခွဲထည့်၊ Marginal က လစဉ် ကုန်ကျ တစ်ခါတည်း။',
    yh: 'ဆုံးဖြတ်ချက်နဲ့ ရှင်းတမ်း',
    y: 'ထုတ်ပြန်ရှင်းတမ်း (IAS 2) — Absorption လို။ စီမံခန့်ခွဲမှု ဆုံးဖြတ် (ဈေးသတ်၊ Order လက်ခံ) — Marginal (Contribution) က ပိုရှင်း။',
    hh: 'အမြတ် ကွာခြားချက်',
    rules: [
      ['Marginal', ['Sales − Variable costs = <b>Contribution</b>', '− Fixed costs (အကုန်) = Profit', 'Inventory = Variable cost သာ']],
      ['ကွာခြားချက်', ['ထုတ် > ရောင်း → Absorption profit <b>ပိုမြင့်</b>', 'ကွာ = Inventory အပြောင်းအလဲ (units) × Fixed OAR', 'ထုတ် = ရောင်း → profit တူ']]
    ],
    et: 'ဥပမာ — ထုတ် 6,000 ရောင်း 5,000',
    steps: ['ဈေး 1,000 · Variable 600/unit · Fixed production 1,200,000 · Normal 6,000 → OAR 200', 'Fixed selling 300,000', 'Marginal — Contribution 5,000 × 400 = 2,000,000 − 1,200,000 − 300,000 = 500,000', 'Absorption — GP 5,000 × (1,000 − 800) = 1,000,000 − 300,000 = 700,000'],
    table: [['', 'Marginal', 'Absorption'], ['Sales', '5,000,000', '5,000,000'], ['Cost of sales', '(3,000,000)', '(4,000,000)'], ['Contribution / GP', '2,000,000', '1,000,000'], ['Fixed production', '(1,200,000)', '—'], ['Fixed selling', '(300,000)', '(300,000)'], ['Profit', '500,000', '700,000']],
    check: 'ကွာ 200,000 = Closing 1,000 units × OAR 200',
    gl: [['Marginal costing', 'Variable သာ ကုန်ကျ'], ['Absorption costing', 'Fixed OH ပါ ထည့်'], ['Contribution', 'Fixed ဖုံးငွေ'], ['OAR', 'OH ခွဲထည့်နှုန်း'], ['Period cost', 'ကာလ ကုန်ကျ']],
    quiz: [
      ['Marginal costing မှာ Inventory?', ['Variable cost သာ', 'Fixed ပါ', 'ရောင်းဈေး'], 0, 'Fixed OH မပါ။', 'Variable သာ။'],
      ['ထုတ် > ရောင်း — ဘယ် Profit မြင့်?', ['Absorption', 'Marginal', 'တူ'], 0, 'Fixed OH တစ်ချို့ Inventory ထဲ ကျန်။', 'နောက်လ ရွှေ့သွား။'],
      ['Inventory 500 units တိုး · OAR 300 — ကွာ?', ['150,000', '300,000', '500'], 0, '500 × 300။', 'Units × OAR။']
    ],
    take: ['Marginal — Fixed အကုန် ချက်ချင်း', 'Absorption — Fixed ကို Inventory ထဲ', 'ကွာ = ΔInventory × OAR']
  }),

  'a3-08': L({
    wh: 'Break-even နဲ့ CVP (Cost-Volume-Profit)',
    w: 'Unit တစ်ခုချင်း <b>Contribution</b> = ဈေး − Variable cost။ Contribution တွေက Fixed cost ကို အရင် ဖုံး၊ ပြီးမှ အမြတ်။ <b>Break-even units</b> = Fixed ÷ Contribution per unit · <b>C/S ratio</b> = Contribution ÷ ဈေး · <b>Margin of safety</b> = (ရောင်းမည် − BE) ÷ ရောင်းမည်။',
    wx: 'Laptop bag တစ်လုံး ฿1,000 ရောင်း ကုန်ကျ ฿600 — ฿400 စီ စုပြီး ဆိုင်ခ/လစာ ฿1,500,000 ဖုံးရ — 3,750 လုံး ရောင်းမှ အရင်းကြေ။',
    yh: 'ပစ်မှတ် သတ်မှတ်',
    y: 'ဘယ်လောက် ရောင်းမှ အရှုံးမရှိလဲ၊ အမြတ် ฿500,000 လိုချင်ရင် ဘယ်လောက်လဲ၊ ဈေးလျှော့ရင် ဘယ်လောက် ပိုရောင်းရမလဲ — မြန်မြန် ဖြေနိုင်။',
    hh: 'ဖော်မြူလာ',
    rules: [
      ['အခြေ', ['CPU = Price − Variable cost', 'BE units = Fixed ÷ CPU', 'BE revenue = Fixed ÷ C/S ratio']],
      ['ပစ်မှတ်', ['Target units = (Fixed + Target profit) ÷ CPU', 'Margin of safety = (Budget − BE) ÷ Budget', 'Profit = (Units × CPU) − Fixed']]
    ],
    et: 'ဥပမာ',
    steps: ['Price 1,000 · Variable 600 → CPU 400 · C/S 40%', 'Fixed 1,500,000 → BE = 3,750 units (฿3,750,000)', 'Target profit 500,000 → (1,500,000 + 500,000) ÷ 400 = 5,000 units', 'Budget 5,000 → MOS = (5,000 − 3,750) ÷ 5,000 = 25%'],
    table: [['Units', 'Revenue', 'Total cost', 'Profit'], ['2,000', '2,000,000', '2,700,000', '(700,000)'], ['3,750', '3,750,000', '3,750,000', '0'], ['5,000', '5,000,000', '4,500,000', '500,000'], ['6,000', '6,000,000', '5,100,000', '900,000']],
    check: '5,000 × 400 − 1,500,000 = 500,000',
    gl: [['Contribution per unit', 'တစ်ခုချင်း ဖုံးငွေ'], ['C/S ratio', 'Contribution/Sales အချိုး'], ['Break-even', 'အရင်းကြေမှတ်'], ['Margin of safety', 'ဘေးကင်းအကွာ'], ['Fixed cost', 'ပုံသေ ကုန်ကျ']],
    quiz: [
      ['Fixed 900,000 · CPU 300 — BE?', ['3,000', '300', '9,000'], 0, '900,000 ÷ 300။', 'Fixed ÷ CPU။'],
      ['Price 500 · Variable 350 — C/S?', ['30%', '70%', '150'], 0, '150 ÷ 500။', 'Contribution ÷ Price။'],
      ['Budget 8,000 · BE 6,000 — MOS?', ['25%', '33%', '75%'], 0, '2,000 ÷ 8,000။', 'Budget နဲ့ စား။']
    ],
    take: ['CPU = Price − Variable', 'BE = Fixed ÷ CPU', 'Target = (Fixed + Profit) ÷ CPU']
  }),

  'a3-09': L({
    wh: 'ဘတ်ဂျက်နဲ့ Cash budget',
    w: '<b>Cash budget</b> က လအလိုက် ငွေ ဝင်/ထွက် ခန့်မှန်းပြီး ငွေပြတ်မယ့်လ (Overdraft) ကို ကြိုသိစေတယ်။ <b>ငွေ</b>ပဲ — Depreciation, Irrecoverable debts, Accruals မပါ။ အကြွေးရောင်းရင် ငွေ <b>ရတဲ့လ</b>မှာ ထည့် (ရောင်းတဲ့လ မဟုတ်)။',
    wx: 'ဒီဇင်ဘာ အရောင်းကောင်း — ဒါပေမဲ့ အကြွေး 60% ကို ဇန်နဝါရီမှ ရ — ဇန်နဝါရီ လစာ ပေးဖို့ ငွေ လုံလောက်လား ကြိုတွက်။',
    yh: 'အမြတ်ရပေမဲ့ ငွေပြတ်တာ ကာကွယ်',
    y: 'ဘဏ်ကို Overdraft ကြိုတောင်း၊ ပစ္စည်းကြီး ဝယ်ချိန် ရွှေ့၊ ကြွေးတောင်း မြန်အောင် — ဆုံးဖြတ်ချက် ကြိုချနိုင်။',
    hh: 'Cash budget ပုံစံ',
    rules: [
      ['ဝင်ငွေ', ['ငွေသားရောင်း (ဒီလ)', 'အကြွေးရောင်း ရငွေ (ရက်အလိုက် ရွှေ့)', 'ချေးငွေ၊ Asset ရောင်းရငွေ']],
      ['ထွက်ငွေ · ပိတ်', ['ပေးသွင်းသူ (ရက်အလိုက်)၊ လစာ၊ ငှားခ၊ Asset ဝယ်', 'Net = ဝင် − ထွက်', 'Closing = Opening + Net → နောက်လ Opening']]
    ],
    et: 'ဥပမာ — Jan–Mar (฿ ထောင်)',
    steps: ['Sales — Nov 400 · Dec 500 · Jan 600 · Feb 700 · Mar 800 · 40% ငွေသား · 60% နောက်လ', 'Purchases = Sales × 60% · နောက်လ ပေး', 'Wages 120/လ · Rent 90 (Jan) · Equipment 250 (Feb) · Opening cash 50'],
    table: [['', 'Jan', 'Feb', 'Mar'], ['Receipts', '540', '640', '740'], ['Suppliers', '(300)', '(360)', '(420)'], ['Wages', '(120)', '(120)', '(120)'], ['Rent / Equipment', '(90)', '(250)', '—'], ['Net', '30', '(90)', '200'], ['Opening', '50', '80', '(10)'], ['Closing', '80', '(10)', '190']],
    check: 'Feb overdraft (10) — ဘဏ်နဲ့ ကြိုညှိ (သို့) Equipment ကို Mar ရွှေ့',
    gl: [['Budget', 'ဘတ်ဂျက်'], ['Cash budget', 'ငွေသား ဘတ်ဂျက်'], ['Receipts', 'ဝင်ငွေ'], ['Payments', 'ထွက်ငွေ'], ['Overdraft', 'ဘဏ် ကြိုထုတ်']],
    quiz: [
      ['Cash budget မှာ မပါတာ?', ['Depreciation', 'လစာ', 'Asset ဝယ်ငွေ'], 0, 'ငွေ မထွက်။', 'ငွေ မဟုတ်။'],
      ['Feb အကြွေးရောင်း 60% (နောက်လ ရ) — ဘယ်လ ဝင်?', ['Mar', 'Feb', 'Jan'], 0, 'ရတဲ့လ။', 'နောက်လ။'],
      ['Opening 80 · Net (90) — Closing?', ['(10)', '170', '10'], 0, '80 − 90 = −10။', 'အနုတ် = Overdraft။']
    ],
    take: ['ငွေ ဝင်/ထွက် အချိန်အတိုင်း', 'Non-cash မပါ', 'Overdraft ကြိုသိ → ကြိုဆုံးဖြတ်']
  }),

  'a3-10': L({
    wh: 'စာမေးပွဲ Case — ကုမ္ပဏီ ရှင်းတမ်း ချိန်ညှိချက်များနဲ့',
    w: 'Level 3 ရဲ့ အမှတ်အများဆုံး မေးခွန်း — Trial balance + ချိန်ညှိ ၆–၈ ချက် → <b>Statement of profit or loss</b> (IAS 1) နဲ့ <b>Statement of financial position</b>။ Working (W1, W2…) ကို သေချာပြ၊ ကုန်ကျစရိတ်ကို Distribution/Admin ခွဲ၊ Finance cost accrual နဲ့ Tax မမေ့။',
    wx: 'ဆိုင်ခွဲ ၃ ခုရှိ ကုမ္ပဏီ — စက် Depreciation ကို ပို့ဆောင်ရေး 40% · ရုံး 60% ခွဲ။',
    yh: 'အစကနေ အဆုံးထိ ပေါင်းစပ်',
    y: 'သင်ခန်းစာ အားလုံး (Accruals, Depreciation, Loan interest, Tax, IAS 1) ကို မေးခွန်းတစ်ခုထဲမှာ စစ်တယ်။ Working ကောင်းရင် ဂဏန်းမှားလည်း Method mark ရ။',
    hh: 'အဖြေ ရေးနည်း',
    rules: [
      ['Working', ['W1 Cost of sales', 'W2 Depreciation (ခွဲဝေ)', 'W3 Distribution · W4 Admin', 'W5 Finance cost (Accrual)']],
      ['စစ်ဆေး', ['ချိန်ညှိ တစ်ခုစီ နေရာ ၂ ခု ✓✓', 'Loan interest = Loan × % × ၁၂/၁၂', 'Tax → P/L + Current liability']]
    ],
    et: 'ဥပမာ — PM Holdings Ltd',
    steps: ['Revenue 30,000,000 · Purchases 17,000,000 · Inventory 1 Jan 2,500,000 · 31 Dec 3,000,000', 'Equipment 8,000,000 · Acc dep 2,000,000 · 25% reducing → 1,500,000 (Dist 40% · Admin 60%)', 'Distribution 2,400,000 (Prepaid 100,000) · Admin 3,100,000 (Accrued 200,000)', '10% Loan 5,000,000 · အတိုး ပေးပြီး 250,000 · Tax 1,000,000'],
    table: [['', '฿'], ['Revenue', '30,000,000'], ['Cost of sales (W1)', '(16,500,000)'], ['Gross profit', '13,500,000'], ['Distribution costs (W3)', '(2,900,000)'], ['Administrative expenses (W4)', '(4,200,000)'], ['Profit from operations', '6,400,000'], ['Finance costs (W5)', '(500,000)'], ['Profit before tax', '5,900,000'], ['Tax', '(1,000,000)'], ['Profit for the year', '4,900,000']],
    check: 'W3 = 2,400 + 600 − 100 = 2,900 · W4 = 3,100 + 900 + 200 = 4,200 (ထောင်)',
    gl: [['Working (W)', 'တွက်ချက်မှု အသေးစိတ်'], ['Method mark', 'နည်းလမ်းမှန် အမှတ်'], ['Accrued interest', 'ပေးရန်ကျန် အတိုး'], ['Carrying amount', 'စာအုပ်တန်ဖိုး']],
    quiz: [
      ['10% Loan 5,000,000 · ၆ လစာ ပေးပြီး — Finance cost?', ['500,000', '250,000', '750,000'], 0, 'တစ်နှစ်လုံး 500,000။', 'ပေးတာ မဟုတ် — ကာလ။'],
      ['Reducing 25% · Cost 8M · Acc dep 2M — Dep?', ['1,500,000', '2,000,000', '500,000'], 0, '(8 − 2) × 25%။', 'NBV × %။'],
      ['Admin 3,100,000 + Dep 900,000 + Accrued 200,000?', ['4,200,000', '3,800,000', '4,000,000'], 0, 'ပေါင်း။', 'Accrual က Expense တိုး။']
    ],
    take: ['Working W1–W5', 'Dep ကို Dist/Admin ခွဲ', 'Interest accrual + Tax မမေ့']
  })
};
