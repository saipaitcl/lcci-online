// 02 LCCI — Level 1–3 (l1-01 နဲ့ l1-04 ကတော့ content/lessons.js ထဲမှာ)
const L = require('./_L');

module.exports = {
  // ================= LEVEL 1 =================
  'l1-02': L({
    wh: 'ရောင်းဝယ်မှုတိုင်းမှာ «သက်သေ စာရွက်» ရှိရမယ်',
    w: 'ငွေလွှဲမှုတိုင်းကို စာအုပ်ထဲ မမှတ်ခင် <b>Source document</b> (မူရင်း စာရွက်စာတမ်း) ရှိရမယ်။ <b>Invoice</b> — အကြွေးရောင်းတဲ့အခါ ငွေတောင်းခံလွှာ၊ <b>Credit note</b> — ပစ္စည်းပြန်ပို့ရင် တန်ဖိုးလျှော့ပေးလွှာ၊ <b>Receipt</b> — ငွေလက်ခံဖြတ်ပိုင်း၊ <b>Statement of account</b> — လကုန် ကြွေးကျန် ရှင်းတမ်း။',
    wx: 'ဆိုင်က ကျောင်းကို Laptop ၅ လုံး အကြွေးနဲ့ ရောင်းရင် Invoice ပေးတယ်၊ တစ်လုံး ချို့ယွင်းလို့ ပြန်ပို့ရင် Credit note ပေးတယ်၊ ငွေချေတဲ့နေ့ Receipt ပေးတယ်။',
    yh: 'စာရွက်မရှိရင် စာရင်း မမှန်ကြောင်း သက်သေ မပြနိုင်',
    y: 'စာရင်းစစ် (Audit)၊ အခွန်ရုံး၊ ဝယ်သူနဲ့ အငြင်းပွားရင် — Source document က သက်သေပါ။ စာအုပ်ထဲက ဂဏန်းတိုင်းကို စာရွက်တစ်ခုခုနဲ့ ချိတ်လို့ ရရမယ်။',
    hh: 'စာရွက်တစ်ခုစီ ဘယ်အချိန် သုံးလဲ',
    rules: [
      ['ရောင်းသူက ထုတ်', ['<b>Invoice</b> — အကြွေးရောင်း', '<b>Credit note</b> — ပြန်ပို့ / ဈေးလျှော့', '<b>Statement</b> — လကုန် ကြွေးကျန်']],
      ['အခြား', ['<b>Receipt</b> — ငွေလက်ခံ', '<b>Debit note</b> — ဝယ်သူက ပြန်ပို့ကြောင်း အကြောင်းကြား', '<b>Cheque counterfoil / Paying-in slip</b> — ဘဏ်']]
    ],
    et: 'ဥပမာ — Invoice ပေါ်က Trade discount',
    steps: ['Laptop 5 လုံး × 600,000 = 3,000,000', '<b>Trade discount</b> 10% (လက်ကား ဝယ်သူမို့) = 300,000', 'Invoice ပေါ် ငွေ = 2,700,000 — စာအုပ်ထဲမှာ ဒီ ဂဏန်းကိုပဲ မှတ်', '<b>Cash discount</b> (ငွေ မြန်မြန်ချေရင် လျှော့) ကတော့ ငွေချေတဲ့ အချိန်မှပဲ မှတ်'],
    table: [['', 'ငွေ'], ['စာရင်းဈေး', '3,000,000'], ['Trade discount 10%', '(300,000)'], ['Invoice စုစုပေါင်း', '2,700,000']],
    check: 'Trade discount ကို စာအုပ်ထဲ သီးသန့် မမှတ်ပါ — Invoice ပေါ်မှာ နုတ်ပြီးသား',
    gl: [['Source document', 'မူရင်းစာရွက်'], ['Invoice', 'ငွေတောင်းခံလွှာ'], ['Credit note', 'တန်ဖိုးလျှော့လွှာ'], ['Receipt', 'ငွေလက်ခံဖြတ်ပိုင်း'], ['Trade discount', 'လက်ကားလျှော့ဈေး'], ['Cash discount', 'ငွေမြန်ချေ လျှော့ဈေး']],
    quiz: [
      ['ဝယ်သူက ချို့ယွင်းပစ္စည်း ပြန်ပို့ရင် ရောင်းသူက ဘာထုတ်ပေးလဲ?', ['Invoice', 'Credit note', 'Receipt'], 1, 'Credit note က ဝယ်သူရဲ့ ကြွေးကို လျှော့ပေးတယ်။', 'ကြွေးကို လျှော့ (Credit) ပေးတဲ့ စာရွက်ပါ။'],
      ['စာရင်းဈေး 800,000၊ Trade discount 5% — Invoice ပေါ် ငွေ?', ['760,000', '800,000', '840,000'], 0, '800,000 − 40,000 = 760,000။', '5% = 40,000 ကို နုတ်ပါ။'],
      ['Trade discount ကို စာအုပ်ထဲ သီးသန့် မှတ်လား?', ['မှတ်တယ်', 'မမှတ်ဘူး', 'လကုန်မှ မှတ်'], 1, 'Invoice ပေါ်မှာ နုတ်ပြီးသား ပမာဏကိုပဲ မှတ်တယ်။', 'Cash discount နဲ့ မရောပါနဲ့ — Trade discount က Invoice မှာ ပြီးသွားပြီ။']
    ],
    take: ['စာအုပ်ထဲ မမှတ်ခင် Source document', 'Invoice အကြွေးရောင်း၊ Credit note ပြန်ပို့၊ Receipt ငွေလက်ခံ', 'Trade discount မမှတ်၊ Cash discount မှတ်']
  }),

  'l1-03': L({
    wh: 'Books of prime entry — ငွေလွှဲမှုကို ပထမဆုံး အမျိုးအစားလိုက် စုမှတ်',
    w: 'Ledger ထဲ တန်းမမှတ်ခင် ငွေလွှဲမှုတွေကို အမျိုးအစားလိုက် <b>Day book</b> တွေထဲ အရင်စုမှတ်တယ်။ <b>Sales day book</b> (အကြွေးရောင်း Invoice)၊ <b>Purchases day book</b> (အကြွေးဝယ်)၊ <b>Sales / Purchases returns day book</b> (ပြန်ပို့)၊ <b>Cash book</b> (ငွေ)၊ <b>General journal</b> (ကျန်တာအားလုံး)။',
    wx: 'ဆိုင်က တစ်လမှာ အကြွေးရောင်း Invoice ၂၀၀ ထုတ်တယ်ဆိုရင် Sales account ထဲ ၂၀၀ ကြိမ် မရေးဘဲ Sales day book ထဲ စုရေး၊ လကုန်မှ စုစုပေါင်း တစ်ကြိမ်ပဲ Sales account ထဲ ပို့။',
    yh: 'Ledger သပ်ရပ်၊ အလုပ်ခွဲဝေလို့ရ',
    y: 'Day book တစ်ခုစီကို ဝန်ထမ်းတစ်ယောက်စီ တာဝန်ပေးလို့ရတယ်။ Ledger ထဲ စုစုပေါင်းကိုပဲ ပို့ရလို့ အမှားနည်းတယ်။',
    hh: 'Sales day book ကနေ Ledger ကို ပို့ပုံ',
    rules: [
      ['Day book', ['<b>Sales DB</b> ← Sales invoice', '<b>Purchases DB</b> ← Purchase invoice', '<b>Returns DB</b> ← Credit note', '<b>Journal</b> ← ပစ္စည်းကြီး အကြွေးဝယ်၊ အမှားပြင်']],
      ['ပို့ပုံ (Posting)', ['ဝယ်သူ တစ်ယောက်ချင်း → သူ့ Account <b>Debit</b>', 'လကုန် စုစုပေါင်း → <b>Sales Credit</b>', 'Purchases DB က ပြောင်းပြန်']]
    ],
    et: 'ဥပမာ — Sales day book (ဒီဇင်ဘာ)',
    steps: ['2 Dec — Ko Aung ကို 400,000 အကြွေးရောင်း', '9 Dec — Ma Su ကို 250,000 အကြွေးရောင်း', 'Ko Aung A/c Dr 400,000 · Ma Su A/c Dr 250,000', 'လကုန် — Sales A/c Cr 650,000 (တစ်ကြိမ်တည်း)'],
    tAccounts: [
      { name: 'Ko Aung', dr: ['Sales 400,000'], cr: [] },
      { name: 'Ma Su', dr: ['Sales 250,000'], cr: [] },
      { name: 'Sales', dr: [], cr: ['Debtors 650,000'] }
    ],
    check: 'Debit 400,000 + 250,000 = Credit 650,000',
    gl: [['Book of prime entry', 'မူလစာရင်းစာအုပ်'], ['Day book', 'နေ့စဉ်စာအုပ်'], ['Posting', 'Ledger သို့ပို့'], ['General journal', 'အထွေထွေ ဂျာနယ်'], ['Debtor', 'ကြွေးရှင် ဝယ်သူ (ငါ့ကို ပေးရမယ့်သူ)'], ['Creditor', 'ကြွေးပေးရမယ့် ရောင်းသူ']],
    quiz: [
      ['အကြွေးဝယ် Invoice ကို ဘယ်စာအုပ်မှာ ပထမဆုံး မှတ်မလဲ?', ['Sales DB', 'Purchases DB', 'Cash book'], 1, 'အကြွေးဝယ်တာက Purchases day book။', 'ငွေသား မဟုတ်၊ အကြွေးဝယ်တာပါ။'],
      ['Sales DB စုစုပေါင်းကို Sales account ရဲ့ ဘယ်ဘက်မှာ ပို့လဲ?', ['Debit', 'Credit', 'နှစ်ဘက်လုံး'], 1, 'Sales (Income) တိုးလို့ Credit — CLIC။', 'DEAD CLIC ကို သတိရပါ — Income က ဘယ်ဘက်လဲ။'],
      ['Shop fittings ကို အကြွေးဝယ်ရင် ဘယ်မှာ မှတ်လဲ?', ['Purchases DB', 'General journal', 'Sales DB'], 1, 'ပြန်ရောင်းဖို့ မဟုတ်တဲ့ ပစ္စည်းကြီး (Non-current asset) က Journal။', 'Purchases DB က ပြန်ရောင်းမယ့် ကုန်ပစ္စည်းအတွက်ပဲ။']
    ],
    take: ['Source doc → Day book → Ledger', 'ဝယ်သူ တစ်ယောက်ချင်း Dr၊ Sales စုစုပေါင်း Cr', 'ကုန်ပစ္စည်း မဟုတ်တဲ့ အကြွေးဝယ် = Journal']
  }),

  'l1-05': L({
    wh: 'Cash book — ငွေသားနဲ့ ဘဏ်ငွေကို စာအုပ်တစ်အုပ်တည်းမှာ',
    w: '<b>Two-column cash book</b> မှာ Cash ကော်လံနဲ့ Bank ကော်လံ ရှိတယ်။ ဘယ်ဘက် (Dr) = ငွေဝင်၊ ညာဘက် (Cr) = ငွေထွက်။ ငွေသားကို ဘဏ်သွင်းရင် ကော်လံ ၂ ခုကြား ရွှေ့တာမို့ <b>Contra entry (C)</b> လို့ ခေါ်တယ်။ ငွေအသေးအဖွဲ ကုန်ကျမှုတွေအတွက် <b>Petty cash book</b> သီးသန့်ထားတယ်။',
    wx: 'ဆိုင်မှာ ရေသန့်၊ စာရေးကိရိယာ ဝယ်ဖို့ ငွေ 100,000 ကို ဝန်ထမ်းတစ်ယောက် လက်ထဲ ထားပေးတယ် — ကုန်သလောက် လကုန်မှာ ပြန်ဖြည့်ပေး (Imprest system)။',
    yh: 'လက်ထဲငွေ၊ ဘဏ်ငွေ — ဘယ်အချိန်မဆို သိ',
    y: 'Cash book က Book of prime entry ရော Ledger account ရော ဖြစ်တယ်။ Balance ကို နေ့တိုင်း ရေရွက်ထားတဲ့ ငွေနဲ့ တိုက်စစ်လို့ရတယ်။',
    hh: 'Cash book ရေးနည်းနဲ့ Imprest',
    rules: [
      ['Cash book', ['Dr — ငွေဝင် (Sales, Capital, Debtor ပေးငွေ)', 'Cr — ငွေထွက် (Purchases, Expenses)', 'Contra (C) — Cash ⇄ Bank']],
      ['Imprest petty cash', ['လဆန်း Float — 100,000', 'Voucher နဲ့ သုံး', 'လကုန် သုံးသလောက် ပြန်ဖြည့် → Float ပြန်ပြည့်']]
    ],
    et: 'ဥပမာ — Petty cash (Float 100,000)',
    steps: ['ရေသန့် 18,000 · စာရေးကိရိယာ 25,000 · တက္ကစီ 12,000 သုံး', 'စုစုပေါင်း သုံးငွေ = 55,000', 'လက်ကျန် = 100,000 − 55,000 = 45,000', 'လကုန် 55,000 ပြန်ဖြည့် → 100,000 ပြန်ပြည့်'],
    table: [['', 'Cash', 'Bank'], ['Balance b/d', '200,000', '1,500,000'], ['+ Sales', '350,000', ''], ['− Cash ဘဏ်သွင်း (C)', '(300,000)', '300,000'], ['− Rent', '', '(500,000)'], ['Balance c/d', '250,000', '1,300,000']],
    check: 'Cash 200 + 350 − 300 = 250 (ထောင်) · Bank 1,500 + 300 − 500 = 1,300 (ထောင်)',
    gl: [['Cash book', 'ငွေစာအုပ်'], ['Contra entry', 'Cash⇄Bank ရွှေ့'], ['Petty cash', 'အသုံးစရိတ်ငွေ အသေး'], ['Imprest', 'ပုံသေပမာဏ ပြန်ဖြည့်စနစ်'], ['Float', 'အစငွေ'], ['Voucher', 'ငွေထုတ်လွှာ']],
    quiz: [
      ['ငွေသား 300,000 ကို ဘဏ်ထဲ သွင်းတာ ဘာ Entry လဲ?', ['Contra', 'Sales', 'Expense'], 0, 'ကော်လံ ၂ ခုကြား ရွှေ့တာမို့ Contra (C)။', 'ငွေက လုပ်ငန်းထဲမှာပဲ ရှိနေတယ် — နေရာပဲ ပြောင်းတယ်။'],
      ['Float 80,000၊ သုံးငွေ 62,000 — ပြန်ဖြည့်ငွေ?', ['18,000', '62,000', '80,000'], 1, 'Imprest မှာ သုံးသလောက် ပြန်ဖြည့် = 62,000။', 'သုံးသွားတဲ့ ပမာဏကို ပြန်ဖြည့်ရမယ်။'],
      ['Cash book ရဲ့ Debit ဘက်က ဘာလဲ?', ['ငွေထွက်', 'ငွေဝင်', 'ကြွေး'], 1, 'Cash (Asset) တိုးတာ Debit — ငွေဝင်။', 'DEAD — Asset တိုးရင် ဘယ်ဘက်လဲ။']
    ],
    take: ['Dr ငွေဝင်၊ Cr ငွေထွက်', 'Cash ⇄ Bank = Contra', 'Imprest — သုံးသလောက် ပြန်ဖြည့်']
  }),

  'l1-06': L({
    wh: 'Bank reconciliation — ကိုယ့် Cash book နဲ့ Bank statement ကို ညှိ',
    w: 'လကုန်မှာ Cash book ရဲ့ Bank balance နဲ့ ဘဏ်ပို့တဲ့ <b>Bank statement</b> balance က မကြာခဏ မတူဘူး။ အကြောင်း ၂ မျိုး — <b>(က) ဘဏ်က သိပြီး ကိုယ်မသိသေးတာ</b> (ဘဏ်ကြေး၊ Direct debit၊ Credit transfer) → Cash book ကို ပြင်၊ <b>(ခ) ကိုယ်သိပြီး ဘဏ်မရောက်သေးတာ</b> (Unpresented cheque၊ Lodgement မရောက်သေး) → Reconciliation statement မှာ ညှိ။',
    wx: 'ဖုန်းထဲက ကိုယ်မှတ်ထားတဲ့ ငွေကျန်နဲ့ KBZPay App ထဲက ငွေကျန် မတူရင် ဘဏ်က ဖြတ်ထားတဲ့ ကြေးရှိမလား၊ ကိုယ်ပို့ထားပြီး မဝင်သေးတာ ရှိမလား စစ်သလိုပါပဲ။',
    yh: 'အမှား၊ လိမ်လည်မှုကို စောစော ရှာတွေ့',
    y: 'လစဉ် ညှိရင် ဘဏ်ဘက်က အမှား၊ ကိုယ့်ဘက်က မမှတ်မိတာ၊ ငွေခိုးယူမှု တွေကို စောစော သိနိုင်တယ်။',
    hh: 'အဆင့် ၂ ဆင့်',
    rules: [
      ['၁။ Cash book ပြင်', ['− Bank charges', '− Direct debit / Standing order', '+ Credit transfer (ဝယ်သူ တိုက်ရိုက်လွှဲ)', '+/− ကိုယ့်အမှား']],
      ['၂။ Reconciliation statement', ['Cash book (ပြင်ပြီး) balance မှ စ', '+ Unpresented cheques', '− Uncredited lodgements', '= Bank statement balance']]
    ],
    et: 'ဥပမာ — 31 Dec',
    steps: ['Cash book balance 820,000 · Bank statement 905,000', 'Bank charges 15,000 ကို Cash book မှာ မမှတ်ရသေး → 820,000 − 15,000 = 805,000', 'ပေးထားတဲ့ Cheque 250,000 ဘဏ်မရောက်သေး (Unpresented) → +250,000', 'သွင်းထားတဲ့ငွေ 150,000 ဘဏ်မဝင်သေး → −150,000'],
    table: [['Bank reconciliation statement', 'ငွေ'], ['Cash book balance (ပြင်ပြီး)', '805,000'], ['Add: Unpresented cheque', '250,000'], ['Less: Uncredited lodgement', '(150,000)'], ['Bank statement balance', '905,000']],
    check: '805,000 + 250,000 − 150,000 = 905,000 — ညီပါတယ်',
    gl: [['Bank statement', 'ဘဏ်စာရင်းရှင်းတမ်း'], ['Bank charges', 'ဘဏ်ဝန်ဆောင်ခ'], ['Direct debit', 'ဘဏ်က အလိုအလျောက် ဖြတ်'], ['Credit transfer', 'တိုက်ရိုက်ငွေဝင်'], ['Unpresented cheque', 'ဘဏ်မရောက်သေး ချက်'], ['Lodgement', 'ဘဏ်သွင်းငွေ']],
    quiz: [
      ['Bank charges ကို ဘယ်မှာ ပြင်ရမလဲ?', ['Cash book', 'Reconciliation statement သာ', 'ဘာမှ မလုပ်'], 0, 'ဘဏ်က သိပြီး ကိုယ်မသိသေးတာမို့ Cash book ကို ပြင်တယ်။', 'ကိုယ့်စာအုပ်မှာ မမှတ်ရသေးတဲ့ ကုန်ကျစရိတ်ပါ။'],
      ['Unpresented cheque ကို Cash book balance မှ စရင် ဘာလုပ်မလဲ?', ['ပေါင်း', 'နုတ်', 'မထည့်'], 0, 'ကိုယ့်စာအုပ်က နုတ်ပြီးသား၊ ဘဏ်က မနုတ်ရသေးလို့ ပြန်ပေါင်းတယ်။', 'ဘဏ် balance က ဘာလို့ ပိုများနေလဲ စဉ်းစားပါ။'],
      ['ပြင်ပြီး Cash book 500,000၊ Unpresented 80,000၊ Uncredited 30,000 — Bank statement?', ['450,000', '550,000', '610,000'], 1, '500 + 80 − 30 = 550 (ထောင်)။', 'Unpresented ပေါင်း၊ Uncredited နုတ်။']
    ],
    take: ['ဘဏ်သိ ကိုယ်မသိ → Cash book ပြင်', 'ကိုယ်သိ ဘဏ်မသိ → Statement မှာ ညှိ', 'Unpresented +၊ Uncredited −']
  }),

  'l1-07': L({
    wh: 'Trial balance — Ledger account အားလုံးရဲ့ Balance စာရင်း',
    w: 'လကုန် (သို့) နှစ်ကုန်မှာ Account တစ်ခုစီရဲ့ Balance ကို Debit ကော်လံ၊ Credit ကော်လံ ခွဲရေးပြီး ပေါင်းတယ်။ <b>Debit စုစုပေါင်း = Credit စုစုပေါင်း</b> ဖြစ်ရမယ်။ Assets၊ Expenses၊ Drawings → Debit · Liabilities၊ Income၊ Capital → Credit။',
    wx: 'အိမ်ရဲ့ လစဉ် ငွေစာရင်းကို ပိတ်တဲ့အခါ ဝင်ငွေ၊ ထွက်ငွေ၊ လက်ကျန် ညီမညီ ပြန်ပေါင်းကြည့်သလိုပါပဲ။',
    yh: 'Double-entry မှန်မမှန် အမြန်စစ်',
    y: 'မညီရင် တစ်နေရာရာမှာ မှားနေပြီ။ ဒါပေမဲ့ ညီတိုင်း မှန်တာ မဟုတ်ဘူး — Account မှားထည့်တာ (Error of commission)၊ လုံးဝ မမှတ်တာ (Error of omission) တွေက Trial balance ကို မထိခိုက်ဘူး။',
    hh: 'ဘယ် Balance ဘယ်ကော်လံ',
    rules: [
      ['Debit (DEAD)', ['Drawings', 'Expenses — Rent, Wages, Purchases', 'Assets — Cash, Bank, Equipment, Debtors, Inventory']],
      ['Credit (CLIC)', ['Liabilities — Creditors, Loan', 'Income — Sales', 'Capital']]
    ],
    et: 'ဥပမာ — PM Shop Trial balance at 31 Dec',
    steps: ['Ledger account တစ်ခုစီ Balance ထုတ်', 'DEAD ကို Debit၊ CLIC ကို Credit ကော်လံ', 'နှစ်ဘက် ပေါင်းပြီး နှိုင်း'],
    table: [['Account', 'Dr', 'Cr'], ['Equipment', '2,000,000', ''], ['Inventory', '800,000', ''], ['Bank', '600,000', ''], ['Purchases', '3,500,000', ''], ['Rent', '600,000', ''], ['Drawings', '300,000', ''], ['Sales', '', '5,200,000'], ['Creditors', '', '600,000'], ['Capital', '', '2,000,000'], ['Total', '7,800,000', '7,800,000']],
    check: 'Dr 7,800,000 = Cr 7,800,000 — ညီပါတယ်',
    gl: [['Trial balance', 'စမ်းသပ်ချိန်ခွင်'], ['Balance b/d', 'ယူဆောင်လာ လက်ကျန်'], ['Error of omission', 'လုံးဝ မမှတ်မိ'], ['Error of commission', 'Account မှားထည့်'], ['Error of principle', 'အမျိုးအစား မှား'], ['Suspense account', 'ယာယီ ညှိ Account']],
    quiz: [
      ['Drawings ကို Trial balance ရဲ့ ဘယ်ကော်လံမှာ ရေးလဲ?', ['Debit', 'Credit', 'မရေး'], 0, 'Drawings = DEAD ထဲက D — Debit။', 'DEAD CLIC ကို သတိရပါ။'],
      ['Invoice တစ်စောင်ကို လုံးဝ မမှတ်မိရင် Trial balance?', ['ညီနေမယ်', 'မညီ', 'Credit ပိုများ'], 0, 'Error of omission — Dr ရော Cr ရော မပါလို့ ညီနေတုန်း။', 'နှစ်ဘက်လုံး မပါရင် ဘာဖြစ်မလဲ။'],
      ['Debtors 400,000 ကို ဘယ်ကော်လံ?', ['Debit', 'Credit', 'နှစ်ခုလုံး'], 0, 'Debtors = ပြန်ရမယ့်ငွေ = Asset — Debit။', 'ဝယ်သူက ငါ့ကို ပေးရမယ့် ငွေ — ပိုင်ဆိုင်မှုလား ကြွေးလား။']
    ],
    take: ['DEAD → Dr၊ CLIC → Cr', 'Dr total = Cr total', 'ညီတိုင်း မှန်တာ မဟုတ် — Omission, Commission']
  }),

  'l1-08': L({
    wh: 'ဘဏ္ဍာရေးရှင်းတမ်း ၂ ခု — အမြတ်ဘယ်လောက် · ငွေကြေးအခြေအနေ ဘယ်လို',
    w: '<b>Income statement</b> (Statement of profit or loss) — တစ်နှစ်အတွင်း ဝင်ငွေ − ကုန်ကျစရိတ် = အမြတ်။ <b>Statement of financial position</b> (Balance sheet) — နှစ်ကုန်ရက်မှာ Assets = Liabilities + Capital။ ပထမဆုံး <b>Cost of sales</b> = Opening inventory + Purchases − Closing inventory ကို တွက်ရမယ်။',
    wx: 'Income statement က တစ်နှစ်လုံး ပြခဲ့တဲ့ ဗီဒီယို၊ Financial position က ၃၁ ဒီဇင်ဘာ နေ့မှာ ရိုက်ထားတဲ့ ဓာတ်ပုံ။',
    yh: 'ပိုင်ရှင်၊ ဘဏ်၊ အခွန်ရုံး — အားလုံး ဒီ ၂ ခုကို ကြည့်',
    y: 'ဘဏ်ချေးငွေ လျှောက်ရင်၊ အစုရှယ်ယာဝင် ခေါ်ရင်၊ အခွန်ဆောင်ရင် ဒီရှင်းတမ်းတွေ လိုတယ်။ LCCI Level 1 စာမေးပွဲမှာ မေးခွန်းကြီး အမြဲပါတယ်။',
    hh: 'ဖွဲ့စည်းပုံ',
    rules: [
      ['Income statement', ['Sales', '− Cost of sales = <b>Gross profit</b>', '− Expenses = <b>Net profit</b>']],
      ['Financial position', ['Non-current assets + Current assets', '− Current liabilities', '= Capital + Net profit − Drawings']]
    ],
    et: 'ဥပမာ — Trial balance (l1-07) ကနေ · Closing inventory 1,000,000',
    steps: ['Cost of sales = 800,000 + 3,500,000 − 1,000,000 = 3,300,000', 'Gross profit = 5,200,000 − 3,300,000 = 1,900,000', 'Net profit = 1,900,000 − Rent 600,000 = 1,300,000', 'Capital ending = 2,000,000 + 1,300,000 − 300,000 = 3,000,000'],
    table: [['Financial position 31 Dec', 'ငွေ'], ['Equipment', '2,000,000'], ['Inventory', '1,000,000'], ['Bank', '600,000'], ['Less Creditors', '(600,000)'], ['Net assets', '3,000,000'], ['Capital 2,000,000 + Profit 1,300,000 − Drawings 300,000', '3,000,000']],
    check: 'Net assets 3,000,000 = Capital 3,000,000 — ညီပါတယ်',
    gl: [['Income statement', 'အရှုံးအမြတ်ရှင်းတမ်း'], ['Financial position', 'ငွေကြေးအခြေအနေရှင်းတမ်း'], ['Cost of sales', 'ရောင်းကုန် ကုန်ကျ'], ['Gross profit', 'အကြမ်းအမြတ်'], ['Current asset', 'လက်ငင်းပိုင်ဆိုင်မှု'], ['Non-current asset', 'ရေရှည်ပိုင်ဆိုင်မှု']],
    quiz: [
      ['Opening inventory 200,000၊ Purchases 900,000၊ Closing 300,000 — Cost of sales?', ['800,000', '1,100,000', '1,400,000'], 0, '200 + 900 − 300 = 800 (ထောင်)။', 'Opening + Purchases − Closing။'],
      ['Drawings ကို ဘယ်ရှင်းတမ်းမှာ ပြလဲ?', ['Income statement — Expense', 'Financial position — Capital ထဲက နုတ်', 'မပြ'], 1, 'Drawings က ကုန်ကျစရိတ် မဟုတ်၊ Capital ကို လျော့စေတယ်။', 'ပိုင်ရှင် ထုတ်ယူတာက လုပ်ငန်း အသုံးစရိတ်လား။'],
      ['Sales 3,000,000၊ Gross profit 900,000၊ Expenses 400,000 — Net profit?', ['500,000', '900,000', '2,600,000'], 0, '900,000 − 400,000 = 500,000။', 'Gross profit ထဲက Expenses ကို နုတ်ပါ။']
    ],
    take: ['Cost of sales = Opening + Purchases − Closing', 'Gross − Expenses = Net profit', 'Net assets = Capital + Profit − Drawings']
  }),

  // ================= LEVEL 2 =================
  'l2-01': L({
    wh: 'Accruals concept — ငွေ ဘယ်တော့ပေးပေး၊ ကုန်ကျစရိတ်ကို «သက်ဆိုင်တဲ့နှစ်» မှာ မှတ်',
    w: '<b>Accrual</b> (ပေးရန်ကျန်) — ဒီနှစ် သုံးပြီး ငွေ မပေးရသေးတာ → Expense <b>ပေါင်း</b>၊ Current liability။ <b>Prepayment</b> (ကြိုပေး) — နောက်နှစ်အတွက် ကြိုပေးထားတာ → Expense <b>နုတ်</b>၊ Current asset။ ဝင်ငွေမှာလည်း အတူတူ (Accrued income / Income in advance)။',
    wx: 'ဒီဇင်ဘာ လျှပ်စစ်မီးဖိုးက ဇန်နဝါရီမှ ဘေလ်ရောက်တယ် — ဒါပေမဲ့ ဒီဇင်ဘာမှာ သုံးခဲ့တာမို့ ဒီနှစ် စရိတ်ထဲ ထည့်ရမယ်။',
    yh: 'အမြတ် အမှန်ကို ပြ',
    y: 'ငွေပေးတဲ့ အချိန်နဲ့ပဲ မှတ်ရင် တစ်နှစ်မှာ ဆိုင်ခ ၁၄ လစာ၊ နောက်နှစ် ၁၀ လစာ ဖြစ်နေပြီး အမြတ် မမှန်တော့ဘူး။',
    hh: 'ချိန်ညှိ စည်းမျဉ်း',
    rules: [
      ['Expense', ['Accrued → <b>+</b> Expense · Current liability', 'Prepaid → <b>−</b> Expense · Current asset', 'Charge = ပေးငွေ + Accrued − Prepaid']],
      ['Income', ['Accrued income → + Income · Current asset', 'Income in advance → − Income · Current liability', 'ဥပမာ — အခန်းငှားခ ကြိုရ']]
    ],
    et: 'ဥပမာ — ဆိုင်ခန်းငှားခ (နှစ်ကုန် 31 Dec)',
    steps: ['တစ်လ 500,000 = တစ်နှစ် ရှိသင့် 6,000,000', 'နှစ်အတွင်း ပေးခဲ့ငွေ 6,500,000 (ဇန်နဝါရီ ၂၀၂၇ လစာ ပါသွား)', 'Prepaid = 500,000 → Income statement မှာ Rent = 6,000,000', 'Financial position — Current asset: Prepayment 500,000'],
    table: [['Rent account', 'ငွေ'], ['ပေးခဲ့ငွေ (Bank)', '6,500,000'], ['Less: Prepaid c/d', '(500,000)'], ['Income statement သို့', '6,000,000']],
    check: '12 လ × 500,000 = 6,000,000 — သက်ဆိုင်တဲ့ နှစ်အတွက်ပဲ',
    gl: [['Accrual', 'ပေးရန်ကျန်'], ['Prepayment', 'ကြိုပေး'], ['Accrued income', 'ရရန်ကျန်ဝင်ငွေ'], ['Income in advance', 'ကြိုရဝင်ငွေ'], ['Matching concept', 'ကိုက်ညီမှုမူ'], ['Current liability', 'လက်ငင်းကြွေး']],
    quiz: [
      ['လျှပ်စစ်ဖိုး ပေးငွေ 900,000၊ ဒီဇင်ဘာ ပေးရန်ကျန် 80,000 — Income statement charge?', ['820,000', '900,000', '980,000'], 2, '900 + 80 = 980 (ထောင်)။', 'Accrual က Expense ကို ပေါင်းတယ်။'],
      ['Prepayment ကို Financial position မှာ ဘာအဖြစ် ပြလဲ?', ['Current asset', 'Current liability', 'Capital'], 0, 'ကြိုပေးထားလို့ နောက်နှစ် ဝန်ဆောင်မှု ရမယ် — Asset။', 'ပိုက်ဆံ ကြိုပေးထားတော့ တစ်ခုခု ရဖို့ ရှိတယ်။'],
      ['Accrued expense က Financial position မှာ?', ['Current asset', 'Current liability', 'Non-current asset'], 1, 'ပေးရန်ကျန်မို့ Liability။', 'ငွေ ပေးဖို့ ကျန်နေတယ်။']
    ],
    take: ['Accrued +, Prepaid −', 'Accrued = Liability၊ Prepaid = Asset', 'Matching — သက်ဆိုင်ရာ နှစ်မှာ မှတ်']
  }),

  'l2-02': L({
    wh: 'Depreciation — ရေရှည်ပစ္စည်းရဲ့ တန်ဖိုးကို သုံးမယ့်နှစ်တွေထဲ ခွဲဝေ',
    w: 'ကွန်ပျူတာ၊ ကား၊ ပရိဘောဂ (<b>Non-current assets</b>) တွေက နှစ်စဉ် ဟောင်းလာတယ်။ ဝယ်ဈေးကို တစ်နှစ်တည်း Expense မလုပ်ဘဲ နှစ်တွေအလိုက် ခွဲတယ်။ <b>Straight-line</b> = (Cost − Residual value) ÷ Useful life · <b>Reducing balance</b> = Net book value × %။',
    wx: 'Laptop 1,200,000 ကို ၃ နှစ် သုံးမယ်၊ ပြီးရင် 300,000 နဲ့ ပြန်ရောင်းမယ် — တစ်နှစ်ကို (1,200,000 − 300,000) ÷ 3 = 300,000 တန်ဖိုးကျ။',
    yh: 'ပစ္စည်း အသုံးဝင်တဲ့ နှစ်တိုင်း ကုန်ကျစရိတ် တန်းတူ ခံ',
    y: 'Matching concept အရ ပစ္စည်းက ဝင်ငွေ ရှာပေးတဲ့ နှစ်တိုင်းမှာ သူ့ကုန်ကျစရိတ် ပါရမယ်။ Financial position မှာလည်း ပစ္စည်းရဲ့ တန်ဖိုး လက်ရှိ ပိုမှန်တယ်။',
    hh: 'နည်းလမ်း ၂ မျိုး နဲ့ Entry',
    rules: [
      ['Straight-line', ['နှစ်တိုင်း ပမာဏ တူ', '(Cost − Residual) ÷ နှစ်', 'အဆောက်အဦ၊ ပရိဘောဂ']],
      ['Reducing balance', ['NBV × % — နှစ်စဉ် လျော့', 'ပထမနှစ်တွေ ပိုများ', 'ကား၊ ကွန်ပျူတာ']]
    ],
    et: 'ဥပမာ — ကား 10,000,000 · Reducing balance 20%',
    steps: ['နှစ် ၁ — 10,000,000 × 20% = 2,000,000 → NBV 8,000,000', 'နှစ် ၂ — 8,000,000 × 20% = 1,600,000 → NBV 6,400,000', 'နှစ် ၃ — 6,400,000 × 20% = 1,280,000 → NBV 5,120,000', 'Entry — Dr Depreciation expense / Cr Accumulated depreciation'],
    table: [['နှစ်', 'Depreciation', 'Accumulated', 'NBV'], ['1', '2,000,000', '2,000,000', '8,000,000'], ['2', '1,600,000', '3,600,000', '6,400,000'], ['3', '1,280,000', '4,880,000', '5,120,000']],
    check: 'Cost 10,000,000 − Accumulated 4,880,000 = NBV 5,120,000',
    gl: [['Depreciation', 'တန်ဖိုးလျော့'], ['Non-current asset', 'ရေရှည်ပိုင်ဆိုင်မှု'], ['Residual value', 'နောက်ဆုံး ကျန်တန်ဖိုး'], ['Useful life', 'အသုံးပြုသက်တမ်း'], ['Net book value (NBV)', 'စာအုပ်တန်ဖိုး'], ['Accumulated depreciation', 'စုစုပေါင်း တန်ဖိုးလျော့']],
    quiz: [
      ['Cost 2,000,000၊ Residual 200,000၊ ၄ နှစ် Straight-line — တစ်နှစ်?', ['450,000', '500,000', '550,000'], 0, '(2,000,000 − 200,000) ÷ 4 = 450,000။', 'Residual ကို အရင် နုတ်ပါ။'],
      ['Cost 5,000,000၊ Reducing 10% — နှစ် ၂ Depreciation?', ['500,000', '450,000', '400,000'], 1, 'နှစ် ၁ NBV 4,500,000 × 10% = 450,000။', 'နှစ် ၂ မှာ Cost မဟုတ်၊ NBV ကို % နဲ့ မြှောက်ပါ။'],
      ['Depreciation entry မှာ Credit ဘက်?', ['Depreciation expense', 'Accumulated depreciation', 'Bank'], 1, 'Dr Expense / Cr Accumulated depreciation။', 'ငွေ ထွက်သွားတာ မဟုတ်လို့ Bank မပါ။']
    ],
    take: ['Straight-line — (Cost − Residual) ÷ နှစ်', 'Reducing — NBV × %', 'Dr Dep. expense / Cr Acc. depreciation']
  }),

  'l2-03': L({
    wh: 'ဝယ်သူ မပေးနိုင်တော့တဲ့ ကြွေး — ဖျက်ပြီး ကုန်ကျစရိတ်အဖြစ် မှတ်',
    w: '<b>Irrecoverable debt</b> (Bad debt) — ဝယ်သူ ဒေဝါလီ ခံ၊ ပျောက်သွားလို့ လုံးဝ မရတော့တဲ့ ကြွေး → Debtor ကို ဖျက်ပြီး Expense။ <b>Allowance for irrecoverable debts</b> — ဘယ်သူ မပေးမလဲ မသိသေးပေမဲ့ Debtors ရဲ့ % တစ်ခု မရနိုင်လို့ ကြိုခန့်မှန်းထား (Prudence)။',
    wx: 'Ko Min က 300,000 အကြွေးဝယ်ပြီး ဆိုင်ပိတ်ပြီး ပြောင်းသွားတယ် — ဒီငွေ မရတော့ဘူး ဆိုတာ လက်ခံပြီး စာရင်းထဲက ဖျက်ရမယ်။',
    yh: 'မရမယ့်ငွေကို Asset အဖြစ် မပြ',
    y: 'Debtors ကို အပြည့် ပြထားရင် လုပ်ငန်းကို ချမ်းသာသလို ထင်ရတယ်။ Prudence concept အရ ဖြစ်နိုင်တဲ့ ဆုံးရှုံးမှုကို ကြိုမှတ်ရမယ်။',
    hh: 'Entry များ',
    rules: [
      ['Irrecoverable (ဖျက်)', ['Dr Irrecoverable debts (Expense)', 'Cr Debtor (Trade receivables)', 'နောက်မှ ပြန်ရရင် → Recovered']],
      ['Allowance (ကြိုခန့်မှန်း)', ['Allowance <b>တိုး</b> → Dr Expense / Cr Allowance', 'Allowance <b>လျော့</b> → Dr Allowance / Cr Income statement', 'Financial position — Debtors − Allowance']]
    ],
    et: 'ဥပမာ — Debtors 4,300,000 · Ko Min 300,000 ဖျက် · Allowance 5% · Allowance အဟောင်း 150,000',
    steps: ['Ko Min ဖျက်ပြီး Debtors = 4,000,000', 'Allowance အသစ် = 4,000,000 × 5% = 200,000', 'တိုးငွေ = 200,000 − 150,000 = 50,000 → Expense', 'Income statement — Irrecoverable 300,000 + Allowance တိုး 50,000'],
    table: [['Financial position', 'ငွေ'], ['Trade receivables', '4,000,000'], ['Less: Allowance', '(200,000)'], ['Net', '3,800,000']],
    check: 'Allowance အပြည့် 200,000 မဟုတ်၊ တိုးတဲ့ 50,000 ကိုပဲ Expense',
    gl: [['Irrecoverable debt', 'ပြန်မရနိုင်သောကြွေး'], ['Allowance', 'ကြိုတင်ခန့်မှန်းငွေ'], ['Trade receivables', 'ကုန်သွယ် ရရန်ငွေ'], ['Prudence', 'သတိကြီးမှုမူ'], ['Write off', 'ဖျက်ပစ်'], ['Recovered debt', 'ပြန်ရ ကြွေး']],
    quiz: [
      ['Irrecoverable debt ကို ဖျက်ရင် Debit ဘယ် Account?', ['Debtor', 'Irrecoverable debts expense', 'Sales'], 1, 'Dr Expense / Cr Debtor။', 'ဆုံးရှုံးမှုက ကုန်ကျစရိတ်ပါ။'],
      ['Debtors 6,000,000၊ Allowance 3%၊ အဟောင်း 200,000 — Income statement ပြောင်းလဲမှု?', ['180,000 Expense', '20,000 Expense', '20,000 လျော့ (ဝင်ငွေ)'], 2, 'အသစ် 180,000 < အဟောင်း 200,000 → 20,000 လျော့ = Income statement ကို အကျိုးပြု။', 'အသစ် 6,000,000 × 3% ကို အဟောင်းနဲ့ နှိုင်းပါ။'],
      ['Allowance ကို ဘာ Concept အရ ထားတာလဲ?', ['Prudence', 'Going concern', 'Business entity'], 0, 'ဆုံးရှုံးမှုကို ကြိုမှတ်ခြင်း = Prudence။', 'အမြတ်ကို ပိုမပြ၊ ဆုံးရှုံးမှုကို ကြိုမှတ် — ဘယ်မူလဲ။']
    ],
    take: ['မရတော့ → Dr Expense / Cr Debtor', 'Allowance — အပြောင်းအလဲ ကိုသာ Income statement', 'Debtors − Allowance = Net']
  }),

  'l2-04': L({
    wh: 'Control account — ဝယ်သူ အားလုံး (သို့) ရောင်းသူ အားလုံးရဲ့ စုစုပေါင်း Account',
    w: 'ဝယ်သူ တစ်ယောက်ချင်း Account တွေက <b>Sales ledger</b> ထဲမှာ။ အဲဒီ စုစုပေါင်းကို <b>Sales ledger control account</b> (Receivables control) တစ်ခုထဲ Day book စုစုပေါင်းတွေနဲ့ မှတ်တယ်။ Control balance = တစ်ယောက်ချင်း balance ပေါင်း ဖြစ်ရမယ်။ ရောင်းသူဘက်အတွက် <b>Purchases ledger control</b>။',
    wx: 'ကျောင်းအုပ်က အတန်းတိုင်းရဲ့ ကျောင်းသား စုစုပေါင်းကို သိထားပြီး အတန်းပိုင် တွေဆီက စာရင်းနဲ့ တိုက်စစ်သလိုပါပဲ။',
    yh: 'အမှား ဘယ် Ledger မှာလဲ မြန်မြန် ရှာ၊ ခိုးယူမှု တားဆီး',
    y: 'Control နဲ့ စုစုပေါင်း မညီရင် Sales ledger ထဲမှာ အမှားရှိတယ်ဆိုတာ ချက်ချင်း သိတယ်။ Control ကို ဝန်ထမ်း တစ်ယောက်၊ တစ်ယောက်ချင်း Ledger ကို နောက်တစ်ယောက် ထိန်းရင် လိမ်လည်မှု ခက်တယ်။',
    hh: 'Sales ledger control ရဲ့ ဘက် ၂ ဘက်',
    rules: [
      ['Debit (တိုး)', ['Balance b/d', 'Credit sales (Sales DB)', 'Dishonoured cheques', 'Interest charged']],
      ['Credit (လျော့)', ['Cash / Bank received', 'Discount allowed', 'Sales returns', 'Irrecoverable debts · Contra (Set-off)']]
    ],
    et: 'ဥပမာ — Sales ledger control (Dec)',
    steps: ['Balance b/d 2,400,000', 'Credit sales 3,600,000', 'ရငွေ 3,100,000 · Discount allowed 60,000 · Returns 140,000 · Irrecoverable 100,000', 'Balance c/d = (2,400 + 3,600) − (3,100 + 60 + 140 + 100) = 2,600 (ထောင်)'],
    tAccounts: [{ name: 'Sales ledger control', dr: ['Bal b/d 2,400,000', 'Sales 3,600,000'], cr: ['Bank 3,100,000', 'Discount 60,000', 'Returns 140,000', 'Irrecoverable 100,000', 'Bal c/d 2,600,000'] }],
    check: 'Dr 6,000,000 = Cr 6,000,000 · ဝယ်သူ Account တွေ ပေါင်းရင် 2,600,000 ဖြစ်ရမယ်',
    gl: [['Control account', 'ထိန်းချုပ်စာရင်း'], ['Sales ledger', 'ဝယ်သူစာရင်းချုပ်'], ['Discount allowed', 'ပေးလိုက်သော လျှော့ဈေး'], ['Dishonoured cheque', 'ငွေမထုတ်ပေး ချက်'], ['Contra / Set-off', 'အပြန်အလှန် ချေ'], ['Reconcile', 'တိုက်ညှိ']],
    quiz: [
      ['Discount allowed က Sales ledger control ရဲ့ ဘယ်ဘက်?', ['Debit', 'Credit', 'မပါ'], 1, 'ဝယ်သူ ပေးရမယ့်ငွေ လျော့လို့ Credit။', 'ဝယ်သူကြွေး တိုးလား လျော့လား။'],
      ['Dishonoured cheque က ဘယ်ဘက်?', ['Debit', 'Credit', 'မပါ'], 0, 'ငွေ မရလိုက်လို့ ကြွေး ပြန်တိုး — Debit။', 'ချက် ငွေမထုတ်ပေးရင် ဝယ်သူက ငွေ ပေးပြီးလား။'],
      ['Cash sales ကို Sales ledger control ထဲ ထည့်လား?', ['ထည့်', 'မထည့်', 'Credit ဘက် ထည့်'], 1, 'Control က အကြွေးရောင်းအတွက်ပဲ — Cash sales မပါ။', 'ငွေသားရောင်းရင် ဝယ်သူ ကြွေး ဖြစ်လား။']
    ],
    take: ['Control = Ledger တစ်ယောက်ချင်း စုစုပေါင်း', 'Dr — Sales, Dishonoured · Cr — Bank, Discount, Returns, Bad debt', 'Cash sales မပါ']
  }),

  'l2-05': L({
    wh: 'Trial balance မညီရင် Suspense account ဖွင့်၊ အမှားတွေ့ရင် Journal နဲ့ ပြင်',
    w: 'Trial balance မညီရင် ကွာခြားချက်ကို <b>Suspense account</b> ထဲ ယာယီ ထည့်ထားတယ်။ အမှား ရှာတွေ့တိုင်း <b>Journal entry</b> နဲ့ ပြင်တယ်။ Trial balance ကို ထိခိုက်တဲ့ အမှား (Single-sided၊ ပမာဏ မတူ) ပြင်ရင် Suspense ပါတယ်။ မထိခိုက်တဲ့ အမှား (Omission၊ Commission၊ Principle၊ Reversal) တွေမှာ Suspense မပါ။',
    wx: 'ပိုက်ဆံ ရေတွက်တာ 5,000 ကွာနေရင် "မသိသေး" အိတ်ထဲ ခဏထား၊ ဘယ်နေရာ မှားလဲ ရှာတွေ့မှ မှန်တဲ့ နေရာ ပြန်ထည့်သလိုပါပဲ။',
    yh: 'ရှင်းတမ်း ထုတ်ရင်း အမှား ပြင်လို့ရ',
    y: 'LCCI Level 2 မှာ Suspense နဲ့ Journal ပြင်ခြင်း၊ ပြီးတော့ Net profit ပြင်ဆင်ချက် (Statement of corrected profit) မေးခွန်း အမြဲ ပါတယ်။',
    hh: 'အမှား အမျိုးအစား',
    rules: [
      ['Suspense ပါ', ['ဘက်တစ်ဘက်ပဲ မှတ်', 'ပမာဏ ကွဲ (Dr 540 / Cr 450)', 'Day book ပေါင်းမှား']],
      ['Suspense မပါ', ['<b>Omission</b> — လုံးဝ မမှတ်', '<b>Commission</b> — လူ Account မှား', '<b>Principle</b> — Asset ကို Expense မှတ်', '<b>Reversal</b> — Dr/Cr ပြောင်းပြန်']]
    ],
    et: 'ဥပမာ — Trial balance: Dr ဘက် 90,000 နည်း → Suspense Dr 90,000',
    steps: ['အမှား ၁ — Rent 60,000 ကို Bank မှာပဲ Cr မှတ်ပြီး Rent A/c မှာ မမှတ် → Dr Rent 60,000 / Cr Suspense 60,000', 'အမှား ၂ — Purchases 450,000 ကို 420,000 လို့ Purchases A/c မှာ မှတ် → Dr Purchases 30,000 / Cr Suspense 30,000', 'Suspense = 90,000 − 60,000 − 30,000 = 0 ✓'],
    tAccounts: [{ name: 'Suspense', dr: ['Difference 90,000'], cr: ['Rent 60,000', 'Purchases 30,000'] }],
    check: 'Suspense balance သုည ဖြစ်မှ အမှား အားလုံး ရှာတွေ့ပြီ',
    gl: [['Suspense account', 'ယာယီ ညှိ Account'], ['Journal entry', 'ဂျာနယ် မှတ်ချက်'], ['Error of omission', 'မမှတ်မိ'], ['Error of commission', 'လူ Account မှား'], ['Error of principle', 'အမျိုးအစားမှား'], ['Compensating error', 'အချင်းချင်း ချေ အမှား']],
    quiz: [
      ['Equipment ဝယ်တာကို Repairs expense မှာ မှတ်မိရင်?', ['Error of principle', 'Error of omission', 'Suspense ပါ'], 0, 'Asset ကို Expense အဖြစ် မှတ်တာ = Principle၊ Trial balance ညီနေ။', 'Account အမျိုးအစား (Asset vs Expense) မှားတာပါ။'],
      ['Ko Aung ကို ရောင်းတာ Ko Aye A/c မှာ Dr မှတ်မိရင် Suspense ပါလား?', ['ပါ', 'မပါ', 'တစ်ဝက်'], 1, 'Error of commission — Dr ရော Cr ရော ရှိလို့ Trial balance ညီ။', 'ပမာဏ မှန်၊ ဘက် ၂ ဘက်ရှိ — Account နာမည်ပဲ မှား။'],
      ['Purchases ကို 30,000 နည်းနည်း မှတ်မိ — Profit အပေါ် သက်ရောက်မှု?', ['Profit 30,000 လျော့ရမယ်', 'Profit 30,000 တိုးရမယ်', 'မပြောင်း'], 0, 'Purchases (Expense) 30,000 တိုးလို့ ပြင်ပြီး Profit လျော့။', 'Expense တိုးရင် Profit ဘာဖြစ်မလဲ။']
    ],
    take: ['မညီ → Suspense', 'Journal နဲ့ ပြင်၊ Suspense = 0 ထိ', 'Omission/Commission/Principle/Reversal — Suspense မပါ']
  }),

  'l2-06': L({
    wh: 'တစ်ဦးတည်းပိုင် ဆိုင်ရဲ့ နှစ်ချုပ်စာရင်း — ချိန်ညှိမှု အားလုံး ပေါင်းပြီး',
    w: '<b>Sole trader</b> ဆိုတာ ပိုင်ရှင် တစ်ယောက်တည်း ပိုင်တဲ့ လုပ်ငန်း။ Trial balance ကနေ <b>Year-end adjustments</b> (Closing inventory၊ Accruals၊ Prepayments၊ Depreciation၊ Irrecoverable debts၊ Allowance) ကို ထည့်ပြီး Income statement နဲ့ Statement of financial position ကို ပြင်ဆင်တယ်။',
    wx: 'Level 1 ရှင်းတမ်းနဲ့ ပုံစံ တူတယ် — ကွာတာက ယခင် သင်ခန်းစာ ၅ ခုမှာ သင်ခဲ့တဲ့ ချိန်ညှိမှုတွေ အားလုံးကို တစ်ပြိုင်နက် ထည့်ရတာပါ။',
    yh: 'Level 2 စာမေးပွဲ အမှတ် အများဆုံး မေးခွန်း',
    y: 'ချိန်ညှိမှု တစ်ခုချင်းကို "Income statement မှာ ဘာဖြစ်မလဲ၊ Financial position မှာ ဘာဖြစ်မလဲ" ဆိုပြီး နေရာ ၂ နေရာ အမြဲ သက်ရောက်တယ်ဆိုတာ မှတ်ထားရင် လွယ်တယ်။',
    hh: 'ချိန်ညှိမှု တစ်ခုစီ — နေရာ ၂ ခု',
    rules: [
      ['Income statement', ['Closing inventory → Cost of sales ထဲ နုတ်', 'Accrued + / Prepaid −', 'Depreciation၊ Irrecoverable debts၊ Allowance ပြောင်းလဲမှု']],
      ['Financial position', ['Inventory → Current asset', 'Prepaid → CA၊ Accrued → CL', 'NBV၊ Debtors − Allowance']]
    ],
    et: 'ဥပမာ — Sales 9,000,000 · CoS 5,400,000 · Wages 1,200,000 (Accrued 100,000) · Insurance 240,000 (Prepaid 60,000) · Equipment 2,000,000 Dep. 10%',
    steps: ['Gross profit = 9,000,000 − 5,400,000 = 3,600,000', 'Wages = 1,200,000 + 100,000 = 1,300,000', 'Insurance = 240,000 − 60,000 = 180,000', 'Depreciation = 2,000,000 × 10% = 200,000', 'Net profit = 3,600,000 − 1,300,000 − 180,000 − 200,000 = 1,920,000'],
    table: [['Income statement', 'ငွေ'], ['Gross profit', '3,600,000'], ['Wages', '(1,300,000)'], ['Insurance', '(180,000)'], ['Depreciation', '(200,000)'], ['Net profit', '1,920,000']],
    check: 'Financial position — Accrued wages 100,000 (CL)၊ Prepaid 60,000 (CA)၊ Equipment NBV 1,800,000',
    gl: [['Sole trader', 'တစ်ဦးတည်းပိုင်'], ['Year-end adjustment', 'နှစ်ကုန် ချိန်ညှိ'], ['Closing inventory', 'နှစ်ကုန် ကုန်လက်ကျန်'], ['Current liability', 'လက်ငင်းကြွေး'], ['Net current assets', 'လုပ်ငန်းလည်ပတ်ငွေ'], ['Drawings', 'ပိုင်ရှင် ထုတ်ယူငွေ']],
    quiz: [
      ['ချိန်ညှိမှု တစ်ခုစီက ဘယ်နှနေရာ သက်ရောက်လဲ?', ['၁ နေရာ', '၂ နေရာ', '၃ နေရာ'], 1, 'Income statement တစ်ခု၊ Financial position တစ်ခု — Double-entry ကြောင့်။', 'Double-entry ကို သတိရပါ။'],
      ['Insurance ပေးငွေ 360,000၊ Prepaid 90,000 — Income statement?', ['270,000', '360,000', '450,000'], 0, '360 − 90 = 270 (ထောင်)။', 'Prepaid က Expense ကို နုတ်တယ်။'],
      ['Gross profit 2,000,000၊ Expenses 1,250,000၊ Depreciation 150,000 — Net profit?', ['600,000', '750,000', '850,000'], 0, '2,000 − 1,250 − 150 = 600 (ထောင်)။', 'Depreciation လည်း Expense ပါ။']
    ],
    take: ['ချိန်ညှိမှုတိုင်း — IS ၁ နေရာ + SFP ၁ နေရာ', 'Gross profit − Expenses (Dep. ပါ) = Net', 'Accrued CL၊ Prepaid CA']
  }),

  'l2-07': L({
    wh: 'Incomplete records — စာရင်း မစုံတဲ့ ဆိုင်ကနေ အမြတ် ပြန်တွက်',
    w: 'ဆိုင်အသေးတွေက Double-entry မမှတ်ကြဘူး။ ဒီလိုအခါ နည်း ၂ မျိုး — <b>(က) Net assets နည်း</b>: Profit = Closing capital − Opening capital + Drawings − Capital introduced။ <b>(ခ) Missing figure နည်း</b>: Control account၊ Cash account ကို ပြန်ဆောက်ပြီး ပျောက်နေတဲ့ ဂဏန်း (Credit sales၊ Purchases) ကို ရှာ။',
    wx: 'ဆိုင်ရှင်က "နှစ်စမှာ ဆိုင်ထဲ ပစ္စည်းနဲ့ ငွေ စုစုပေါင်း သိန်း ၅၀၊ အခု သိန်း ၇၀ ရှိတယ်" လို့ ပြောရင် အမြတ် အကြမ်းဖျင်း တွက်လို့ရပြီ။',
    yh: 'လက်တွေ့မှာ ဆိုင်အသေး အများစု ဒီလိုပဲ',
    y: 'Accountant အလုပ်မှာ ဖောက်သည်က ငွေစာရင်း အပြည့်အစုံ မပေးနိုင်တာ အမြဲ ကြုံရတယ်။ Missing figure ရှာနည်းက စာမေးပွဲမှာရော လုပ်ငန်းခွင်မှာပါ အသုံးဝင်တယ်။',
    hh: 'နည်း ၂ မျိုး',
    rules: [
      ['Net assets နည်း', ['Opening capital = Opening assets − liabilities', 'Closing capital = Closing assets − liabilities', 'Profit = Closing − Opening + Drawings − New capital']],
      ['Missing figure', ['Receivables control ဆောက် → Credit sales = Balancing figure', 'Payables control → Credit purchases', 'Mark-up / Margin နဲ့ Sales ⇄ CoS']]
    ],
    et: 'ဥပမာ — Credit sales ရှာ',
    steps: ['Debtors 1 Jan 600,000 · 31 Dec 750,000', 'ဝယ်သူဆီက ရငွေ 4,200,000 · Discount allowed 50,000', 'Control ဆောက် — Credit sales = 750,000 + 4,200,000 + 50,000 − 600,000', 'Credit sales = 4,400,000'],
    tAccounts: [{ name: 'Receivables control', dr: ['Bal b/d 600,000', 'Credit sales ? = 4,400,000'], cr: ['Bank 4,200,000', 'Discount 50,000', 'Bal c/d 750,000'] }],
    check: 'Dr 5,000,000 = Cr 5,000,000',
    gl: [['Incomplete records', 'မပြည့်စုံ မှတ်တမ်း'], ['Net assets', 'အသားတင်ပိုင်ဆိုင်မှု'], ['Balancing figure', 'ညှိဂဏန်း'], ['Mark-up', 'ကုန်ကျစရိတ်ပေါ် အမြတ်%'], ['Margin', 'ရောင်းဈေးပေါ် အမြတ်%'], ['Statement of affairs', 'ပိုင်ဆိုင်မှု ရှင်းတမ်း']],
    quiz: [
      ['Opening capital 5,000,000၊ Closing 7,000,000၊ Drawings 1,000,000 — Profit?', ['1,000,000', '2,000,000', '3,000,000'], 2, '7 − 5 + 1 = 3 (သန်း)။', 'Drawings ကို ပြန်ပေါင်းရပါမယ် — ထုတ်မသွားရင် Capital ပိုများမှာ။'],
      ['Cost of sales 600,000၊ Mark-up 25% — Sales?', ['750,000', '800,000', '480,000'], 0, '600,000 × 125% = 750,000။', 'Mark-up က ကုန်ကျစရိတ်ပေါ်မှာ %။'],
      ['Sales 1,000,000၊ Margin 20% — Gross profit?', ['200,000', '250,000', '800,000'], 0, 'Margin က ရောင်းဈေးပေါ် % — 1,000,000 × 20% = 200,000။', 'Margin = Sales ပေါ်မှာ %။']
    ],
    take: ['Profit = Closing − Opening capital + Drawings − New capital', 'Control ဆောက်ပြီး Balancing figure ရှာ', 'Mark-up ကုန်ကျပေါ်၊ Margin ရောင်းဈေးပေါ်']
  }),

  'l2-08': L({
    wh: 'အမြတ်မယူတဲ့ အသင်းအဖွဲ့ — Profit အစား Surplus / Deficit',
    w: 'အားကစားအသင်း၊ ပညာရေးအသင်း စတဲ့ <b>Non-profit organisation</b> တွေက <b>Receipts and payments account</b> (Cash book အနှစ်ချုပ်) နဲ့ <b>Income and expenditure account</b> (Income statement လိုပဲ၊ Accruals ပါ) ထုတ်တယ်။ Profit အစား <b>Surplus</b>၊ Loss အစား <b>Deficit</b>၊ Capital အစား <b>Accumulated fund</b> လို့ ခေါ်တယ်။',
    wx: 'ရပ်ကွက် ဘောလုံးအသင်းက အသင်းဝင်ကြေး ကောက်၊ ကွင်းငှားခ ပေး — နှစ်ကုန် ငွေပို ရှိရင် Surplus။',
    yh: 'အသင်းဝင်တွေကို ငွေ ဘယ်လို သုံးလဲ ပွင့်လင်းစွာ ပြ',
    y: 'အသင်း ဘဏ္ဍာရေးမှူးက နှစ်ပတ်လည် အစည်းအဝေးမှာ ဒီရှင်းတမ်းကို တင်ပြရတယ်။ အသင်းဝင်ကြေး (Subscriptions) ရဲ့ Accrual / Advance က အဓိက မေးခွန်းပါ။',
    hh: 'အမည် ကွာခြားချက်',
    rules: [
      ['လုပ်ငန်း → အသင်း', ['Income statement → <b>Income & expenditure</b>', 'Profit / Loss → <b>Surplus / Deficit</b>', 'Capital → <b>Accumulated fund</b>']],
      ['Subscriptions', ['ဒီနှစ် ရငွေ', '+ ဒီနှစ်အတွက် ကျန်နေ (Arrears end) − ယခင်နှစ်အတွက် ရ', '− နောက်နှစ်အတွက် ကြိုရ (Advance end) + ယခင်နှစ်က ကြိုရ']]
    ],
    et: 'ဥပမာ — Subscriptions',
    steps: ['နှစ်အတွင်း ရငွေ 1,800,000', 'နှစ်ကုန် ဒီနှစ်အတွက် မပေးရသေး (Arrears) 150,000 → +', 'နှစ်ကုန် နောက်နှစ်အတွက် ကြိုရ (Advance) 100,000 → −', 'I&E Subscriptions = 1,800,000 + 150,000 − 100,000 = 1,850,000'],
    table: [['Subscriptions', 'ငွေ'], ['Received', '1,800,000'], ['Add: Arrears at end', '150,000'], ['Less: In advance at end', '(100,000)'], ['Income & expenditure', '1,850,000']],
    check: 'Arrears = Current asset · Advance = Current liability',
    gl: [['Non-profit organisation', 'အမြတ်မယူ အဖွဲ့'], ['Receipts & payments', 'ငွေဝင်ငွေထွက် အနှစ်ချုပ်'], ['Income & expenditure', 'ဝင်ငွေ/အသုံးစရိတ်'], ['Surplus / Deficit', 'ငွေပို / ငွေလို'], ['Accumulated fund', 'စုဆောင်းရန်ပုံငွေ'], ['Subscriptions', 'အသင်းဝင်ကြေး']],
    quiz: [
      ['အသင်းမှာ Capital ကို ဘာခေါ်လဲ?', ['Accumulated fund', 'Surplus', 'Reserve'], 0, 'Accumulated fund။', 'စုဆောင်းထားတဲ့ ရန်ပုံငွေ။'],
      ['ရငွေ 1,000,000၊ နှစ်ကုန် Arrears 80,000၊ Advance 30,000 — I&E?', ['950,000', '1,050,000', '1,110,000'], 1, '1,000 + 80 − 30 = 1,050 (ထောင်)။', 'Arrears ပေါင်း၊ Advance နုတ်။'],
      ['Receipts & payments account က ဘာနဲ့ တူလဲ?', ['Cash book အနှစ်ချုပ်', 'Income statement', 'Balance sheet'], 0, 'ငွေဝင်ထွက်ကိုပဲ ပြ၊ Accruals မပါ။', 'ငွေ (Receipts / Payments) ကိုပဲ မှတ်တယ်။']
    ],
    take: ['Surplus / Deficit / Accumulated fund', 'R&P = ငွေပဲ၊ I&E = Accruals ပါ', 'Subscriptions — Arrears +, Advance −']
  }),

  // ================= LEVEL 3 =================
  'l3-01': L({
    wh: 'Partnership — လူ ၂ ယောက်ကနေ ၂၀ ထိ ပိုင်တဲ့ လုပ်ငန်း',
    w: 'Partner တစ်ယောက်စီမှာ <b>Capital account</b> (ပုံသေ ထည့်ငွေ) နဲ့ <b>Current account</b> (အမြတ်ဝေစု၊ လစာ၊ Drawings) ရှိတယ်။ အမြတ်ကို <b>Appropriation account</b> မှာ ခွဲတယ် — Interest on capital၊ Partner salary ကို အရင်ပေး၊ ကျန်တာကို Profit-sharing ratio နဲ့ ခွဲ။',
    wx: 'Ko Aung (Capital 10 သိန်း) နဲ့ Ma Su (5 သိန်း) တူတူ ဆိုင်ဖွင့်တယ် — Ma Su က နေ့စဉ် ဆိုင်ထိုင်လို့ လစာ ယူ၊ ကျန်အမြတ်ကို 3:2 ခွဲ။',
    yh: 'သဘောတူညီချက် ရှင်းမှ အငြင်းပွားမှု မရှိ',
    y: 'Partnership agreement မှာ အမြတ်ခွဲ အချိုး၊ လစာ၊ အရင်းအတိုး သတ်မှတ်ထားရမယ်။ Partner ဝင် / ထွက်ရင် <b>Goodwill</b> တန်ဖိုးသတ်မှတ်ပြီး Capital ညှိရတယ်။',
    hh: 'Appropriation အစဉ်',
    rules: [
      ['ခွဲဝေ အစဉ်', ['Net profit', '− Interest on capital', '− Partner salaries', '= Residual profit → Ratio နဲ့ ခွဲ']],
      ['Current account', ['Cr — Interest, Salary, Share of profit', 'Dr — Drawings, Interest on drawings', 'Balance → SFP']]
    ],
    et: 'ဥပမာ — Net profit 6,000,000 · Capital A 10,000,000 / B 5,000,000 · Interest 10% · B salary 1,200,000 · Ratio 3:2',
    steps: ['Interest — A 1,000,000 · B 500,000', 'Salary — B 1,200,000', 'Residual = 6,000,000 − 1,500,000 − 1,200,000 = 3,300,000', 'A = 3,300,000 × 3/5 = 1,980,000 · B = 1,320,000'],
    table: [['', 'A', 'B', 'Total'], ['Interest on capital', '1,000,000', '500,000', '1,500,000'], ['Salary', '', '1,200,000', '1,200,000'], ['Share 3:2', '1,980,000', '1,320,000', '3,300,000'], ['စုစုပေါင်း', '2,980,000', '3,020,000', '6,000,000']],
    check: '2,980,000 + 3,020,000 = 6,000,000 = Net profit',
    gl: [['Partnership', 'အစုစပ်လုပ်ငန်း'], ['Appropriation account', 'အမြတ်ခွဲဝေစာရင်း'], ['Current account', 'လက်ရှိ Account'], ['Interest on capital', 'အရင်းအတိုး'], ['Profit-sharing ratio', 'အမြတ်ခွဲအချိုး'], ['Goodwill', 'လုပ်ငန်းဂုဏ်သိက္ခာ တန်ဖိုး']],
    quiz: [
      ['Partner salary ကို ဘယ်မှာ ပြလဲ?', ['Income statement Expense', 'Appropriation account', 'Capital account'], 1, 'Partner လစာက အမြတ်ခွဲဝေမှု — Expense မဟုတ်။', 'Partner က ဝန်ထမ်း မဟုတ်၊ ပိုင်ရှင်ပါ။'],
      ['Residual 2,000,000၊ Ratio 3:1 — ဒုတိယ Partner?', ['500,000', '666,667', '1,500,000'], 0, '2,000,000 × 1/4 = 500,000။', 'စုစုပေါင်း အပိုင်း 4 ပိုင်း။'],
      ['Drawings ကို ဘယ် Account မှာ Debit?', ['Current account', 'Capital account', 'Appropriation'], 0, 'Drawings ကို Current account မှာ Dr။', 'Capital account က ပုံသေ ထည့်ငွေအတွက်ပဲ။']
    ],
    take: ['Interest → Salary → Ratio နဲ့ ကျန်တာခွဲ', 'Capital ပုံသေ၊ Current ပြောင်းလဲ', 'Partner salary ≠ Expense']
  }),

  'l3-02': L({
    wh: 'Limited company — ပိုင်ရှင် (Shareholder) တွေရဲ့ တာဝန် ကန့်သတ်',
    w: 'ကုမ္ပဏီက ပိုင်ရှင်နဲ့ သီးခြား ဥပဒေ ပုဂ္ဂိုလ်။ Capital ကို <b>Share capital</b> (Ordinary shares) နဲ့ <b>Reserves</b> (Retained earnings၊ Share premium၊ Revaluation) လို့ ခွဲတယ်။ Drawings မရှိ၊ <b>Dividends</b> ပေးတယ်။ ကုမ္ပဏီ အခွန် (<b>Tax</b>) လည်း ပါတယ်။',
    wx: 'Share 100,000 ရှယ်ယာ (တစ်ရှယ်ယာ ကျပ် 1,000) ကို 1,500 နဲ့ ရောင်းရင် 100,000,000 က Share capital၊ 50,000,000 က Share premium။',
    yh: 'ကုမ္ပဏီကြီးတိုင်း ဒီပုံစံ',
    y: 'ရင်းနှီးမြှုပ်နှံသူ၊ ဘဏ်တွေက ကုမ္ပဏီရှင်းတမ်းကို ဖတ်ပြီး ဆုံးဖြတ်တယ်။ Equity ပိုင်း ဖွဲ့စည်းပုံ နားလည်ရမယ်။',
    hh: 'Equity နဲ့ အရေးကြီး Entry',
    rules: [
      ['Equity', ['Ordinary share capital (Nominal value)', 'Share premium (ပိုရငွေ)', 'Retained earnings = အစ + Profit after tax − Dividends']],
      ['ကွာခြားချက်', ['Drawings မရှိ → Dividends', 'Tax → Current liability', 'Debentures / Loan notes → Non-current liability']]
    ],
    et: 'ဥပမာ — Retained earnings',
    steps: ['Retained earnings 1 Jan 8,000,000', 'Profit before tax 6,000,000 · Tax 1,500,000 → Profit after tax 4,500,000', 'Dividends paid 2,000,000', 'Retained earnings 31 Dec = 8,000,000 + 4,500,000 − 2,000,000 = 10,500,000'],
    table: [['Equity 31 Dec', 'ငွေ'], ['Ordinary shares @1,000', '100,000,000'], ['Share premium', '50,000,000'], ['Retained earnings', '10,500,000'], ['Total equity', '160,500,000']],
    check: 'Dividends က Income statement မှာ မပါ — Statement of changes in equity မှာ',
    gl: [['Limited liability', 'အကန့်အသတ်ရှိ တာဝန်'], ['Share capital', 'ရှယ်ယာ အရင်း'], ['Share premium', 'ရှယ်ယာ ပိုဈေး'], ['Retained earnings', 'ထိန်းသိမ်းထားသော အမြတ်'], ['Dividend', 'အမြတ်ဝေစု'], ['Debenture', 'ချေးငွေ စာချုပ်']],
    quiz: [
      ['Share 50,000 @ nominal 1,000 ကို 1,200 နဲ့ ရောင်း — Share premium?', ['10,000,000', '50,000,000', '60,000,000'], 0, '50,000 × 200 = 10,000,000။', 'Nominal ထက် ပိုရတဲ့ 200 × ရှယ်ယာအရေ။'],
      ['Dividends ကို ဘယ်မှာ နုတ်လဲ?', ['Income statement Expense', 'Retained earnings', 'Share capital'], 1, 'Dividend က အမြတ်ခွဲဝေ — Retained earnings ကို လျော့။', 'Dividend က လုပ်ငန်း ကုန်ကျစရိတ် မဟုတ်ပါ။'],
      ['ကုမ္ပဏီ အခွန် ပေးရန်ကျန်က?', ['Current liability', 'Equity', 'Non-current asset'], 0, 'တစ်နှစ်အတွင်း ပေးရမယ့် ကြွေး — Current liability။', 'အစိုးရကို ပေးဖို့ ကျန်နေတယ်။']
    ],
    take: ['Equity = Share capital + Premium + Reserves', 'Drawings မဟုတ် Dividends', 'RE = အစ + PAT − Dividends']
  }),

  'l3-03': L({
    wh: 'Cash flow statement — ငွေ ဘယ်ကလာ ဘယ်ကိုသွား',
    w: 'Profit ရှိတိုင်း ငွေ ရှိတာ မဟုတ်ဘူး။ <b>Statement of cash flows</b> က ငွေ ပြောင်းလဲမှုကို အပိုင်း ၃ ပိုင်း ခွဲပြတယ် — <b>Operating</b> (လုပ်ငန်းလည်ပတ်မှု)၊ <b>Investing</b> (ပစ္စည်းကြီး ဝယ်/ရောင်း)၊ <b>Financing</b> (ချေးငွေ၊ ရှယ်ယာ၊ Dividend)။ <b>Indirect method</b> မှာ Profit ကနေ စပြီး ငွေ မဟုတ်တာတွေ ညှိတယ်။',
    wx: 'ဆိုင်က တစ်နှစ်လုံး အမြတ်ရပေမဲ့ အကြွေးရောင်းတာ များပြီး စတော့ အများကြီး ဝယ်ထားရင် ဆိုင်ခ ပေးဖို့ ငွေ မရှိ ဖြစ်နိုင်တယ်။',
    yh: 'လုပ်ငန်းတွေ ပြုတ်တာ အမြတ်မရှိလို့ထက် ငွေမရှိလို့ ပိုများ',
    y: 'ဘဏ်တွေ၊ ရင်းနှီးမြှုပ်နှံသူတွေက Operating cash flow ကို အထူးကြည့်တယ်။ LCCI Level 3 မှာ အမှတ် ၂၀ ကျော် မေးခွန်း ပါလေ့ရှိတယ်။',
    hh: 'Indirect method — Operating',
    rules: [
      ['ပေါင်း', ['Profit before tax', '+ Depreciation (ငွေမထွက်)', '+ Loss on disposal', '+ Inventory / Receivables <b>လျော့</b> · Payables <b>တိုး</b>']],
      ['နုတ်', ['− Gain on disposal', '− Inventory / Receivables <b>တိုး</b>', '− Payables <b>လျော့</b>', '− Tax paid · Interest paid']]
    ],
    et: 'ဥပမာ — Operating cash flow',
    steps: ['Profit before tax 5,000,000 + Depreciation 800,000 = 5,800,000', 'Inventory တိုး 600,000 → −', 'Receivables တိုး 400,000 → − · Payables တိုး 300,000 → +', 'Tax paid 1,000,000 → −'],
    table: [['Operating activities', 'ငွေ'], ['Profit before tax', '5,000,000'], ['Depreciation', '800,000'], ['Increase in inventory', '(600,000)'], ['Increase in receivables', '(400,000)'], ['Increase in payables', '300,000'], ['Tax paid', '(1,000,000)'], ['Net cash from operating', '4,100,000']],
    check: '5,000 + 800 − 600 − 400 + 300 − 1,000 = 4,100 (ထောင်)',
    gl: [['Cash flow', 'ငွေစီးဆင်းမှု'], ['Operating activities', 'လုပ်ငန်းလည်ပတ်မှု'], ['Investing activities', 'ရင်းနှီးမြှုပ်နှံမှု'], ['Financing activities', 'ငွေကြေးရှာဖွေမှု'], ['Indirect method', 'သွယ်ဝိုက်နည်း'], ['Working capital', 'လည်ပတ်ငွေ']],
    quiz: [
      ['Depreciation ကို Profit ထဲ ဘာလို့ ပြန်ပေါင်းလဲ?', ['ငွေ မထွက်သွားလို့', 'ဝင်ငွေ ဖြစ်လို့', 'အခွန် ဖြစ်လို့'], 0, 'Profit တွက်ရာမှာ နုတ်ခဲ့ပေမဲ့ ငွေ မထွက်ခဲ့လို့ ပြန်ပေါင်း။', 'Depreciation မှတ်တုန်းက Bank ထိလား။'],
      ['Receivables တိုးရင် Operating cash flow?', ['တိုး', 'လျော့', 'မပြောင်း'], 1, 'ရောင်းပြီး ငွေမရသေးတာ များလာလို့ ငွေ လျော့။', 'အကြွေးရောင်းများရင် လက်ထဲ ငွေ များလား။'],
      ['Equipment ဝယ်ငွေ ဘယ်အပိုင်း?', ['Operating', 'Investing', 'Financing'], 1, 'ရေရှည်ပစ္စည်း ဝယ်/ရောင်း = Investing။', 'ပစ္စည်းကြီး (Non-current asset) အတွက်ပါ။']
    ],
    take: ['Operating / Investing / Financing', 'Depreciation ပြန်ပေါင်း', 'Asset တိုး − ၊ Liability တိုး +']
  }),

  'l3-04': L({
    wh: 'Ratios — ကိန်းဂဏန်း ၂ ခု နှိုင်းပြီး လုပ်ငန်း ကျန်းမာရေး စစ်',
    w: 'ရှင်းတမ်းထဲက ဂဏန်းတွေကို တစ်ခုချင်း ကြည့်ရင် အဓိပ္ပာယ် နည်းတယ်။ <b>Ratio</b> နဲ့ နှိုင်းရင် ယခင်နှစ်၊ ပြိုင်ဘက်နဲ့ နှိုင်းယှဉ်လို့ ရတယ်။ အုပ်စု ၃ ခု — <b>Profitability</b> (အမြတ်)၊ <b>Liquidity</b> (ငွေလွယ်မှု)၊ <b>Efficiency</b> (ထိရောက်မှု)။',
    wx: 'ဆိုင် A က 5 သိန်း မြတ်၊ ဆိုင် B က 10 သိန်း မြတ် — ဒါပေမဲ့ A က 50 သိန်း ရောင်းလို့ 10%၊ B က 200 သိန်း ရောင်းလို့ 5% ပဲ။ ဘယ်ဟာ ပိုထိရောက်လဲ?',
    yh: 'ဂဏန်း ကြီးတာ မဟုတ်၊ အချိုး ကောင်းတာ အရေးကြီး',
    y: 'Ratio က ပြဿနာ ဘယ်နေရာ ရှိလဲ (အမြတ်နည်း၊ ငွေကျပ်၊ စတော့ နှေးကွေး) ညွှန်ပြတယ်။ စာမေးပွဲမှာ တွက်ရုံမက <b>ရှင်းပြ</b>ရတယ်။',
    hh: 'အဓိက Ratio များ',
    rules: [
      ['Profitability / Liquidity', ['Gross margin = GP ÷ Sales × 100', 'Net margin = NP ÷ Sales × 100', 'Current ratio = CA ÷ CL', 'Quick ratio = (CA − Inventory) ÷ CL']],
      ['Efficiency', ['Inventory days = Inventory ÷ CoS × 365', 'Receivable days = Receivables ÷ Credit sales × 365', 'Payable days = Payables ÷ Credit purchases × 365', 'ROCE = PBIT ÷ Capital employed × 100']]
    ],
    et: 'ဥပမာ — Sales 20,000,000 · GP 6,000,000 · NP 2,000,000 · CA 5,000,000 (Inventory 2,000,000) · CL 2,500,000',
    steps: ['Gross margin = 6 ÷ 20 = 30%', 'Net margin = 2 ÷ 20 = 10%', 'Current ratio = 5 ÷ 2.5 = 2 : 1', 'Quick ratio = (5 − 2) ÷ 2.5 = 1.2 : 1'],
    table: [['Ratio', 'ယခုနှစ်', 'ယခင်နှစ်', 'အဓိပ္ပာယ်'], ['Gross margin', '30%', '33%', 'ဈေးလျှော့ရောင်း / ဝယ်ဈေးတက်'], ['Current ratio', '2 : 1', '1.6 : 1', 'ငွေလွယ်မှု ကောင်းလာ'], ['Receivable days', '45', '30', 'ဝယ်သူ ပေးတာ နှေးလာ']],
    check: 'Ratio တွက်ရုံ မလုံလောက် — ဘာလို့ ပြောင်းလဲ ရှင်းပြရမယ်',
    gl: [['Ratio', 'အချိုး'], ['Profitability', 'အမြတ်ရနိုင်စွမ်း'], ['Liquidity', 'ငွေလွယ်မှု'], ['Efficiency', 'ထိရောက်မှု'], ['ROCE', 'အရင်းအနှီးပေါ် အမြတ်နှုန်း'], ['Capital employed', 'သုံးထားသော အရင်း']],
    quiz: [
      ['CA 3,000,000၊ CL 2,000,000 — Current ratio?', ['0.67 : 1', '1.5 : 1', '5 : 1'], 1, '3 ÷ 2 = 1.5 : 1။', 'CA ÷ CL။'],
      ['Quick ratio မှာ ဘာကို ဖယ်လဲ?', ['Cash', 'Inventory', 'Receivables'], 1, 'Inventory က ငွေ ပြောင်းဖို့ အချိန်ကြာလို့ ဖယ်တယ်။', 'ငွေ အလျင်မြန်ဆုံး မပြောင်းနိုင်တာ ဘာလဲ။'],
      ['Receivable days 30 ကနေ 60 ဖြစ်ရင်?', ['ဝယ်သူ ငွေပေး နှေးလာ', 'ဝယ်သူ ငွေပေး မြန်လာ', 'စတော့ များလာ'], 0, 'ဝယ်သူဆီက ငွေရဖို့ ရက် ပိုကြာလာ — Credit control အားနည်း။', 'ရက်အရေ တိုးတာက ကောင်းလား ဆိုးလား။']
    ],
    take: ['Margin = အမြတ် ÷ Sales', 'Current CA÷CL၊ Quick (CA−Inv)÷CL', 'တွက်ပြီး ရှင်းပြ — ဘာကြောင့်']
  }),

  'l3-05': L({
    wh: 'Manufacturing account — ကုန်ထုတ်လုပ်တဲ့ လုပ်ငန်းရဲ့ ထုတ်လုပ်မှုကုန်ကျ',
    w: 'ကုန်သည်က ဝယ်ပြီး ပြန်ရောင်းတယ်။ ထုတ်လုပ်သူက ကုန်ကြမ်း (<b>Raw materials</b>) ကို လုပ်သား (<b>Direct labour</b>) နဲ့ ပြောင်းပြီး ကုန်ချော ထုတ်တယ်။ <b>Prime cost</b> = Direct materials + Direct labour + Direct expenses · <b>Production cost</b> = Prime cost + Factory overheads ± Work in progress ပြောင်းလဲမှု။',
    wx: 'PM 3D Print ဆိုင်က Filament (ကုန်ကြမ်း) + ပုံနှိပ်သူ လုပ်ခ + စက်ရဲ့ လျှပ်စစ်ခ၊ Depreciation (Overheads) = Keychain တစ်ခုရဲ့ ထုတ်လုပ်ကုန်ကျ။',
    yh: 'ကုန်ချော တစ်ခုရဲ့ ကုန်ကျ မှန်မှ ရောင်းဈေး မှန်',
    y: 'ထုတ်လုပ်မှု ကုန်ကျစရိတ် မသိရင် ဈေးနှုန်း သတ်မှတ်ရာ မှားပြီး အရှုံးပေါ်နိုင်တယ်။ Factory နဲ့ Office ကုန်ကျ ခွဲမှ ဘယ်နေရာ လျှော့ရမလဲ သိတယ်။',
    hh: 'Manufacturing account ဖွဲ့စည်းပုံ',
    rules: [
      ['Prime cost', ['Opening raw materials + Purchases − Closing = Materials consumed', '+ Direct labour', '+ Direct expenses (Royalties)']],
      ['Production cost', ['Prime cost', '+ Factory overheads (Factory rent, Indirect wages, Machine depreciation)', '+ Opening WIP − Closing WIP']]
    ],
    et: 'ဥပမာ',
    steps: ['Materials consumed = 500,000 + 3,000,000 − 700,000 = 2,800,000', 'Prime cost = 2,800,000 + Labour 2,000,000 = 4,800,000', '+ Factory overheads 1,500,000 = 6,300,000', '+ Opening WIP 300,000 − Closing WIP 400,000 = 6,200,000'],
    table: [['Manufacturing account', 'ငွေ'], ['Raw materials consumed', '2,800,000'], ['Direct labour', '2,000,000'], ['Prime cost', '4,800,000'], ['Factory overheads', '1,500,000'], ['WIP ပြောင်းလဲမှု (300 − 400)', '(100,000)'], ['Production cost of goods completed', '6,200,000']],
    check: 'Production cost က Income statement ရဲ့ Cost of sales ထဲ Purchases နေရာမှာ ဝင်တယ်',
    gl: [['Raw materials', 'ကုန်ကြမ်း'], ['Direct labour', 'တိုက်ရိုက်လုပ်ခ'], ['Prime cost', 'အခြေခံ ကုန်ကျ'], ['Factory overheads', 'စက်ရုံ အထွေထွေ ကုန်ကျ'], ['Work in progress', 'ထုတ်လုပ်ဆဲ ကုန်'], ['Finished goods', 'ကုန်ချော']],
    quiz: [
      ['Prime cost ထဲ ဘာ မပါလဲ?', ['Direct labour', 'Factory rent', 'Raw materials'], 1, 'Factory rent က Overhead — Prime cost ပြီးမှ ပေါင်း။', 'တိုက်ရိုက် (Direct) မဟုတ်တဲ့ ကုန်ကျ။'],
      ['Opening WIP 200,000၊ Closing 350,000 — Production cost ကို?', ['150,000 တိုး', '150,000 လျော့', 'မပြောင်း'], 1, 'Opening + − Closing − → 200 − 350 = −150 (ထောင်)။', 'Closing WIP က နောက်နှစ်ကို သယ်သွားလို့ နုတ်ရ။'],
      ['Office salaries ကို ဘယ်မှာ ပြလဲ?', ['Manufacturing account', 'Income statement', 'Prime cost'], 1, 'Office ကုန်ကျက ထုတ်လုပ်မှု မဟုတ် — Income statement Expense။', 'စက်ရုံ ကုန်ကျ နဲ့ ရုံး ကုန်ကျ ခွဲပါ။']
    ],
    take: ['Prime = Materials + Labour + Direct exp.', '+ Factory overheads ± WIP = Production cost', 'Office ကုန်ကျ → Income statement']
  }),

  'l3-06': L({
    wh: 'Accounting concepts — စာရင်းကိုင်တိုင်း လိုက်နာရတဲ့ အခြေခံ မူများ',
    w: 'ရှင်းတမ်းတွေကို ကမ္ဘာ့ နေရာတိုင်းမှာ နှိုင်းယှဉ်နိုင်အောင် မူတွေ ရှိတယ်။ <b>Going concern</b> — လုပ်ငန်း ဆက်လုပ်မယ်လို့ ယူဆ · <b>Accruals (Matching)</b> — သက်ဆိုင်ရာ ကာလ · <b>Prudence</b> — ဆုံးရှုံးမှုကို ကြို၊ အမြတ်ကို သေချာမှ · <b>Consistency</b> — နည်းလမ်း မပြောင်း · <b>Business entity</b> — ပိုင်ရှင်နဲ့ လုပ်ငန်း သီးခြား · <b>Materiality</b> · <b>Historical cost</b>။',
    wx: 'ပိုင်ရှင်က အိမ်သုံး TV ကို ဆိုင်ငွေနဲ့ ဝယ်ရင် ဆိုင်ရဲ့ Asset မဟုတ်၊ Drawings — Business entity concept။',
    yh: 'Level 3 Theory မေးခွန်း၊ လက်တွေ့ ဆုံးဖြတ်ချက် အခြေခံ',
    y: 'ချိန်ညှိမှုတိုင်း (Depreciation၊ Allowance၊ Accrual) ရဲ့ နောက်ကွယ်မှာ မူတစ်ခုခု ရှိတယ်။ မူကို နာမည်ပြောပြီး ရှင်းပြနိုင်ရင် အမှတ် ပြည့်ရတယ်။',
    hh: 'မူ နဲ့ ဥပမာ',
    rules: [
      ['', ['<b>Prudence</b> — Inventory ကို Cost / NRV နိမ့်တာနဲ့', '<b>Accruals</b> — ပေးရန်ကျန် မီးဖိုး', '<b>Consistency</b> — Depreciation နည်း နှစ်စဉ် တူ']],
      ['', ['<b>Business entity</b> — ပိုင်ရှင် ကိုယ်ပိုင် ကုန်ကျ = Drawings', '<b>Materiality</b> — ကျပ် 3,000 တန် ကတ်ကြေး = Expense', '<b>Going concern</b> — Asset ကို NBV နဲ့ ပြ']]
    ],
    et: 'ဥပမာ — Inventory တန်ဖိုး (Prudence)',
    steps: ['Laptop 10 လုံး Cost တစ်လုံး 500,000', 'Model ဟောင်း ဖြစ်လို့ ရောင်းဈေး 450,000၊ ရောင်းစရိတ် 20,000 → NRV 430,000', 'Cost 500,000 vs NRV 430,000 → နိမ့်တာ 430,000', 'Inventory = 10 × 430,000 = 4,300,000'],
    check: 'Cost နဲ့ NRV — နိမ့်တာကို ယူ (Prudence)',
    gl: [['Going concern', 'ဆက်လက်လည်ပတ်မူ'], ['Prudence', 'သတိကြီးမှုမူ'], ['Consistency', 'တစ်သမတ်တည်းမူ'], ['Business entity', 'လုပ်ငန်းသီးခြားမူ'], ['Materiality', 'အရေးပါမှုမူ'], ['NRV', 'အသားတင် ရောင်းရနိုင်တန်ဖိုး']],
    quiz: [
      ['Inventory ကို Cost နဲ့ NRV နိမ့်တာနဲ့ ပြတာ ဘာ မူလဲ?', ['Prudence', 'Consistency', 'Going concern'], 0, 'ဆုံးရှုံးမှုကို ကြိုမှတ်ခြင်း = Prudence။', 'အမြတ်ကို ပိုမပြ၊ ဆုံးရှုံးမှု ကြိုမှတ်။'],
      ['ကတ်ကြေး 3,000 ကျပ်ကို Non-current asset မလုပ်ဘဲ Expense လုပ်တာ?', ['Materiality', 'Accruals', 'Business entity'], 0, 'တန်ဖိုး သေးလို့ Depreciation လုပ်စရာ မလို — Materiality။', 'ပမာဏ သေးငယ်မှု ဆိုင်ရာ မူ။'],
      ['Depreciation နည်းလမ်းကို နှစ်တိုင်း ပြောင်းရင် ဘယ်မူ ချိုးဖောက်လဲ?', ['Consistency', 'Prudence', 'Historical cost'], 0, 'နှိုင်းယှဉ်နိုင်အောင် နည်းလမ်း မပြောင်းရ — Consistency။', 'တစ်သမတ်တည်း ဖြစ်ရမယ်။']
    ],
    take: ['Prudence — Cost/NRV နိမ့်', 'Business entity — ပိုင်ရှင် ≠ လုပ်ငန်း', 'မူ နာမည် + ဥပမာ နဲ့ ဖြေ']
  }),

  'l3-07': L({
    wh: 'Departmental accounts — ဌာနတစ်ခုစီရဲ့ အမြတ်ကို ခွဲတွက်',
    w: 'လုပ်ငန်းမှာ ဌာနများ (Laptop ရောင်း၊ ပြင်ဆင်ရေး၊ သင်တန်း) ရှိရင် ဌာနတစ်ခုစီ အမြတ်ရလား ခွဲသိဖို့ ကုန်ကျစရိတ်ကို ဌာနတွေဆီ ခွဲဝေရတယ်။ တိုက်ရိုက်ကုန်ကျ (<b>Direct</b>) ကို ဌာနဆီ တန်း၊ အတူသုံး ကုန်ကျ (<b>Indirect / Shared</b>) ကို သင့်တော်တဲ့ <b>Basis</b> နဲ့ ခွဲ — ဆိုင်ခ → ဧရိယာ၊ ဝန်ထမ်းစရိတ် → လူအရေ၊ ကြော်ငြာ → Sales။',
    wx: 'PM ဆိုင်ရဲ့ လစဉ် ဆိုင်ခ 1,000,000 ကို Laptop ရောင်းတဲ့နေရာ 60%၊ ပြင်ဆင်ရေးခန်း 40% ဧရိယာ ယူထားလို့ 600,000 / 400,000 ခွဲ။',
    yh: 'ဘယ်ဌာန ဆက်ထား၊ ဘယ်ဌာန ပြင်ရမလဲ ဆုံးဖြတ်',
    y: 'စုစုပေါင်း အမြတ် ရနေပေမဲ့ ဌာနတစ်ခု အရှုံးပေါ်နေတာ ဖုံးကွယ်နေနိုင်တယ်။ ဒါပေမဲ့ အရှုံးပေါ်တဲ့ ဌာန ပိတ်ရင် Shared cost က ကျန်ဌာနတွေဆီ ပြောင်းသွားမယ် ဆိုတာ သတိပြုရမယ် (<b>Contribution</b>)။',
    hh: 'ခွဲဝေ Basis',
    rules: [
      ['Basis', ['Rent, Rates → <b>Floor area</b>', 'Canteen, HR → <b>Staff numbers</b>', 'Advertising → <b>Sales</b>', 'Insurance of equipment → <b>Equipment value</b>']],
      ['Contribution', ['Sales − Direct costs = <b>Contribution</b>', 'Contribution အပေါင်း ဖြစ်ရင် ဌာနက Shared cost ကို ကူထမ်း', 'ပိတ်ဖို့ ဆုံးဖြတ်ရာ Contribution ကို ကြည့်']]
    ],
    et: 'ဥပမာ — Rent 1,200,000 · ဧရိယာ Sales 600 ft² / Repair 300 ft² / Training 300 ft²',
    steps: ['စုစုပေါင်း ဧရိယာ 1,200 ft²', 'Sales = 1,200,000 × 600/1,200 = 600,000', 'Repair = 1,200,000 × 300/1,200 = 300,000', 'Training = 300,000'],
    table: [['', 'Sales', 'Repair', 'Training'], ['Revenue', '8,000,000', '2,500,000', '1,500,000'], ['Direct costs', '(6,400,000)', '(1,200,000)', '(1,300,000)'], ['Contribution', '1,600,000', '1,300,000', '200,000'], ['Rent (area)', '(600,000)', '(300,000)', '(300,000)'], ['Profit / (Loss)', '1,000,000', '1,000,000', '(100,000)']],
    check: 'Training က အရှုံးပြပေမဲ့ Contribution 200,000 အပေါင်း — ပိတ်ရင် လုပ်ငန်း တစ်ခုလုံး အမြတ် 200,000 လျော့မယ်',
    gl: [['Department', 'ဌာန'], ['Direct cost', 'တိုက်ရိုက်ကုန်ကျ'], ['Indirect cost', 'သွယ်ဝိုက်ကုန်ကျ'], ['Apportionment', 'ခွဲဝေခြင်း'], ['Basis', 'ခွဲဝေမူ'], ['Contribution', 'အမြတ်ထည့်ဝင်မှု']],
    quiz: [
      ['ဆိုင်ခကို ဌာနတွေဆီ ဘာ Basis နဲ့ ခွဲသင့်လဲ?', ['Floor area', 'Sales', 'Staff numbers'], 0, 'နေရာ ယူထားတဲ့ ဧရိယာအလိုက်။', 'ဆိုင်ခက နေရာနဲ့ ဆက်စပ်တယ်။'],
      ['Advertising 900,000၊ Sales A 6M / B 3M — A ဝေစု?', ['300,000', '450,000', '600,000'], 2, '900,000 × 6/9 = 600,000။', 'Sales အချိုး 6 : 3။'],
      ['ဌာနတစ်ခု Loss ပြပေမဲ့ Contribution အပေါင်း — ပိတ်သင့်လား?', ['ချက်ချင်း ပိတ်', 'ပိတ်ရင် စုစုပေါင်းအမြတ် လျော့နိုင်', 'Contribution မသက်ဆိုင်'], 1, 'Shared cost က ပိတ်လည်း ကျန်နေလို့ Contribution ဆုံးရှုံးမယ်။', 'ပိတ်လိုက်ရင် Rent က ပျောက်သွားမလား။']
    ],
    take: ['Direct → ဌာနဆီ တန်း၊ Shared → Basis နဲ့ ခွဲ', 'Rent ဧရိယာ၊ ကြော်ငြာ Sales', 'ပိတ်မလား — Contribution ကို ကြည့်']
  }),

  'l3-08': L({
    wh: 'စာမေးပွဲ နည်းဗျူဟာ — သိတာကို အမှတ်ဖြစ်အောင် ပြောင်း',
    w: 'LCCI စာမေးပွဲမှာ အချိန် စီမံမှုနဲ့ <b>Working</b> ပြတာ အရေးကြီးတယ်။ အဖြေ မှားလည်း Working မှန်ရင် အမှတ် တစ်စိတ်တစ်ပိုင်း (<b>Method marks</b>) ရတယ်။ ရှင်းတမ်းတွေကို ခေါင်းစဉ် (ကုမ္ပဏီအမည်၊ ရှင်းတမ်းအမည်၊ ရက်စွဲ/ကာလ) အပြည့်နဲ့ ရေးရမယ်။',
    wx: 'ဘောလုံးပွဲမှာ ကစားသမား ကောင်းရုံ မလုံလောက်၊ မိနစ် ၉၀ ခွဲပြီး ကစားရသလို — စာမေးပွဲမှာ အမှတ်တစ်မှတ်ကို ၁.၈ မိနစ် လောက်ပဲ ရှိတယ်။',
    yh: 'လေ့ကျင့်ခဲ့တာ အလဟဿ မဖြစ်အောင်',
    y: 'ကျောင်းသား အများစု အချိန်မလောက်လို့ မေးခွန်း နောက်ဆုံးတွေ မဖြေနိုင်ဘဲ ကျတယ်။ Past paper ကို အချိန်မှတ်ပြီး လေ့ကျင့်တာက အထိရောက်ဆုံး နည်းပါ။',
    hh: 'စာမေးပွဲ ခန်းမထဲ',
    rules: [
      ['အချိန်', ['ပထမ ၅ မိနစ် — မေးခွန်းအားလုံး ဖတ်', 'အမှတ် × 1.8 မိနစ် = မေးခွန်း တစ်ခုရဲ့ အချိန်', 'အလွယ်ဆုံး မေးခွန်းကို အရင် ဖြေ']],
      ['အမှတ်ရ', ['Working ကို သီးသန့် ရှင်းရှင်း ပြ', 'ခေါင်းစဉ် — Name, Statement, Date', 'Theory မေးခွန်း — Point + ရှင်းပြ + ဥပမာ']]
    ],
    et: 'ဥပမာ — ၃ နာရီ စာမေးပွဲ (၁၀၀ မှတ်) အချိန်ခွဲ',
    steps: ['Q1 Financial statements (30 မှတ်) → 54 မိနစ်', 'Q2 Adjustments (20) → 36 မိနစ်', 'Q3 Ratios + Comment (25) → 45 မိနစ်', 'Q4 Theory (25) → 45 မိနစ် · ကျန် ~0 မိနစ် — အချိန်ကျော်ရင် ရပ်ပြီး ဆက်'],
    table: [['ရက်သတ္တပတ်', 'လုပ်ရန်'], ['စာမေးပွဲ မတိုင်ခင် ၈ ပတ်', 'Topic တစ်ခုချင်း ပြန်နွှေး'], ['၄ ပတ်', 'Past paper တစ်ပတ် ၂ စုံ (အချိန်မှတ်)'], ['၁ ပတ်', 'အမှားများတဲ့ Topic ပြန်လုပ်'], ['ရှေ့ရက်', 'Formula / Ratio စာရင်း ပြန်ကြည့်၊ အိပ်ရေး ဝ']],
    check: 'Past paper ကို Mark scheme နဲ့ ကိုယ်တိုင် အမှတ်ပေးပါ — Examiner ဘာလိုချင်လဲ သိလာမယ်',
    gl: [['Past paper', 'ယခင်နှစ် မေးခွန်း'], ['Mark scheme', 'အမှတ်ပေးလမ်းညွှန်'], ['Working', 'တွက်ချက်ပုံ'], ['Method marks', 'နည်းလမ်းမှန် အမှတ်'], ['Time allocation', 'အချိန်ခွဲဝေ'], ['Examiner report', 'စစ်ဆေးသူ အစီရင်ခံစာ']],
    quiz: [
      ['၃ နာရီ၊ ၁၀၀ မှတ် — ၂၀ မှတ် မေးခွန်းကို ဘယ်လောက် အချိန်ပေးမလဲ?', ['20 မိနစ်', '36 မိနစ်', '60 မိနစ်'], 1, '180 ÷ 100 = 1.8 မိနစ် × 20 = 36 မိနစ်။', 'တစ်မှတ်ကို 1.8 မိနစ်။'],
      ['အဖြေ နောက်ဆုံး မှားပေမဲ့ Working မှန်ရင်?', ['အမှတ် ၀', 'Method marks ရ', 'အမှတ် အပြည့်'], 1, 'နည်းလမ်း မှန်ရင် အမှတ် တစ်စိတ်တစ်ပိုင်း ရတယ်။', 'Examiner က တွက်ပုံကိုပါ ကြည့်တယ်။'],
      ['Theory မေးခွန်း ဖြေနည်း အကောင်းဆုံး?', ['Point တွေ စာရင်းပဲ', 'Point + ရှင်းပြ + ဥပမာ', 'စာရှည်ရှည် တစ်ပိုဒ်'], 1, 'Point တစ်ခုစီကို ရှင်းပြပြီး ဥပမာ ပေးရင် အမှတ်ပြည့်ရ။', 'Point သက်သက်ဆိုရင် အမှတ် တစ်ဝက်ပဲ ရတတ်တယ်။']
    ],
    take: ['အမှတ် × 1.8 မိနစ်', 'Working + ခေါင်းစဉ် အပြည့်', 'Past paper အချိန်မှတ် + Mark scheme']
  })
};
