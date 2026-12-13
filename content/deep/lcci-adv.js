// LCCI Level 3 (Advanced) — detailed sections
const D = require('./_D');

module.exports = {
  'a3-01': D({
    deep: [
      ['Partner ထွက်ခြင်း (Retirement)', 'ထွက်မယ့် Partner ကို ပေးရမယ့်ငွေ = <b>Capital + Current account + Revaluation ဝေစု + Goodwill ဝေစု</b>။ ငွေ ချက်ချင်း မပေးနိုင်ရင် <b>Loan account</b> (Non-current liability) ပြောင်းပြီး အတိုးနဲ့ အရစ်ကျ ပေး။ ကျန် Partner တွေ အချိုးသစ် ဖြစ်လာတယ်။'],
      ['Gaining ratio နဲ့ Sacrificing ratio', 'Partner အသစ် ဝင်ရင် ဟောင်းတွေ အချိုး <b>စွန့်</b> (Sacrifice) — Sacrifice = အချိုးဟောင်း − အချိုးသစ်။ A 3/5 → 2/5 = 1/5 စွန့်၊ B 2/5 → 2/5 = 0။ Goodwill ကို ဝင်သူက ငွေနဲ့ ယူလာရင် စွန့်တဲ့သူကိုပဲ ပေး (Sacrificing ratio)။'],
      ['Revaluation ကို စာအုပ်ထဲ မထားချင်ရင်', 'Memorandum revaluation — Asset တန်ဖိုးအသစ်ကို ခဏ ထည့်ပြီး အမြတ်ကို အချိုးဟောင်းနဲ့ Cr၊ ချက်ချင်း ပြန်ဖျက်ပြီး အချိုးသစ်နဲ့ Dr — Goodwill နည်းနဲ့ အတူတူ။ Asset ဟောင်းတန်ဖိုး စာအုပ်ထဲ ဆက်ကျန်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — B ထွက်ခြင်း', steps: ['A:B:C 2:2:1 · B Capital 4,320,000 · Current 180,000', 'Goodwill 2,000,000 — B ဝေစု 2/5 = 800,000', 'B ကို ပေးရမယ့်ငွေ = 4,320,000 + 180,000 + 800,000 = 5,300,000', 'ငွေသား 2,000,000 · ကျန် 3,300,000 Loan'],
        table: [['', '฿'], ['Capital', '4,320,000'], ['Current account', '180,000'], ['Goodwill ဝေစု', '800,000'], ['စုစုပေါင်း', '5,300,000'], ['Bank', '(2,000,000)'], ['Loan (B)', '3,300,000']], check: '5,300,000 − 2,000,000 = 3,300,000' },
      { t: 'ဥပမာ ၃ — Sacrificing ratio', steps: ['A:B 3:2 → A:B:C 2:2:1', 'A: 3/5 − 2/5 = 1/5 · B: 2/5 − 2/5 = 0', 'C က Goodwill ငွေ 300,000 ယူလာ → A ကို အကုန်'], check: 'စွန့်သူ (A) ပဲ ရ' }
    ],
    err: [['Revaluation အမြတ်ကို အချိုးသစ်နဲ့ ခွဲ', '<b>အချိုးဟောင်း</b>'], ['Partner အသစ်ကိုပါ Revaluation အမြတ် ပေး', 'ဝင်ပြီးမှ ဝင် — <b>မရ</b>'], ['ထွက်သူ Current account မေ့', 'Capital + <b>Current</b> + ဝေစုများ']],
    prac: [
      ['A:B 1:1 → A:B:C 2:2:1 — A ရဲ့ Sacrifice?', '1/2 − 2/5 = <b>1/10</b>'],
      ['Inventory 1,500,000 → 1,300,000 · Building 6M → 7M — Revaluation?', '−200,000 + 1,000,000 = <b>800,000 အမြတ်</b>'],
      ['ထွက်သူ Capital 3M · Current (−200,000 Dr) · Goodwill ဝေစု 600,000 — ပေးရန်?', '3,000,000 − 200,000 + 600,000 = <b>3,400,000</b>']
    ],
    quiz: [
      ['ထွက်သူကို ချက်ချင်း မပေးနိုင်ရင်?', ['Loan account', 'Drawings', 'Suspense'], 0, 'Non-current liability Loan။', 'ကြွေးအဖြစ်။'],
      ['Sacrifice = ?', ['ဟောင်း − သစ်', 'သစ် − ဟောင်း', 'ဟောင်း × သစ်'], 0, 'လျော့သွားတဲ့ အချိုး။', 'စွန့်သွားတာ။'],
      ['Debit balance Current account ထွက်ရင်?', ['ပေးရန်ငွေ လျော့', 'တိုး', 'မထိ'], 0, 'Partner က ကြွေးတင်။', 'ပိုထုတ်ထား။']
    ]
  }),

  'a3-02': D({
    deep: [
      ['Partner က Asset ယူသွားရင်', 'Partner A က ကား (Book 1,000,000) ကို 800,000 တန်ဖိုးနဲ့ ယူ — <b>Dr A Capital · Cr Realisation 800,000</b>။ ငွေ မဝင်ပေမဲ့ ရောင်းသလို ဆက်ဆံ။'],
      ['Liabilities ဆပ်ပုံ ၂ နည်း', '(၁) Liabilities ကို Realisation ထဲ Cr လွှဲ၊ ဆပ်ငွေကို Dr — Discount ရလဒ် အလိုလို ပေါ် (၂) Bank ကနေ တိုက်ရိုက်ဆပ်ပြီး Discount ကိုပဲ Realisation Cr။ နှစ်နည်းလုံး ရလဒ် တူ။'],
      ['Capital deficiency (Garner v Murray)', 'Partner တစ်ယောက်ရဲ့ Capital က အနုတ် ဖြစ်ပြီး ငွေ မထည့်နိုင်ရင် — ကျန် Partner တွေက ရှုံးငွေကို <b>နောက်ဆုံး Capital (fixed) အချိုး</b>နဲ့ ခံ (အမြတ်ခွဲ အချိုး မဟုတ်)။ Partnership agreement ရှိရင် အဲဒီအတိုင်း။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Partner က Asset ယူ', steps: ['Van Book 1,000,000 — A က 800,000 နဲ့ ယူ', 'Realisation — Dr Van 1,000,000 · Cr A Capital 800,000', 'Realisation loss 200,000 (ဒီ ပစ္စည်းအတွက်)'], check: 'ငွေ မဝင် — Capital ကနေ နုတ်' },
      { t: 'ဥပမာ ၃ — Realisation T-account', steps: ['a3-02 ဥပမာ ၁ ဂဏန်းများ'],
        table: [['Dr', '฿', 'Cr', '฿'], ['Equipment', '2,000,000', 'Payables', '900,000'], ['Inventory', '1,200,000', 'Bank — Equipment', '1,500,000'], ['Receivables', '800,000', 'Bank — Inventory', '1,000,000'], ['Bank — expenses', '50,000', 'Bank — Receivables', '750,000'], ['Bank — Payables', '880,000', 'Loss — A', '390,000'], ['', '', 'Loss — B', '390,000'], ['Total', '4,930,000', 'Total', '4,930,000']], check: 'နှစ်ဘက် ညီ' }
    ],
    err: [['Bank ကို Realisation Dr ထဲ ထည့်', 'Bank <b>မပါ</b> — သီးခြား'], ['Realisation loss ကို Capital အချိုးနဲ့ ခွဲ', '<b>အမြတ်ခွဲ အချိုး</b>'], ['Bank မပိတ် (ကျန်ငွေ ချန်)', 'Capital ပြန်ပေးပြီး <b>Bank = 0</b>']],
    prac: [
      ['Inventory 600,000 ကို 450,000 ရောင် · Equipment 1,000,000 ကို 1,100,000 — Realisation?', '−150,000 + 100,000 = <b>Loss 50,000</b>'],
      ['Payables 500,000 ကို 480,000 နဲ့ ဆပ် — ?', 'Discount <b>20,000 အမြတ်</b> (Cr Realisation)'],
      ['A:B 2:1 · Loss 600,000 — တစ်ယောက်ချင်း?', 'A <b>400,000</b> · B <b>200,000</b>']
    ],
    quiz: [
      ['Partner က ပစ္စည်းယူ — Dr?', ['Partner Capital', 'Bank', 'Realisation'], 0, 'Capital က နုတ်။', 'ငွေ မဝင်။'],
      ['ဖျက်သိမ်းစရိတ်?', ['Realisation Dr', 'Capital Cr', 'Bank Dr'], 0, 'ကုန်ကျ — Realisation Dr။', 'အရှုံးတိုး။'],
      ['Garner v Murray — deficiency ကို ဘာအချိုး?', ['နောက်ဆုံး Capital အချိုး', 'အမြတ်ခွဲ အချိုး', 'အညီ'], 0, 'Capital balance အချိုး။', 'Capital။']
    ]
  }),

  'a3-03': D({
    deep: [
      ['Statement of financial position (IAS 1)', '<b>Assets</b> — Non-current (PPE, Intangibles) → Current (Inventory, Trade receivables, Cash) · <b>Equity and liabilities</b> — Equity (Share capital, Share premium, Revaluation surplus, Retained earnings) → Non-current liabilities (Loan notes) → Current liabilities (Trade payables, Tax payable, Accrued interest)။'],
      ['Statement of changes in equity', 'ကော်လံ — Share capital · Share premium · Revaluation surplus · Retained earnings · Total။ အတန်း — Opening → Issue of shares → Profit for the year → Revaluation gain → Dividends paid → Closing။ Dividends ဒီမှာပဲ။'],
      ['Notes to the accounts', 'Accounting policies (Depreciation နည်း၊ Inventory FIFO)၊ PPE movement ဇယား (Cost/Acc dep အစ, ဝယ်, ရောင်း, အဆုံး)၊ Contingent liability၊ Non-adjusting event၊ Proposed dividend — ဂဏန်းနဲ့ စာ နှစ်မျိုးလုံး။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ကုန်ကျ ခွဲခြား', steps: ['Sales staff လစာ → Distribution', 'Audit fee → Admin', 'Delivery van dep → Distribution', 'Office rent → Admin · Carriage inwards → Cost of sales'],
        table: [['Expense', 'နေရာ'], ['Carriage inwards', 'Cost of sales'], ['Carriage outwards', 'Distribution'], ['Directors\' salaries', 'Admin'], ['Loan note interest', 'Finance costs']], check: 'Carriage inwards ≠ outwards' },
      { t: 'ဥပမာ ၃ — SOCE', steps: ['Share capital 10M · Premium 2M · RE 5M', 'Share issue 2M nominal @ premium 1M', 'Profit 2.7M · Dividends 1.2M'],
        table: [['', 'Share cap', 'Premium', 'RE', 'Total'], ['Opening', '10,000,000', '2,000,000', '5,000,000', '17,000,000'], ['Issue', '2,000,000', '1,000,000', '', '3,000,000'], ['Profit', '', '', '2,700,000', '2,700,000'], ['Dividends', '', '', '(1,200,000)', '(1,200,000)'], ['Closing', '12,000,000', '3,000,000', '6,500,000', '21,500,000']], check: '17 + 3 + 2.7 − 1.2 = 21.5 M' }
    ],
    err: [['Dividends ကို P/L ထဲ နုတ်', '<b>SOCE</b>'], ['Loan interest ကို Admin ထဲ', '<b>Finance costs</b>'], ['Tax payable ကို Non-current', '<b>Current liability</b>']],
    prac: [
      ['Revenue 15M · COS 9M · Dist 1.5M · Admin 2M · Finance 0.5M · Tax 0.4M — Profit for year?', '15 − 9 − 1.5 − 2 − 0.5 − 0.4 = <b>1.6M</b>'],
      ['Debenture 8% 10M — Finance cost?', '<b>800,000</b>'],
      ['RE 4M + Profit 1.6M − Dividends 0.5M?', '<b>5.1M</b>']
    ],
    quiz: [
      ['Carriage inwards?', ['Cost of sales', 'Distribution', 'Admin'], 0, 'ဝယ်ကုန်ရဲ့ ကုန်ကျ။', 'ဝင်လာတာ။'],
      ['Revaluation surplus ဘယ်မှာ?', ['Equity', 'Current liabilities', 'Revenue'], 0, 'Reserve။', 'ရင်းနှီးငွေ အပိုင်း။'],
      ['Accounting policy ဖော်ပြ?', ['Notes', 'P/L', 'SOCE'], 0, 'Notes to the accounts။', 'မှတ်ချက်များ။']
    ]
  }),

  'a3-04': D({
    deep: [
      ['Depreciation အစ/ရပ်', 'Asset <b>အသုံးပြုရန် အဆင်သင့်</b> ဖြစ်တဲ့နေ့က စ (ဝယ်တဲ့နေ့ မဟုတ်)။ မြေ — Depreciation မလုပ် (သက်တမ်း အကန့်အသတ် မရှိ)၊ အဆောက်အဦ — လုပ်။ ဗိုလ်ချုပ်လမ်း ဆိုင်ခန်း ဝယ်ရင် မြေ/အဆောက်အဦ ခွဲ။'],
      ['Revaluation surplus ကို Retained earnings ထဲ လွှဲ', 'Revalued Asset ရဲ့ Depreciation က မူလ Cost Depreciation ထက် ပိုများ — ကွာခြားချက် (<b>Excess depreciation</b>) ကို နှစ်စဉ် Revaluation surplus → Retained earnings လွှဲနိုင် (SOCE ထဲ)။ P/L မထိ။'],
      ['Impairment — လက္ခဏာ', 'စက် ပျက်စီး၊ နည်းပညာ ခေတ်နောက်ကျ၊ ဈေးကွက်ဈေး အများကြီးကျ၊ အသုံးမပြုတော့ — ဒီလက္ခဏာ တွေ့ရင် Recoverable amount တွက်ပြီး စစ်။ Impairment loss — P/L Expense (Revaluation surplus ရှိရင် အရင် နုတ်)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Machine Cost', steps: ['ဝယ်ဈေး 5,000,000 · ပို့ 200,000 · တပ်ဆင် 300,000 · စမ်းသပ် 100,000', 'Training 150,000 · Maintenance ၁ နှစ် 250,000'],
        table: [['ကုန်ကျ', 'Cost', 'Expense'], ['ဝယ်ဈေး', '5,000,000', ''], ['ပို့ခ', '200,000', ''], ['တပ်ဆင်', '300,000', ''], ['စမ်းသပ်', '100,000', ''], ['Training', '', '150,000'], ['Maintenance', '', '250,000'], ['စုစုပေါင်း', '5,600,000', '400,000']], check: 'Capitalise 5.6M · Expense 0.4M' },
      { t: 'ဥပမာ ၃ — Impairment', steps: ['CA 3,000,000', 'Fair value − costs to sell 2,200,000 · Value in use 2,500,000', 'Recoverable = 2,500,000 (ကြီးတာ)', 'Impairment = 500,000 → Dr P/L · Cr Asset (Acc impairment)'], check: '3.0 − 2.5 = 0.5 M' }
    ],
    err: [['Training ကို Cost ထဲ ထည့်', '<b>Expense</b>'], ['Recoverable မှာ နိမ့်တာ ယူ', 'FV−CTS နဲ့ VIU <b>ကြီးတာ</b>'], ['Revaluation gain ကို P/L Income', '<b>Revaluation surplus</b> (Equity)']],
    prac: [
      ['ဝယ် 3M · Import duty 300k · ကြော်ငြာ 100k · တပ်ဆင် 200k — Cost?', '<b>3,500,000</b>'],
      ['CA 6M → Revalued 9M — Surplus?', '<b>3,000,000</b>'],
      ['CA 1M · FV−CTS 700k · VIU 900k — Impairment?', '1M − 900k = <b>100,000</b>']
    ],
    quiz: [
      ['Depreciation မလုပ်?', ['Land', 'Building', 'Machine'], 0, 'မြေ — သက်တမ်း မကန့်သတ်။', 'မဟောင်း။'],
      ['Impairment loss ဘယ်မှာ?', ['P/L expense', 'Share premium', 'Revenue'], 0, 'Expense (Surplus မရှိရင်)။', 'ဆုံးရှုံး။'],
      ['Depreciation စ?', ['အသုံးပြုရန် အဆင်သင့်ဖြစ်ချိန်', 'Order မှာချိန်', 'ငွေပေးချိန်'], 0, 'Available for use။', 'အသုံးပြုနိုင်။']
    ]
  }),

  'a3-05': D({
    deep: [
      ['Provision ပမာဏ တွက်နည်း', 'ရလဒ် အများကြီး (Warranty ထောင်ချီ) — <b>Expected value</b> (ဖြစ်နိုင်ခြေ × ကုန်ကျ ပေါင်း)။ ရလဒ် တစ်ခုတည်း (တရားရုံး အမှု) — <b>အဖြစ်နိုင်ဆုံး ရလဒ်</b> (Most likely outcome)။ နှစ်တိုင်း ပြန်စစ်ပြီး တိုး/လျော့ (Increase → Expense, Decrease → Income)။'],
      ['Provision မဟုတ်တာ', 'နောင် ဆုံးရှုံးမယ့် လုပ်ငန်း (Future operating losses) — မမှတ်ရ။ ပြုပြင်ထိန်းသိမ်းဖို့ "ငွေ စုထား" — တာဝန် (Obligation) မရှိလို့ မမှတ်ရ။ ဥပဒေ (သို့) ကတိ (Constructive obligation — လူသိရှင်ကြား Refund policy) ရှိမှ မှတ်။'],
      ['Going concern နဲ့ IAS 10', 'နှစ်ကုန်ပြီးနောက် လုပ်ငန်း ပိတ်ဖို့ ဆုံးဖြတ်ရင် — Non-adjusting မဟုတ်ဘဲ ရှင်းတမ်း တစ်ခုလုံးကို Going concern အခြေခံ <b>မဟုတ်</b>ဘဲ ပြန်ပြင်ရ (Break-up basis)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — တရားရုံးအမှု', steps: ['ဖောက်သည်က ฿2,000,000 တရားစွဲ', 'ရှေ့နေ — ရှုံးနိုင်ခြေ 70%, ပေးရမယ်ဆို 1,500,000 (Most likely)', 'Probable + ခန့်မှန်းရ → Provision 1,500,000'], check: '70% > 50% → Provision' },
      { t: 'ဥပမာ ၃ — IAS 10 ခွဲခြား', steps: ['နှစ်ကုန် 31 Dec · ရှင်းတမ်း 20 Mar ထုတ်'],
        table: [['ဖြစ်ရပ် (Jan–Mar)', 'အမျိုးအစား'], ['Inventory ကို Cost အောက် ရောင်းရ', 'Adjusting'], ['Dec ကြွေးရှိသူ ဒေဝါလီ', 'Adjusting'], ['Feb မှာ ဂိုဒေါင် မီးလောင်', 'Non-adjusting'], ['Mar မှာ ရှယ်ယာ အသစ်ထုတ်', 'Non-adjusting'], ['Dividend ကြေညာ (Jan)', 'Non-adjusting (Note)']], check: 'နှစ်ကုန် အခြေအနေကို အထောက်အထား ပေးလား မေး' }
    ],
    err: [['ဖြစ်နိုင်ခြေ 30% ကို Provision မှတ်', '<b>Contingent liability (Note)</b>'], ['နှစ်ကုန်ပြီး Dividend ကြေညာကို Liability', '<b>Note</b> ပဲ'], ['နောင်ဆုံးရှုံးမယ့် လုပ်ငန်းအတွက် Provision', '<b>မမှတ်ရ</b>']],
    prac: [
      ['ရောင်း 1,000 ခု · 10% ပြင်ရ · တစ်ခု 3,000 — Warranty provision?', '1,000 × 10% × 3,000 = <b>300,000</b>'],
      ['Provision အဟောင်း 250,000 → အသစ် 300,000 — P/L?', 'Expense <b>50,000</b> တိုး'],
      ['Contingent asset (တရားနိုင်ခြေ 60%)?', '<b>Note</b> ဖော်ပြ (Virtually certain မှ မှတ်)']
    ],
    quiz: [
      ['Expected value ဘယ်အခါ?', ['ရလဒ် အများကြီး (Warranty)', 'အမှု တစ်ခု', 'အမြဲ'], 0, 'Population ကြီးရင်။', 'အရေအများ။'],
      ['Constructive obligation ဥပမာ?', ['လူသိရှင်ကြား Refund policy', 'ဈေးကွက် ကျမယ်', 'ငွေစု'], 0, 'ကတိ — မျှော်လင့်ချက် ဖြစ်စေ။', 'ကတိ။'],
      ['Contingent liability ဘယ်မှာ?', ['Notes', 'SFP liability', 'P/L'], 0, 'ဖော်ပြရုံ။', 'မှတ်ချက်။']
    ]
  }),

  'a3-06': D({
    deep: [
      ['Perpetual vs Periodic', '<b>Perpetual</b> — ထွက်တိုင်း COGS ချက်ချင်း (Stock card)၊ <b>Periodic</b> — နှစ်ကုန် ရေတွက်ပြီး COGS = အဖွင့် + ဝယ် − အပိတ်။ FIFO က နှစ်မျိုးလုံး ရလဒ် တူ၊ AVCO က ကွာနိုင် (Periodic — တစ်နှစ်လုံး ပျမ်းမျှ တစ်ခါတည်း)။'],
      ['ဈေးတက်/ကျ သက်ရောက်မှု', 'ဈေး <b>တက်</b> — FIFO: COGS နိမ့် · Profit မြင့် · Inventory မြင့် · AVCO: အလယ်။ ဈေး <b>ကျ</b> — ပြောင်းပြန်။ အခွန်/Dividend/Ratio (GP%, Current ratio) ပါ ပြောင်း။'],
      ['NRV ချိန်ညှိ', 'FIFO/AVCO နဲ့ Cost တွက်ပြီးမှ — NRV (ရောင်းဈေး − ရောင်းဖို့ ကုန်ကျ) နိမ့်ရင် NRV ယူ။ ပစ္စည်းအုပ်စု တစ်ခုချင်း နှိုင်း။ Write-down — COGS ထဲ ပေါင်း။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — FIFO Stock card', steps: ['10 Jan 250 ထွက် — 100 @ 50 + 150 @ 56', '25 Jan 120 ထွက် — 50 @ 56 + 70 @ 60', 'ကျန် 80 @ 60'],
        table: [['ရက်', 'ထွက်', 'COGS', 'ကျန်'], ['10 Jan', '100@50 + 150@56', '13,400', '50@56'], ['20 Jan', '(ဝယ် 150@60)', '', '50@56 + 150@60'], ['25 Jan', '50@56 + 70@60', '7,000', '80@60 = 4,800']], check: '5,000 + 8,400 = 13,400 · 2,800 + 4,200 = 7,000' },
      { t: 'ဥပမာ ၃ — AVCO Stock card', steps: ['5 Jan — (5,000 + 11,200) ÷ 300 = 54', '10 Jan — 250 × 54 = 13,500 · ကျန် 50 @ 54 = 2,700', '20 Jan — (2,700 + 9,000) ÷ 200 = 58.50', '25 Jan — 120 × 58.50 = 7,020 · ကျန် 80 × 58.50 = 4,680'], check: '13,500 + 7,020 + 4,680 = 25,200' }
    ],
    err: [['AVCO ကို ဝယ်ဈေး ၂ ခု ရိုးရိုး ပျမ်းမျှ ((50+56)÷2)', 'အရေနဲ့ <b>အလေးချိန်</b> ပျမ်းမျှ'], ['FIFO ထွက်မှာ နောက်ဆုံး Batch ယူ', '<b>အဟောင်းဆုံး</b> အရင်'], ['နည်းလမ်း နှစ်တိုင်း ပြောင်း', '<b>Consistency</b>']],
    prac: [
      ['50 @ 100 + 150 @ 120 — AVCO?', '(5,000 + 18,000) ÷ 200 = <b>115</b>'],
      ['FIFO — 50@100 + 150@120 ထဲက 80 ထွက် — COGS?', '50×100 + 30×120 = <b>8,600</b>'],
      ['ဈေးကျနေချိန် ဘယ်နည်း Profit မြင့်?', '<b>AVCO</b> (FIFO က COGS မြင့်)']
    ],
    quiz: [
      ['Periodic COGS?', ['အဖွင့် + ဝယ် − အပိတ်', 'ထွက်တိုင်း', 'ရောင်းဈေး × အရေ'], 0, 'နှစ်ကုန် ရေတွက်နည်း။', 'ပုံသေ ဖော်မြူလာ။'],
      ['FIFO — ဈေးတက်ချိန် GP%?', ['ပိုမြင့်', 'ပိုနိမ့်', 'တူ'], 0, 'COGS နိမ့်။', 'ဈေးဟောင်း ကုန်ကျ။'],
      ['NRV ချိန်ညှိ ဘယ်အချိန်?', ['FIFO/AVCO Cost တွက်ပြီး', 'မတွက်ခင်', 'မလုပ်'], 0, 'Cost vs NRV နိမ့်။', 'နောက်ဆုံး အဆင့်။']
    ]
  }),

  'a3-07': D({
    deep: [
      ['Over / Under absorption', 'OAR = Budget fixed OH ÷ Budget units။ အမှန် ထုတ်လုပ်မှု/OH ကွာရင် — Absorbed (Actual units × OAR) နဲ့ Actual OH ကွာ။ Absorbed > Actual = <b>Over-absorbed</b> (P/L ကို အမြတ် ပေါင်း)၊ Absorbed < Actual = <b>Under-absorbed</b> (နုတ်)။'],
      ['Profit reconciliation', 'Absorption profit − Marginal profit = (Closing − Opening inventory units) × OAR။ Inventory လျော့ရင် Marginal profit က ပိုမြင့်။ နှစ်ရှည် (Inventory မပြောင်း) — နှစ်နည်း profit တူ။'],
      ['ဘယ်နည်း သုံးမလဲ', '<b>Marginal</b> — ဈေးလျှော့ Order လက်ခံ/မခံ၊ Make or buy၊ Break-even (Contribution ရှင်း)၊ ထုတ်ကုန် စုဆောင်းပြီး အမြတ်လုပ်ကြံတာ ကာကွယ်။ <b>Absorption</b> — ထုတ်ပြန် ရှင်းတမ်း (IAS 2)၊ Fixed cost ပါ ဈေးသတ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Under-absorption', steps: ['OAR 200 (1,200,000 ÷ 6,000)', 'ထုတ် 5,500 → Absorbed 1,100,000', 'Actual fixed OH 1,250,000', 'Under-absorbed 150,000 → Absorption P/L မှာ နုတ်'], check: '1,250,000 − 1,100,000 = 150,000' },
      { t: 'ဥပမာ ၃ — Inventory လျော့တဲ့လ', steps: ['ထုတ် 6,000 · ရောင်း 6,500 (အဖွင့် 1,000 ထဲက 500 သုံး)', 'Absorption − Marginal = (500 − 1,000) × 200 = −100,000', 'Marginal profit က 100,000 ပိုမြင့်'],
        table: [['', 'Units'], ['Opening inventory', '1,000'], ['Production', '6,000'], ['Sales', '6,500'], ['Closing inventory', '500']], check: 'Inventory လျော့ → Marginal ပိုမြင့်' }
    ],
    err: [['Marginal မှာ Fixed production ကို Inventory ထဲ', 'Fixed = <b>Period cost</b>'], ['Fixed selling ကို OAR ထဲ', 'OAR = <b>Production</b> OH သာ'], ['Under-absorption ကို ပေါင်း', 'Under = <b>နုတ်</b>']],
    prac: [
      ['Budget OH 900,000 · Budget 3,000 units — OAR?', '<b>300</b>'],
      ['Closing 400 · Opening 100 · OAR 300 — Absorption vs Marginal?', '(400 − 100) × 300 = Absorption <b>90,000 ပိုမြင့်</b>'],
      ['Actual units 3,200 · OAR 300 · Actual OH 920,000?', 'Absorbed 960,000 → <b>Over 40,000</b>']
    ],
    quiz: [
      ['Absorbed > Actual OH?', ['Over-absorbed', 'Under-absorbed', 'Break-even'], 0, 'ပိုခွဲထည့်မိ။', 'ပိုများ။'],
      ['Special order ဆုံးဖြတ်?', ['Marginal', 'Absorption', 'FIFO'], 0, 'Contribution ကြည့်။', 'ထပ်တိုး ကုန်ကျ။'],
      ['ထုတ်ပြန် ရှင်းတမ်း?', ['Absorption', 'Marginal', 'နှစ်မျိုးလုံး'], 0, 'IAS 2 — Production OH ပါ။', 'IAS 2။']
    ]
  }),

  'a3-08': D({
    deep: [
      ['Break-even chart ဖတ်နည်း', 'X ဝင်ရိုး — Units · Y — ငွေ။ <b>Revenue line</b> 0 က စ၊ <b>Total cost line</b> Fixed (ဥပမာ 1.5M) က စ။ ဆုံရာ = BE။ ညာဘက် ကွာဟ = အမြတ်ဇုန်၊ ဘယ်ဘက် = အရှုံးဇုန်။ Contribution chart — Variable cost ကို အောက်ခံ ဆွဲ။'],
      ['What-if ခွဲခြမ်း', 'ဈေး 10% လျှော့ → CPU 400 → 300 → BE 3,750 → 5,000 (+33%)။ Variable cost 5% တိုး → CPU 370 → BE 4,054။ Fixed +300,000 → BE 4,500။ ဈေးလျှော့ရင် ရောင်းအား <b>အများကြီး</b> တိုးမှ တန်။'],
      ['ထုတ်ကုန် အများ — Sales mix', 'ထုတ်ကုန် ၂ ခုထက်ပိုရင် Weighted average CPU = (CPU × Mix) ပေါင်း။ ဥပမာ A CPU 400 (60%) + B CPU 200 (40%) → 320 → BE = Fixed ÷ 320 (Mix အတိုင်း ခွဲ)။ ကန့်သတ်ချက် — Linear ယူဆ၊ Mix မပြောင်းလို့ ယူဆ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ဈေးလျှော့ ဆုံးဖြတ်', steps: ['မူလ — 5,000 × 400 − 1,500,000 = 500,000', 'ဈေး 900 (CPU 300) · ရောင်းအား 6,500 မျှော်', '6,500 × 300 − 1,500,000 = 450,000'], check: '450,000 < 500,000 → ဈေး မလျှော့' },
      { t: 'ဥပမာ ၃ — Sales mix', steps: ['A — CPU 400, 60% · B — CPU 200, 40%', 'WA CPU = 240 + 80 = 320', 'Fixed 1,600,000 → BE 5,000 units → A 3,000 · B 2,000'],
        table: [['', 'A', 'B', 'Total'], ['Units', '3,000', '2,000', '5,000'], ['Contribution', '1,200,000', '400,000', '1,600,000'], ['Fixed', '', '', '(1,600,000)'], ['Profit', '', '', '0']], check: '1,200,000 + 400,000 = 1,600,000' }
    ],
    err: [['BE = Fixed ÷ Price', '÷ <b>CPU</b> (Contribution)'], ['MOS ကို BE နဲ့ စား', '<b>Budget</b> နဲ့ စား'], ['Fixed cost ကို Unit တိုင်း ပြောင်းတယ် ထင်', 'Fixed စုစုပေါင်း <b>မပြောင်း</b> (Range အတွင်း)']],
    prac: [
      ['Price 250 · Variable 150 · Fixed 400,000 — BE units/revenue?', '<b>4,000</b> units · <b>฿1,000,000</b>'],
      ['ထပ် Target profit 200,000?', '600,000 ÷ 100 = <b>6,000</b>'],
      ['C/S 25% · Fixed 500,000 — BE revenue?', '500,000 ÷ 25% = <b>2,000,000</b>']
    ],
    quiz: [
      ['Revenue line ဘယ်က စ?', ['0', 'Fixed cost', 'BE'], 0, 'ရောင်းမှ ဝင်။', 'သုည။'],
      ['Fixed +300,000 · CPU 400 — BE ပြောင်း?', ['+750 units', '+300 units', 'မပြောင်း'], 0, '300,000 ÷ 400။', '÷ CPU။'],
      ['Sales mix ပြောင်းရင်?', ['BE ပြောင်း', 'မပြောင်း', 'Fixed ပြောင်း'], 0, 'WA CPU ပြောင်း။', 'ပျမ်းမျှ ပြောင်း။']
    ]
  }),

  'a3-09': D({
    deep: [
      ['Budget အမျိုးအစား', '<b>Sales budget</b> (အရင်ဆုံး — အကန့်အသတ် ဖြစ်လေ့) → Production → Materials/Purchases → Labour → Overheads → <b>Cash budget</b> → <b>Master budget</b> (Budgeted P/L + SFP)။ Limiting factor — ရောင်းအား (သို့) စက်ချိန်။'],
      ['Fixed vs Flexible budget', '<b>Fixed budget</b> — ခန့်မှန်း Activity တစ်ခုတည်း။ <b>Flexible budget</b> — အမှန် Activity နဲ့ ပြန်ညှိ (Variable cost ကို အမှန် Units နဲ့)။ Variance = Actual − Flexed budget → Favourable (F) / Adverse (A)။'],
      ['Cash budget ကနေ ဆုံးဖြတ်ချက်', 'Overdraft လ — (၁) ဘဏ် Facility ကြို (၂) ဝယ်ယူမှု ရွှေ့ (၃) Cash discount ပေးပြီး ကြွေးမြန်မြန် တောင်း (၄) ပေးသွင်းသူ ရက် ညှိ။ ငွေပို လ — ကြွေးဆပ်၊ ရင်းနှီးမြှုပ်နှံ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Receipts working', steps: ['Jan — 40% × 600 + 60% × 500 (Dec) = 240 + 300 = 540', 'Feb — 40% × 700 + 60% × 600 = 280 + 360 = 640', 'Mar — 40% × 800 + 60% × 700 = 320 + 420 = 740'], check: 'အကြွေး — ရောင်းပြီး နောက်လ' },
      { t: 'ဥပမာ ၃ — Flexible budget', steps: ['Budget 5,000 units · Variable 600 · Fixed 1,500,000', 'Actual 5,500 units · Actual cost 4,900,000'],
        table: [['', 'Fixed budget', 'Flexed (5,500)', 'Actual', 'Variance'], ['Variable', '3,000,000', '3,300,000', '3,350,000', '50,000 A'], ['Fixed', '1,500,000', '1,500,000', '1,550,000', '50,000 A'], ['Total', '4,500,000', '4,800,000', '4,900,000', '100,000 A']], check: 'Fixed budget နဲ့ နှိုင်းရင် 400,000 A လို့ မှားမြင်' }
    ],
    err: [['Depreciation ကို Cash budget ထဲ', '<b>မပါ</b>'], ['အကြွေးရောင်းကို ရောင်းတဲ့လ ထည့်', '<b>ငွေရတဲ့လ</b>'], ['Fixed budget နဲ့ Actual တိုက်ရိုက် နှိုင်း', '<b>Flexed</b> budget နဲ့']],
    prac: [
      ['Sales Apr 900 · 30% ငွေသား · 70% နောက်လ · Mar sales 800 — Apr receipts?', '270 + 560 = <b>830</b>'],
      ['Opening (40) · Receipts 600 · Payments 520 — Closing?', '<b>40</b>'],
      ['Variable 500/unit · Actual 2,200 units — Flexed variable?', '<b>1,100,000</b>']
    ],
    quiz: [
      ['Budget ဘယ်ဟာ အရင်?', ['Sales', 'Cash', 'Master'], 0, 'ရောင်းအား အခြေခံ။', 'ရောင်းနိုင်မှ ထုတ်။'],
      ['Actual > Flexed cost?', ['Adverse', 'Favourable', 'Neutral'], 0, 'ပိုကုန်။', 'မကောင်း။'],
      ['Flexible budget?', ['အမှန် Activity နဲ့ ပြန်ညှိ', 'မပြောင်း', 'နှစ်စဉ် တူ'], 0, 'Flex = ညှိ။', 'ပြောင်းလွယ်။']
    ]
  }),

  'a3-10': D({
    deep: [
      ['Workings ရေးပုံ', 'W1 Cost of sales = 2,500,000 + 17,000,000 − 3,000,000 = 16,500,000 · W2 Dep = (8,000,000 − 2,000,000) × 25% = 1,500,000 → Dist 600,000 · Admin 900,000 · W3 Dist = 2,400,000 + 600,000 − 100,000 · W4 Admin = 3,100,000 + 900,000 + 200,000 · W5 Finance = 5,000,000 × 10% = 500,000 (Accrual 250,000)။'],
      ['SFP ဆက်ရေး', 'Equipment CA = 8,000,000 − 3,500,000 = 4,500,000 · Current assets — Inventory 3,000,000 + Prepayment 100,000 · Current liabilities — Accruals 200,000 + Interest 250,000 + Tax 1,000,000 · Non-current — 10% Loan 5,000,000 · Retained earnings + 4,900,000 (Dividends ရှိရင် နုတ်)။'],
      ['အချိန် နဲ့ အမှတ်', 'ဒီလို မေးခွန်း ၃၀–၄၀ မှတ် — ၄၅ မိနစ်ခန့်။ ပထမ ၅ မိနစ် — ချိန်ညှိ တစ်ခုချင်း ✓ စာရင်း · ၂၅ မိနစ် — P/L + SFP · ၁၀ မိနစ် — Working + စစ်။ ပုံစံ (ခေါင်းစဉ်၊ ကော်လံ) မှန်ရုံနဲ့ အမှတ် ရ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Working W2–W5', steps: ['W2 Dep 1,500,000 → Dist 40% = 600,000 · Admin 60% = 900,000', 'W3 2,400,000 + 600,000 − 100,000 (prepaid) = 2,900,000', 'W4 3,100,000 + 900,000 + 200,000 (accrued) = 4,200,000', 'W5 500,000 (paid 250,000 + accrued 250,000)'], check: 'ချိန်ညှိ ၅ ခု — နှစ်နေရာ ✓✓' },
      { t: 'ဥပမာ ၃ — SFP ထဲ ချိန်ညှိ', steps: ['ချိန်ညှိ တစ်ခုချင်း SFP နေရာ'],
        table: [['ချိန်ညှိ', 'SFP'], ['Closing inventory 3,000,000', 'Current asset'], ['Prepaid distribution 100,000', 'Current asset'], ['Accrued admin 200,000', 'Current liability'], ['Accrued interest 250,000', 'Current liability'], ['Tax 1,000,000', 'Current liability'], ['Acc dep 3,500,000', 'PPE ကနေ နုတ်']], check: '2,000,000 + 1,500,000 = 3,500,000' }
    ],
    err: [['ပေးပြီး အတိုး 250,000 ကိုပဲ Finance cost', 'တစ်နှစ်လုံး <b>500,000</b>'], ['Dep အကုန် Admin ထဲ', 'ညွှန်ကြားချက်အတိုင်း <b>ခွဲ</b>'], ['Tax ကို SFP မှာ မထည့်', '<b>Current liability</b>']],
    prac: [
      ['Dep 2,000,000 · Dist 30% — Dist ထဲ?', '<b>600,000</b>'],
      ['12% Loan 4,000,000 · 9 လစာ ပေးပြီး — Accrual?', 'Annual 480,000 − Paid 360,000 = <b>120,000</b>'],
      ['ကိုယ်တိုင် TB တစ်ခု (ဆရာပေး) နဲ့ P/L + SFP ၄၅ မိနစ်အတွင်း ရေးပါ', 'Working <b>W1–W5</b> · ခေါင်းစဉ် · Total စစ်']
    ],
    quiz: [
      ['Prepaid distribution ဘယ်မှာ?', ['Current asset', 'Current liability', 'Equity'], 0, 'ကြိုပေး — Asset။', 'ပိုင်ဆိုင်။'],
      ['Accrued interest ဘယ်မှာ?', ['Current liability', 'Non-current', 'Equity'], 0, 'ပေးရန်ကျန် — CL။', 'မကြာမီ ပေး။'],
      ['Working မှာ ဂဏန်းမှား၊ နည်းမှန် — ?', ['Method mark ရ', 'သုည', 'အပြည့်'], 0, 'နည်းမှန် အမှတ်။', 'Method။']
    ]
  })
};
