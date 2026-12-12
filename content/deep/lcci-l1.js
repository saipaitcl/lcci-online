// LCCI Level 1 — detailed sections, extra examples, common mistakes, practice, extra quiz
const D = require('./_D');

module.exports = {
  'l1-01': D({
    deep: [
      ['Assets — လုပ်ငန်း ပိုင်ဆိုင်တာ', 'လုပ်ငန်းမှာ ရှိပြီး အနာဂတ်မှာ အကျိုးပေးမယ့် အရာအားလုံးကို <b>Assets</b> လို့ခေါ်တယ်။ ရေရှည်သုံးမယ့် ပစ္စည်း (ဆိုင်ခန်း ပရိဘောဂ၊ ကွန်ပျူတာ၊ ကား) ကို <b>Non-current assets</b>၊ တစ်နှစ်အတွင်း ငွေဖြစ်သွားမယ့်အရာ (ရောင်းရန် ကုန်ပစ္စည်း Inventory၊ ဝယ်သူဆီက ရရန်ငွေ Receivables၊ ဘဏ်ငွေ၊ လက်ထဲငွေ) ကို <b>Current assets</b> လို့ ခွဲတယ်။'],
      ['Liabilities — လုပ်ငန်း ပေးရန်ကြွေး', 'တခြားသူကို ပြန်ပေးရမယ့် ငွေကို <b>Liabilities</b> လို့ခေါ်တယ်။ ပစ္စည်းကို အကြွေးဝယ်ထားလို့ ရောင်းသူကို ပေးရမယ့်ငွေ (<b>Payables</b>)၊ ဘဏ်ချေးငွေ (<b>Loan</b>) တို့ ဖြစ်တယ်။ တစ်နှစ်အတွင်း ပေးရမယ့်ဟာ Current liabilities၊ တစ်နှစ်ကျော်မှ ပေးရမယ့်ဟာ Non-current liabilities။'],
      ['Capital — ပိုင်ရှင်ရဲ့ ငွေ', 'ပိုင်ရှင်က လုပ်ငန်းထဲ ထည့်ထားတဲ့ ငွေ နဲ့ လုပ်ငန်းက ရှာထားတဲ့ အမြတ်ကို <b>Capital</b> လို့ခေါ်တယ်။ Book-keeping မှာ ပိုင်ရှင်နဲ့ လုပ်ငန်းကို <b>သီးခြား</b> လူနှစ်ယောက်လို ကြည့်တယ် (Business entity concept)။ ဒါကြောင့် Capital က လုပ်ငန်းက ပိုင်ရှင်ကို «ပြန်ပေးရမယ့်» ငွေလို့ မြင်ရတယ်။ <b>Assets = Liabilities + Capital</b> က ဘယ်အချိန်မှာမဆို ညီနေရမယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ငွေလွှဲမှု ၄ ခုအပြီး ညီမျှခြင်း', steps: [
        'ပိုင်ရှင် ငွေသား 3,000,000 ထည့်ပြီး စ → Cash +3,000,000 · Capital +3,000,000',
        'ပရိဘောဂ 800,000 ကို ငွေသားနဲ့ ဝယ် → Furniture +800,000 · Cash −800,000 (Assets ချင်း ပြောင်းရုံ)',
        'ကုန်ပစ္စည်း 1,200,000 ကို အကြွေးဝယ် → Inventory +1,200,000 · Payables +1,200,000',
        'ရောင်းသူကို 500,000 ပြန်ပေး → Cash −500,000 · Payables −500,000'],
        table: [['', 'Assets', '= Liabilities', '+ Capital'], ['၁', '3,000,000', '0', '3,000,000'], ['၂', '3,000,000', '0', '3,000,000'], ['၃', '4,200,000', '1,200,000', '3,000,000'], ['၄', '3,700,000', '700,000', '3,000,000']],
        check: 'နောက်ဆုံး — Cash 1,700,000 + Furniture 800,000 + Inventory 1,200,000 = 3,700,000 = 700,000 + 3,000,000' },
      { t: 'ဥပမာ ၃ — အမြတ်က Capital ကို တိုးစေတယ်', steps: [
        'Cost 300,000 ရှိတဲ့ ကုန်ပစ္စည်းကို ငွေသား 450,000 နဲ့ ရောင်း',
        'Inventory −300,000 · Cash +450,000 → Assets +150,000',
        'အမြတ် 150,000 က ပိုင်ရှင်ရဲ့ ငွေ → Capital +150,000'],
        check: 'Assets +150,000 = Capital +150,000 — ညီမျှခြင်း ညီနေဆဲ' }
    ],
    err: [
      ['ပိုင်ရှင် ထည့်တဲ့ငွေကို <b>Liability</b> လို့ ထင်တာ', 'ပိုင်ရှင် ငွေက <b>Capital</b> — ကြွေးမြီ မဟုတ်ပါ။ ဘဏ်/ရောင်းသူကို ပေးရမှ Liability'],
      ['ပစ္စည်းကို ငွေသားနဲ့ ဝယ်ရင် Assets စုစုပေါင်း <b>တိုးတယ်</b> ထင်တာ', 'Asset တစ်ခု တိုးပြီး Cash (Asset) တစ်ခု လျော့လို့ <b>စုစုပေါင်း မပြောင်း</b>'],
      ['ပိုင်ရှင် အိမ်သုံး ပစ္စည်းကို လုပ်ငန်း Asset ထဲ ထည့်တာ', 'Business entity — ပိုင်ရှင် ကိုယ်ပိုင်ပစ္စည်းကို လုပ်ငန်းစာရင်းထဲ မထည့်ရ']
    ],
    prac: [
      ['Assets 5,600,000၊ Liabilities 1,900,000 — Capital ဘယ်လောက်လဲ?', 'Capital = 5,600,000 − 1,900,000 = <b>3,700,000</b>'],
      ['ဘဏ်ကနေ 1,000,000 ချေးပြီး Laptop 1,000,000 ဝယ်တယ်။ Assets၊ Liabilities ဘယ်လို ပြောင်းလဲ?', 'ချေးချိန် — Cash +1,000,000 · Loan +1,000,000။ ဝယ်ချိန် — Laptop +1,000,000 · Cash −1,000,000။ နောက်ဆုံး — <b>Assets +1,000,000 · Liabilities +1,000,000</b> · Capital မပြောင်း'],
      ['အောက်ပါတို့ကို Asset / Liability / Capital ခွဲပါ — ဆိုင်ခန်း ပရိဘောဂ၊ ဝယ်သူဆီက ရရန်ငွေ၊ ရောင်းသူကို ပေးရန်ငွေ၊ ပိုင်ရှင် ထည့်ငွေ', 'ပရိဘောဂ — <b>Asset</b> · ရရန်ငွေ (Receivables) — <b>Asset</b> · ပေးရန်ငွေ (Payables) — <b>Liability</b> · ပိုင်ရှင် ထည့်ငွေ — <b>Capital</b>']
    ],
    quiz: [
      ['ကုန်ပစ္စည်းကို အကြွေးဝယ်ရင် ဘာဖြစ်မလဲ?', ['Assets ↑ Liabilities ↑', 'Assets ↑ Capital ↑', 'Assets ↓ Liabilities ↓'], 0, 'Inventory (Asset) တိုး၊ Payables (Liability) တိုး။', 'အကြွေးဝယ်ရင် ပေးရန်ကြွေး ဖြစ်တယ်။'],
      ['အမြတ် ရရင် ညီမျှခြင်းမှာ ဘယ်ဟာ တိုးလဲ?', ['Liabilities', 'Capital', 'ဘာမှ မပြောင်း'], 1, 'အမြတ်က ပိုင်ရှင်ရဲ့ ငွေ — Capital တိုး။', 'အမြတ်က ဘယ်သူ့ ပိုင်လဲ စဉ်းစားပါ။'],
      ['ဝယ်သူဆီက ရရန်ငွေ (Receivables) က ဘာလဲ?', ['Liability', 'Asset', 'Capital'], 1, 'ရဖို့ရှိတဲ့ ငွေ — Asset။', 'နောက်မှ ငွေဝင်လာမယ် — အကျိုးရှိတယ်။'],
      ['Assets 4,000,000 · Capital 2,800,000 — Liabilities?', ['1,200,000', '6,800,000', '2,800,000'], 0, '4,000,000 − 2,800,000 = 1,200,000။', 'L = A − C။']
    ]
  }),

  'l1-02': D({
    deep: [
      ['Invoice ပေါ်မှာ ဘာတွေ ပါရမလဲ', 'Invoice တစ်စောင်မှာ — ရောင်းသူ အမည်/လိပ်စာ၊ <b>Invoice နံပါတ်</b> (အစဉ်လိုက်)၊ ရက်စွဲ၊ ဝယ်သူ အမည်၊ ပစ္စည်း အမည်/အရေအတွက်/ဈေး၊ <b>Trade discount</b>၊ စုစုပေါင်း၊ ငွေချေရမယ့် စည်းကမ်း (ဥပမာ "30 ရက်အတွင်း ချေပါ၊ 10 ရက်အတွင်း ချေရင် 2% လျှော့")။ နံပါတ် အစဉ်လိုက် ရှိမှ ပျောက်တဲ့ Invoice ကို သိနိုင်တယ်။'],
      ['Credit note နဲ့ Debit note ကွာခြားချက်', '<b>Credit note</b> ကို <b>ရောင်းသူ</b>က ထုတ်ပေးတယ် — ဝယ်သူရဲ့ ကြွေးကို လျှော့ပေးတဲ့ စာရွက် (ပစ္စည်း ပြန်ပို့၊ ဈေးလျှော့၊ Invoice ဈေး ပိုတွက်မိ)။ <b>Debit note</b> ကို <b>ဝယ်သူ</b>က ရောင်းသူဆီ ပို့ပြီး "Credit note ထုတ်ပေးပါ" လို့ တောင်းဆိုတာ။ စာရင်းမှာ Credit note ကိုပဲ မှတ်လေ့ရှိတယ်။'],
      ['Statement of account', 'လကုန်မှာ ရောင်းသူက ဝယ်သူကို ပို့တဲ့ ရှင်းတမ်း — လဆန်း ကြွေးကျန် + Invoice များ − Credit note များ − ငွေလက်ခံ = လကုန် ကြွေးကျန်။ ဝယ်သူက ကိုယ့်စာအုပ်နဲ့ တိုက်စစ်ပြီး မကိုက်ရင် ချက်ချင်း ပြောရတယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Trade discount + Cash discount နှစ်ခုလုံး', steps: [
        'စာရင်းဈေး 2,000,000 · Trade discount 10% → Invoice 1,800,000',
        'စည်းကမ်း — 10 ရက်အတွင်း ချေရင် Cash discount 2%',
        'ဝယ်သူ 7 ရက်မြောက်မှာ ချေ → Discount = 1,800,000 × 2% = 36,000',
        'ပေးရမယ့်ငွေ = 1,800,000 − 36,000 = 1,764,000'],
        check: 'Cash discount ကို Invoice ပမာဏ (Trade discount နုတ်ပြီးသား) ပေါ်မှာပဲ တွက်' },
      { t: 'ဥပမာ ၃ — Statement of account', steps: ['လဆန်း ကြွေးကျန် 400,000', 'Invoice 2 စောင် — 650,000 + 300,000', 'Credit note — 50,000 · ငွေလက်ခံ — 700,000'],
        table: [['', 'ငွေ'], ['Balance b/f', '400,000'], ['+ Invoices', '950,000'], ['− Credit note', '(50,000)'], ['− Payment', '(700,000)'], ['Balance c/f', '600,000']],
        check: '400 + 950 − 50 − 700 = 600 (ထောင်)' }
    ],
    err: [
      ['Trade discount ကို Discount account ထဲ သီးသန့် မှတ်တာ', 'Trade discount ကို <b>မမှတ်ပါ</b> — Invoice ပေါ် နုတ်ပြီးသား ပမာဏကိုပဲ မှတ်'],
      ['Cash discount ကို စာရင်းဈေး ပေါ်မှာ တွက်တာ', 'Cash discount ကို <b>Trade discount နုတ်ပြီးသား</b> Invoice ပမာဏပေါ်မှာ တွက်'],
      ['Credit note ကို ဝယ်သူက ထုတ်တယ် ထင်တာ', 'Credit note ကို <b>ရောင်းသူ</b> ထုတ်တယ် · ဝယ်သူက Debit note ပို့တယ်']
    ],
    prac: [
      ['စာရင်းဈေး 600,000၊ Trade discount 15% — Invoice ပမာဏ?', '600,000 × 15% = 90,000 → Invoice = <b>510,000</b>'],
      ['Invoice 900,000၊ 14 ရက်အတွင်း ချေရင် Cash discount 3%။ 10 ရက်မြောက် ချေရင် ပေးရမယ့်ငွေ?', 'Discount = 27,000 → ပေးရမည် <b>873,000</b>'],
      ['လဆန်း 250,000 · Invoice 480,000 · Credit note 30,000 · ငွေလက်ခံ 400,000 — လကုန် ကြွေးကျန်?', '250 + 480 − 30 − 400 = <b>300,000</b>']
    ],
    quiz: [
      ['Invoice 1,000,000၊ Cash discount 2% — အချိန်မီ ချေရင် ပေးရမယ့်ငွေ?', ['980,000', '1,000,000', '1,020,000'], 0, '1,000,000 − 20,000 = 980,000။', '2% ကို နုတ်ပါ။'],
      ['ဝယ်သူက ပစ္စည်း ပြန်ပို့ကြောင်း ရောင်းသူကို အကြောင်းကြားတဲ့ စာ?', ['Credit note', 'Debit note', 'Receipt'], 1, 'ဝယ်သူက Debit note ပို့တယ်၊ ရောင်းသူက Credit note ပြန်ထုတ်တယ်။', 'ဝယ်သူ ဘက်က စာရွက်ပါ။'],
      ['Statement of account ကို ဘယ်အချိန် ပို့လေ့ရှိလဲ?', ['ရောင်းတိုင်း', 'လကုန်', 'နှစ်ကုန်မှ'], 1, 'လကုန် ကြွေးကျန် ရှင်းတမ်းပါ။', 'တစ်လစာ စုပြီး ပြတယ်။']
    ]
  }),

  'l1-03': D({
    deep: [
      ['Day book တစ်ခုစီ ပုံစံ', 'Day book တိုင်းမှာ ကော်လံ — <b>ရက်စွဲ၊ အမည် (ဝယ်သူ/ရောင်းသူ)၊ စာရွက်နံပါတ် (Invoice/Credit note No.)၊ Folio (Ledger စာမျက်နှာ)၊ ပမာဏ</b> ပါတယ်။ လကုန်မှာ ပမာဏ ကော်လံကို ပေါင်းပြီး စုစုပေါင်းကို Ledger သို့ ပို့တယ်။'],
      ['Ledger ၃ မျိုး', '<b>Sales ledger</b> — ဝယ်သူ တစ်ယောက်ချင်း Account · <b>Purchases ledger</b> — ရောင်းသူ တစ်ယောက်ချင်း Account · <b>General ledger (Nominal ledger)</b> — Sales, Purchases, Returns, Rent, Capital စတဲ့ ကျန် Account အားလုံး။ Day book က လူ တစ်ယောက်ချင်းကို Sales/Purchases ledger သို့၊ စုစုပေါင်းကို General ledger သို့ ပို့တယ်။'],
      ['General journal ပုံစံ', 'Journal entry တစ်ခုမှာ — ရက်စွဲ၊ <b>Debit Account</b> (အရင်ရေး)၊ <b>Credit Account</b> (အောက်တစ်ကြောင်း၊ နည်းနည်း ဝင်ရေး)၊ ပမာဏ၊ <b>Narration</b> (ဘာကြောင့်လဲ ရှင်းပြချက် တိုတို)။ Opening entries၊ Non-current asset အကြွေးဝယ်၊ အမှားပြင်၊ Irrecoverable debt ဖျက် စတာတွေကို Journal မှာ မှတ်တယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Purchases day book နဲ့ Posting', steps: [
        '3 Dec — ABC Trading ဆီက ကုန်ပစ္စည်း 700,000 အကြွေးဝယ်', '15 Dec — XYZ Co ဆီက 450,000 အကြွေးဝယ်',
        'ABC Trading A/c Cr 700,000 · XYZ Co A/c Cr 450,000 (Purchases ledger)', 'လကုန် — Purchases A/c Dr 1,150,000 (General ledger)'],
        tAccounts: [{ name: 'Purchases', dr: ['Creditors 1,150,000'], cr: [] }, { name: 'ABC Trading', dr: [], cr: ['Purchases 700,000'] }, { name: 'XYZ Co', dr: [], cr: ['Purchases 450,000'] }],
        check: 'Dr 1,150,000 = Cr 700,000 + 450,000' },
      { t: 'ဥပမာ ၃ — Journal entry (Non-current asset အကြွေးဝယ်)', steps: [
        '20 Dec — Office Equipment 1,500,000 ကို Myanmar Tech ဆီက အကြွေးဝယ်'],
        table: [['ရက်', 'Account', 'Dr', 'Cr'], ['20 Dec', 'Office equipment', '1,500,000', ''], ['', '  Myanmar Tech', '', '1,500,000'], ['', 'ရုံးသုံး ပစ္စည်း အကြွေးဝယ်ခြင်း', '', '']],
        check: 'Purchases day book မှာ မမှတ် — ပြန်ရောင်းဖို့ မဟုတ်လို့' }
    ],
    err: [
      ['Sales day book ထဲ <b>ငွေသားရောင်း</b>ကိုပါ ထည့်တာ', 'Sales day book က <b>အကြွေးရောင်း</b>သာ — ငွေသားရောင်းက Cash book'],
      ['Invoice တစ်စောင်ချင်းကို Sales A/c ထဲ ပို့တာ', 'Sales A/c ကို <b>လကုန် စုစုပေါင်း</b> တစ်ကြိမ်ပဲ ပို့'],
      ['Office equipment အကြွေးဝယ်ကို Purchases day book ထဲ ထည့်တာ', '<b>General journal</b> — Purchases က ပြန်ရောင်းမယ့် ကုန်ပစ္စည်းအတွက်သာ']
    ],
    prac: [
      ['Sales day book — Ko Min 320,000 · Ma Hla 180,000 · Ko Min 150,000။ Ko Min A/c balance နဲ့ Sales A/c ပို့ငွေ?', 'Ko Min Dr = 320,000 + 150,000 = <b>470,000</b> · Sales Cr = <b>650,000</b>'],
      ['ဒီငွေလွှဲမှုတွေ ဘယ် Book of prime entry လဲ — (က) ကုန်ပစ္စည်း အကြွေးဝယ် (ခ) ဝယ်သူ ပြန်ပို့ (ဂ) ငွေသားနဲ့ ဆိုင်ခ ပေး (ဃ) ကား အကြွေးဝယ်', '(က) <b>Purchases DB</b> (ခ) <b>Sales returns DB</b> (ဂ) <b>Cash book</b> (ဃ) <b>General journal</b>'],
      ['Ma Su ကို ပို့ထားတဲ့ ပစ္စည်း 40,000 ပြန်ပို့တယ်။ Ledger entry?', 'Sales returns A/c <b>Dr 40,000</b> · Ma Su A/c <b>Cr 40,000</b>']
    ],
    quiz: [
      ['Purchases day book စုစုပေါင်းကို ဘယ်မှာ Debit ပို့လဲ?', ['Purchases A/c', 'Creditor A/c', 'Cash book'], 0, 'Purchases (Expense) တိုး — Debit။', 'ရောင်းသူ တစ်ယောက်ချင်းက Credit ဘက်မှာ။'],
      ['Narration ဆိုတာ?', ['ပမာဏ', 'Entry ရဲ့ ရှင်းပြချက် တိုတို', 'Folio နံပါတ်'], 1, 'ဘာကြောင့် မှတ်လဲ ရှင်းပြချက်။', 'Journal entry အောက်က စာသားလေး။'],
      ['ဝယ်သူ တစ်ယောက်ချင်း Account တွေ ဘယ် Ledger ထဲ ရှိလဲ?', ['Sales ledger', 'Purchases ledger', 'General ledger'], 0, 'ဝယ်သူ = Sales ledger။', 'ရောင်းတဲ့ ဘက်က ဝယ်သူတွေ။']
    ]
  }),

  'l1-04': D({
    deep: [
      ['DEAD CLIC — မှတ်ရလွယ်တဲ့ နည်း', '<b>DEAD</b> = <b>D</b>ebit တိုးရင် — <b>E</b>xpenses, <b>A</b>ssets, <b>D</b>rawings။ <b>CLIC</b> = <b>C</b>redit တိုးရင် — <b>L</b>iabilities, <b>I</b>ncome, <b>C</b>apital။ လျော့ရင် ပြောင်းပြန်ဘက်။ ဥပမာ Cash (Asset) တိုး = Debit၊ Cash လျော့ = Credit။'],
      ['ငွေလွှဲမှု တစ်ခုကို ခွဲခြမ်းနည်း ၃ မေးခွန်း', '(၁) ဘယ် Account ၂ ခု ထိလဲ? (၂) တစ်ခုစီက ဘာအမျိုးအစားလဲ (A / L / C / I / E / D)? (၃) တိုးလား လျော့လား? — ဒီ ၃ ခု ဖြေပြီးရင် DEAD CLIC နဲ့ Debit/Credit ချက်ချင်း သိတယ်။'],
      ['T-account ကို Balance ထုတ်နည်း', 'ဘက်နှစ်ဘက် ပေါင်း → ကြီးတဲ့ဘက်က ပမာဏကို နှစ်ဘက်လုံး စုစုပေါင်းအဖြစ် ရေး → သေးတဲ့ဘက်မှာ ကွာခြားချက်ကို <b>Balance c/d</b> အဖြစ် ထည့် → နောက်လ အစမှာ ပြောင်းပြန်ဘက်မှာ <b>Balance b/d</b>။ Debit balance ကျန်ရင် Asset/Expense၊ Credit balance ကျန်ရင် Liability/Income/Capital။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ငွေလွှဲမှု ၄ ခု Dr/Cr ခွဲခြင်း', steps: ['ပိုင်ရှင် ငွေသား 1,000,000 ထည့်', 'ကုန်ပစ္စည်း 300,000 အကြွေးဝယ် (Ko Aung)', 'ငွေသားရောင်း 250,000', 'ဝန်ထမ်းလစာ 120,000 ငွေသားနဲ့ ပေး'],
        table: [['#', 'Debit', 'Credit', 'ပမာဏ'], ['၁', 'Cash (A↑)', 'Capital (C↑)', '1,000,000'], ['၂', 'Purchases (E↑)', 'Ko Aung (L↑)', '300,000'], ['၃', 'Cash (A↑)', 'Sales (I↑)', '250,000'], ['၄', 'Wages (E↑)', 'Cash (A↓)', '120,000']],
        check: 'Entry တိုင်း Dr = Cr' },
      { t: 'ဥပမာ ၃ — Cash account Balance ထုတ်ခြင်း', steps: ['Dr ဘက် — 1,000,000 + 250,000 = 1,250,000', 'Cr ဘက် — 120,000', 'Balance c/d = 1,130,000 (Cr ဘက်မှာ ထည့်)'],
        tAccounts: [{ name: 'Cash', dr: ['Capital 1,000,000', 'Sales 250,000'], cr: ['Wages 120,000', 'Bal c/d 1,130,000'] }],
        check: 'Dr 1,250,000 = Cr 1,250,000 · နောက်လ Bal b/d 1,130,000 (Dr)' }
    ],
    err: [
      ['Sales ကို Debit မှတ်တာ', 'Sales = Income → တိုးရင် <b>Credit</b> (CLIC)'],
      ['Drawings ကို Capital ထဲ Credit မှတ်တာ', 'Drawings = <b>Debit</b> (DEAD) · Capital ကို လျော့စေတယ်'],
      ['ငွေသားနဲ့ ဝယ်တဲ့ Purchases ကို Creditor ထဲ မှတ်တာ', 'ငွေသားဆိုရင် Credit က <b>Cash</b> · အကြွေးဆိုမှ Creditor']
    ],
    prac: [
      ['ဆိုင်က ငွေသား 60,000 နဲ့ ဆိုင်ခ ပေးတယ်။ Dr / Cr?', 'Dr <b>Rent</b> 60,000 · Cr <b>Cash</b> 60,000'],
      ['ဝယ်သူ Ma Thida ဆီကို ကုန်ပစ္စည်း 210,000 အကြွေးရောင်းတယ်။ Dr / Cr?', 'Dr <b>Ma Thida</b> 210,000 · Cr <b>Sales</b> 210,000'],
      ['Bank A/c — Dr: 500,000, 320,000 · Cr: 150,000, 90,000။ Balance c/d?', 'Dr 820,000 − Cr 240,000 = <b>580,000</b> (Debit balance)']
    ],
    quiz: [
      ['DEAD ထဲမှာ ဘာ မပါလဲ?', ['Drawings', 'Expenses', 'Income'], 2, 'Income က CLIC ထဲမှာ — Credit။', 'D-E-A-D ကို ပြန်စဉ်ပါ။'],
      ['ဘဏ်ချေးငွေ 2,000,000 ဘဏ်ထဲ ဝင်တယ်။ Credit?', ['Bank', 'Loan', 'Capital'], 1, 'Loan (Liability) တိုး — Credit။', 'ကြွေးမြီ တိုးတာ ဘယ်ဘက်လဲ။'],
      ['Debit balance ကျန်တဲ့ Account က များသောအားဖြင့်?', ['Asset / Expense', 'Liability / Income', 'Capital'], 0, 'DEAD Accounts တွေက Debit balance။', 'DEAD = Debit။'],
      ['ပိုင်ရှင်က လုပ်ငန်းငွေသား 50,000 ကို ကိုယ်ပိုင်သုံး ထုတ်ယူ။ Debit?', ['Drawings', 'Cash', 'Capital'], 0, 'Dr Drawings / Cr Cash။', 'ပိုင်ရှင် ထုတ်ယူငွေ Account။']
    ]
  }),

  'l1-05': D({
    deep: [
      ['Three-column cash book', 'Two-column ကို <b>Discount</b> ကော်လံ ထပ်တိုးရင် Three-column ဖြစ်တယ်။ Dr ဘက် Discount = <b>Discount allowed</b> (ဝယ်သူကို ပေးလိုက်တဲ့ လျှော့ဈေး — Expense)၊ Cr ဘက် Discount = <b>Discount received</b> (ရောင်းသူဆီက ရတဲ့ လျှော့ဈေး — Income)။ Discount ကော်လံကို Balance မထုတ်ဘဲ လကုန် စုစုပေါင်းကို Discount A/c များသို့ ပို့တယ်။'],
      ['Contra entry ပုံစံ', 'ငွေသားကို ဘဏ်သွင်း — Cash book ရဲ့ <b>Cr ဘက် Cash ကော်လံ</b> နဲ့ <b>Dr ဘက် Bank ကော်လံ</b>မှာ ပမာဏ တူတူ ရေးပြီး Folio မှာ "C" ထည့်။ ဘဏ်ကနေ ငွေထုတ်ရင် ပြောင်းပြန်။ Cash book တစ်အုပ်ထဲမှာပဲ Double-entry ပြီးသွားလို့ Ledger သို့ ထပ်မပို့ရ။'],
      ['Petty cash book ပုံစံ', 'ဘယ်ဘက် — ငွေလက်ခံ (Float နဲ့ ပြန်ဖြည့်ငွေ)၊ ညာဘက် — စုစုပေါင်း ကော်လံ + <b>Analysis columns</b> (ခရီးစရိတ်၊ စာရေးကိရိယာ၊ စားသောက်၊ သန့်ရှင်းရေး)။ လကုန်မှာ Analysis ကော်လံ တစ်ခုစီရဲ့ စုစုပေါင်းကို General ledger Expense A/c များသို့ Debit ပို့တယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Discount ပါတဲ့ Cash book', steps: ['Ko Aung က ကြွေး 500,000 ကို 2% Discount နဲ့ ဘဏ်လွှဲ ချေ → Bank Dr 490,000 · Discount allowed 10,000', 'ABC Trading ကို ကြွေး 800,000 ကို 2.5% Discount နဲ့ ဘဏ်ကနေ ချေ → Bank Cr 780,000 · Discount received 20,000'],
        table: [['ဘက်', 'Discount', 'Bank', 'ရှင်းလင်း'], ['Dr (ငွေဝင်)', '10,000', '490,000', 'Ko Aung ကြွေး 500,000 ရှင်း'], ['Cr (ငွေထွက်)', '20,000', '780,000', 'ABC ကြွေး 800,000 ရှင်း']],
        check: 'Ko Aung A/c Cr — Bank 490,000 + Discount 10,000 = 500,000' },
      { t: 'ဥပမာ ၃ — Petty cash analysis (Float 150,000)', steps: ['တက္ကစီ 15,000 · စာရွက် 32,000 · ရေသန့် 18,000 · တက္ကစီ 9,000 · သန့်ရှင်းရေး 20,000'],
        table: [['ခရီး', 'စာရေးကိရိယာ', 'စားသောက်', 'သန့်ရှင်းရေး', 'စုစုပေါင်း'], ['24,000', '32,000', '18,000', '20,000', '94,000']],
        check: 'လကုန် ပြန်ဖြည့် 94,000 → Float 150,000 ပြန်ပြည့်' }
    ],
    err: [
      ['Discount ကော်လံကို Balance ထုတ်တာ', 'Discount ကော်လံ <b>Balance မထုတ်</b> — စုစုပေါင်းကို Discount A/c သို့ ပို့ရုံ'],
      ['Contra entry ကို Ledger ထဲ ထပ်ပို့တာ', 'Cash book ထဲမှာ Dr/Cr ပြည့်ပြီးသား — <b>ထပ်မပို့ရ</b>'],
      ['Bank ကော်လံ Credit balance ကို အမှားလို့ ထင်တာ', 'Bank Cr balance = <b>Overdraft</b> (ဘဏ်ကို ပေးရန်) — ဖြစ်နိုင်တယ်၊ Cash ကော်လံမှာတော့ Cr balance မဖြစ်နိုင်']
    ],
    prac: [
      ['ဝယ်သူ ကြွေး 300,000 ကို 3% Discount နဲ့ ငွေသား ချေတယ်။ Cash book မှာ Cash နဲ့ Discount ပမာဏ?', 'Cash Dr <b>291,000</b> · Discount allowed <b>9,000</b>'],
      ['Float 200,000 · သုံးငွေ 57,000 + 40,500 + 26,000 · ပြန်ဖြည့်ငွေ?', '57,000 + 40,500 + 26,000 = <b>123,500</b>'],
      ['Cash 400,000 ကို ဘဏ်သွင်း — Cash book မှာ ဘယ်လို ရေးမလဲ?', 'Cr ဘက် Cash ကော်လံ 400,000 (C) · Dr ဘက် Bank ကော်လံ 400,000 (C)']
    ],
    quiz: [
      ['Discount received က ဘာ Account အမျိုးအစားလဲ?', ['Expense', 'Income', 'Liability'], 1, 'ရောင်းသူဆီက ရတဲ့ လျှော့ဈေး — Income။', 'ငွေ ချွေတာရတာ — အကျိုး။'],
      ['Bank ကော်လံ Credit balance ဆိုတာ?', ['ငွေအပို', 'Overdraft', 'အမှား'], 1, 'ဘဏ်ကို ပေးရန်ကျန် — Overdraft။', 'ဘဏ်ထဲ ငွေ ထက်ပို ထုတ်သုံးထားတာ။'],
      ['Petty cash Analysis columns ရဲ့ စုစုပေါင်းကို ဘယ်ကို ပို့လဲ?', ['Expense A/c များ Dr', 'Capital Cr', 'Sales Cr'], 0, 'Expense အမျိုးအစားအလိုက် Debit။', 'အသုံးစရိတ်တွေပါ။']
    ]
  }),

  'l1-06': D({
    deep: [
      ['ဘာကြောင့် မကိုက်တာလဲ — အချိန် ကွာခြားမှု', 'ကိုယ်က Cheque ရေးပေးလိုက်ပြီ (Cash book မှာ Cr ပြီး) — ဒါပေမဲ့ လက်ခံသူက ဘဏ်ကို မတင်ရသေး (<b>Unpresented cheque</b>)။ ကိုယ်က ငွေသွင်းပြီ (Cash book Dr) — ဒါပေမဲ့ ဘဏ်က Statement ထုတ်ပြီးမှ ဝင် (<b>Uncredited lodgement</b>)။ ဒါတွေက အမှား မဟုတ်၊ အချိန် ကွာလို့ပဲ။'],
      ['ဘဏ်က သိပြီး ကိုယ်မသိသေးတာ', 'Bank charges၊ Interest၊ <b>Direct debit / Standing order</b> (ဘဏ်က အလိုလို ဖြတ်)၊ <b>Credit transfer / BACS</b> (ဝယ်သူ တိုက်ရိုက်လွှဲ)၊ <b>Dishonoured cheque</b> (ဝယ်သူ ချက် ငွေမရ)။ ဒါတွေကို Statement ကြည့်မှ သိရလို့ <b>Cash book ကို ပြင်</b>ရတယ်။'],
      ['Overdraft နဲ့ ညှိနည်း', 'Bank statement ရဲ့ Overdraft (ဘဏ်ကို ပေးရန်) ကို အနုတ်ဂဏန်းလို စဉ်းစား။ ဥပမာ Cash book Cr balance 200,000 (Overdraft) ဆိုရင် −200,000 က စပြီး Unpresented ပေါင်း၊ Uncredited နုတ် — ရလဒ် အနုတ်ဆိုရင် Statement မှာ Overdraft။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Cash book ပြင်ဆင်ခြင်း (Adjusted cash book)', steps: ['Cash book balance 1,250,000 (Dr)', 'Direct debit — Insurance 85,000 · Bank charges 12,000', 'Credit transfer — ဝယ်သူ 160,000 လွှဲ', 'Dishonoured cheque — Ko Min 70,000'],
        table: [['', 'ငွေ'], ['Balance b/d', '1,250,000'], ['+ Credit transfer', '160,000'], ['− Insurance (DD)', '(85,000)'], ['− Bank charges', '(12,000)'], ['− Dishonoured cheque', '(70,000)'], ['Adjusted balance', '1,243,000']],
        check: '1,250 + 160 − 85 − 12 − 70 = 1,243 (ထောင်)' },
      { t: 'ဥပမာ ၃ — Reconciliation (ဆက်)', steps: ['Unpresented cheques — 180,000 + 95,000', 'Uncredited lodgement — 220,000', 'Bank statement balance ရှာ'],
        table: [['', 'ငွေ'], ['Adjusted cash book', '1,243,000'], ['+ Unpresented', '275,000'], ['− Uncredited', '(220,000)'], ['Bank statement', '1,298,000']],
        check: '1,243 + 275 − 220 = 1,298 (ထောင်)' }
    ],
    err: [
      ['Unpresented cheque ကို Cash book ထဲ ထပ်မှတ်တာ', 'Cash book မှာ <b>မှတ်ပြီးသား</b> — Reconciliation statement မှာပဲ ညှိ'],
      ['Bank charges ကို Statement မှာ ပေါင်း/နုတ် ညှိတာ', 'Bank charges ကို <b>Cash book</b> မှာ ပြင်ရမယ်'],
      ['Uncredited lodgement ကို ပေါင်းတာ', 'Cash book balance မှ စရင် Uncredited ကို <b>နုတ်</b> (ဘဏ်ထဲ မဝင်သေးလို့)']
    ],
    prac: [
      ['Cash book 640,000 · Bank charges 8,000 မမှတ်ရသေး · Credit transfer 50,000 မမှတ်ရသေး — Adjusted balance?', '640,000 − 8,000 + 50,000 = <b>682,000</b>'],
      ['Adjusted 682,000 · Unpresented 120,000 · Uncredited 90,000 — Bank statement?', '682 + 120 − 90 = <b>712,000</b>'],
      ['Statement မှာ Dishonoured cheque 40,000 ပါတယ်။ Cash book မှာ ဘာလုပ်မလဲ?', 'Cash book <b>Cr 40,000</b> (Bank လျော့) · ဝယ်သူ A/c <b>Dr 40,000</b> (ကြွေး ပြန်တိုး)']
    ],
    quiz: [
      ['Standing order ကို ဘယ်မှာ ပြင်လဲ?', ['Cash book', 'Reconciliation statement', 'Sales ledger'], 0, 'ဘဏ်က သိပြီး ကိုယ်မသိသေးတာ — Cash book ပြင်။', 'ဘဏ်က အလိုလို ဖြတ်တာ — ကိုယ့်စာအုပ်မှာ ရှိပြီလား။'],
      ['Adjusted 500,000 · Unpresented 60,000 · Uncredited 0 — Bank statement?', ['440,000', '500,000', '560,000'], 2, '500 + 60 = 560 (ထောင်)။', 'Unpresented ကို ပေါင်း။'],
      ['Dishonoured cheque ဆိုတာ?', ['ဘဏ်က ငွေမထုတ်ပေးတဲ့ ချက်', 'ဘဏ်မတင်ရသေး ချက်', 'အမှားရေး ချက်'], 0, 'ဝယ်သူ အကောင့်ထဲ ငွေမလောက်လို့ ပြန်လာတဲ့ ချက်။', 'ငွေ မရလိုက်ဘူး။']
    ]
  }),

  'l1-07': D({
    deep: [
      ['Trial balance ပြင်ဆင်ပုံ အဆင့်ဆင့်', '(၁) Ledger Account တိုင်းကို Balance ထုတ် (၂) Debit balance → Dr ကော်လံ၊ Credit balance → Cr ကော်လံ (၃) ကော်လံ ၂ ခု ပေါင်း (၄) မညီရင် ကွာခြားချက်ကို ၂ နဲ့စား၊ ၉ နဲ့စား စစ်ကြည့်။ ကွာခြားချက် ၂ နဲ့စားလို့ရတဲ့ ပမာဏ Account ရှိရင် ဘက်မှားထည့်ထား နိုင်တယ်။ ၉ နဲ့ စားလို့ပြတ်ရင် ဂဏန်း နေရာပြောင်း (54 → 45) ဖြစ်နိုင်တယ်။'],
      ['Trial balance ကို မထိခိုက်တဲ့ အမှား ၆ မျိုး', '<b>Omission</b> (လုံးဝမမှတ်)၊ <b>Commission</b> (တူတဲ့အမျိုးအစား Account မှား — Ko Aung နေရာ Ko Aye)၊ <b>Principle</b> (အမျိုးအစား မှား — Asset ကို Expense)၊ <b>Original entry</b> (စာရွက်မှာကတည်းက ပမာဏမှား)၊ <b>Complete reversal</b> (Dr/Cr ပြောင်းပြန်)၊ <b>Compensating</b> (အမှား ၂ ခု အချင်းချင်း ချေ)။'],
      ['Closing inventory ဘာလို့ မပါလဲ', 'Trial balance မှာ ပါတဲ့ Inventory က <b>နှစ်စ (Opening) inventory</b> ပါ။ နှစ်ကုန် Closing inventory ကို နှစ်ကုန်မှ ရေတွက်တာမို့ Trial balance မှာ မပါဘဲ ဘဏ္ဍာရေးရှင်းတမ်း ပြင်ချိန်မှာ အသစ်ထည့်တယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — မညီတဲ့ Trial balance ကို အမှားရှာ', steps: ['Dr total 4,860,000 · Cr total 4,500,000 · ကွာခြားချက် 360,000', '360,000 ÷ 2 = 180,000 — Balance 180,000 ရှိတဲ့ Account ရှာ', 'Creditors 180,000 ကို Dr ကော်လံမှာ မှားထည့်ထားတာ တွေ့', 'Cr ကော်လံ ရွှေ့ → Dr 4,680,000 = Cr 4,680,000'],
        check: 'ဘက်မှားထည့်ရင် ကွာခြားချက် = ပမာဏ × 2' },
      { t: 'ဥပမာ ၃ — အမှား အမျိုးအစား ခွဲခြင်း', steps: ['Rent 50,000 ကို Rates A/c မှာ Dr မှတ် → Commission', 'Van ဝယ်တာကို Motor expenses မှာ Dr မှတ် → Principle', 'Invoice 72,000 ကို 27,000 လို့ နှစ်ဘက်လုံး မှတ် → Original entry'],
        check: 'ဒီ ၃ ခုလုံး Trial balance ညီနေဆဲ' }
    ],
    err: [
      ['Trial balance ညီရင် အမှား မရှိဘူး ထင်တာ', 'Omission၊ Commission၊ Principle စတဲ့ <b>အမှား ၆ မျိုး</b> ရှိနိုင်သေးတယ်'],
      ['Closing inventory ကို Trial balance ထဲ ထည့်တာ', 'Trial balance မှာ <b>Opening inventory</b> ပဲ'],
      ['Discount allowed ကို Cr ကော်လံ ထည့်တာ', 'Discount allowed = Expense → <b>Dr</b> · Discount received = Income → Cr']
    ],
    prac: [
      ['Dr 2,940,000 · Cr 3,120,000 — ကွာခြားချက် နဲ့ ဘက်မှားထည့်ထားနိုင်တဲ့ ပမာဏ?', 'ကွာခြားချက် 180,000 → ÷2 = <b>90,000</b> ရှိတဲ့ Debit balance ကို Cr မှာ မှားထည့်ထားနိုင်'],
      ['Machinery 600,000 ကို Repairs A/c မှာ Dr မှတ်မိ — ဘာအမှားလဲ၊ Trial balance ညီလား?', '<b>Error of principle</b> · Trial balance <b>ညီ</b>'],
      ['ဒီ Balance တွေကို Dr/Cr ခွဲပါ — Bank overdraft, Discount received, Drawings, Returns inwards', 'Overdraft — <b>Cr</b> · Discount received — <b>Cr</b> · Drawings — <b>Dr</b> · Returns inwards — <b>Dr</b>']
    ],
    quiz: [
      ['Dr/Cr ပြောင်းပြန် မှတ်မိတာ (Complete reversal) — Trial balance?', ['ညီ', 'မညီ', 'Dr ပိုများ'], 0, 'နှစ်ဘက်လုံး ပမာဏ တူလို့ ညီနေတယ်။', 'ပမာဏ တူ၊ ဘက်ပဲ ပြောင်းတာ။'],
      ['ကွာခြားချက် 9 နဲ့ စားလို့ ပြတ်ရင် ဖြစ်နိုင်ခြေ?', ['ဂဏန်း နေရာပြောင်း', 'Omission', 'Reversal'], 0, 'ဥပမာ 63 → 36 — ကွာခြားချက် 27 (9×3)။', 'ဂဏန်း ၂ လုံး နေရာ လဲမိတာ။'],
      ['Returns outwards (ပြန်ပို့ဝယ်ကုန်) ဘယ်ကော်လံ?', ['Dr', 'Cr', 'မပါ'], 1, 'Purchases ကို လျော့စေလို့ Credit balance။', 'Purchases က Dr — ပြောင်းပြန်။']
    ]
  }),

  'l1-08': D({
    deep: [
      ['Trading account အပိုင်း', 'Income statement ရဲ့ အပေါ်ပိုင်းကို Trading account လို့ ခေါ်တယ် — <b>Sales − Returns inwards = Net sales</b>။ <b>Opening inventory + (Purchases − Returns outwards + Carriage inwards) − Closing inventory = Cost of sales</b>။ Net sales − Cost of sales = <b>Gross profit</b>။ Carriage inwards (ဝယ်ကုန် သယ်ခ) က Cost of sales ထဲ၊ Carriage outwards (ရောင်းကုန် ပို့ခ) က Expense ထဲ။'],
      ['Financial position ကို စီစဉ်ပုံ', '<b>Non-current assets</b> → <b>Current assets</b> (Inventory, Receivables, Bank, Cash — ငွေဖြစ်ဖို့ ခက်တာက အရင်) → <b>Current liabilities</b> (Payables, Overdraft)။ CA − CL = <b>Net current assets</b> (Working capital)။ NCA + Net current assets − Non-current liabilities = <b>Net assets</b> = Capital ending။'],
      ['Capital account ကို နှစ်ကုန် ညှိပုံ', 'Opening capital + <b>Capital introduced</b> (နှစ်အတွင်း ထပ်ထည့်) + Net profit − Drawings = Closing capital။ Net loss ဆိုရင် နုတ်။ Financial position ရဲ့ အောက်ပိုင်းမှာ ဒီတွက်ချက်မှုကို အပြည့် ပြရတယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Returns နဲ့ Carriage ပါတဲ့ Trading account', steps: ['Sales 6,500,000 · Returns inwards 100,000', 'Opening inventory 900,000 · Purchases 4,200,000 · Returns outwards 150,000 · Carriage inwards 50,000', 'Closing inventory 1,100,000'],
        table: [['', 'ငွေ'], ['Net sales (6,500 − 100)', '6,400,000'], ['Opening inventory', '900,000'], ['Net purchases (4,200 − 150 + 50)', '4,100,000'], ['Less closing inventory', '(1,100,000)'], ['Cost of sales', '3,900,000'], ['Gross profit', '2,500,000']],
        check: '6,400 − 3,900 = 2,500 (ထောင်)' },
      { t: 'ဥပမာ ၃ — Financial position အပြည့်', steps: ['NCA — Equipment 2,500,000', 'CA — Inventory 1,100,000 · Receivables 600,000 · Bank 400,000', 'CL — Payables 700,000 · Loan (5 နှစ်) 1,000,000', 'Capital — Opening 2,000,000 + Profit 1,400,000 − Drawings 500,000'],
        table: [['', 'ငွေ'], ['Non-current assets', '2,500,000'], ['Current assets', '2,100,000'], ['Less current liabilities', '(700,000)'], ['Net current assets', '1,400,000'], ['Less non-current liabilities', '(1,000,000)'], ['Net assets', '2,900,000'], ['Capital 2,000 + 1,400 − 500', '2,900,000']],
        check: 'Net assets 2,900,000 = Closing capital 2,900,000' }
    ],
    err: [
      ['Carriage outwards ကို Cost of sales ထဲ ထည့်တာ', 'Carriage outwards = ရောင်းကုန်ပို့ခ → <b>Expense</b> · Carriage inwards ကသာ Cost of sales'],
      ['Drawings ကို Expense အဖြစ် နုတ်တာ', 'Drawings ကို <b>Capital</b> ထဲက နုတ် — အမြတ်ကို မထိ'],
      ['ရှင်းတမ်း ခေါင်းစဉ်မှာ ရက်စွဲ မှားရေးတာ', 'Income statement — "<b>for the year ended</b> 31 Dec" · Financial position — "<b>as at</b> 31 Dec"']
    ],
    prac: [
      ['Sales 4,000,000 · Returns in 50,000 · Opening inv 600,000 · Purchases 2,800,000 · Returns out 80,000 · Closing inv 700,000 — Gross profit?', 'Net sales 3,950,000 · CoS = 600 + 2,720 − 700 = 2,620,000 → GP = <b>1,330,000</b>'],
      ['CA 1,800,000 · CL 1,050,000 — Net current assets?', '<b>750,000</b>'],
      ['Opening capital 3,000,000 · Capital introduced 500,000 · Net loss 200,000 · Drawings 300,000 — Closing capital?', '3,000 + 500 − 200 − 300 = <b>3,000,000</b>']
    ],
    quiz: [
      ['Carriage inwards က ဘယ်မှာ ပါလဲ?', ['Cost of sales', 'Expenses', 'Current liabilities'], 0, 'ဝယ်ကုန် သယ်ခ — ကုန်ပစ္စည်း ကုန်ကျထဲ။', 'Inwards = ဝင်လာတဲ့ ကုန်။'],
      ['Financial position ခေါင်းစဉ်မှာ ဘာသုံးလဲ?', ['for the year ended', 'as at', 'during'], 1, 'ရက်တစ်ရက်မှာ ဓာတ်ပုံ — "as at"။', 'ဓာတ်ပုံ နဲ့ ဗီဒီယို ဥပမာ သတိရပါ။'],
      ['Net current assets ကို ဘာလို့လည်း ခေါ်လဲ?', ['Working capital', 'Net profit', 'Capital employed'], 0, 'နေ့စဉ် လုပ်ငန်းလည်ပတ်ဖို့ ငွေ — Working capital။', 'လုပ်ငန်း "လည်ပတ်" ဖို့ ငွေ။']
    ]
  })
};
