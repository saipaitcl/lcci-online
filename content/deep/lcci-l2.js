// LCCI Level 2 — detailed sections, extra examples, common mistakes, practice, extra quiz
const D = require('./_D');

module.exports = {
  'l2-01': D({
    deep: [
      ['Matching (Accruals) concept', 'ဝင်ငွေ နဲ့ အဲဒီဝင်ငွေ ရဖို့ သုံးခဲ့တဲ့ ကုန်ကျစရိတ်ကို <b>ကာလ တစ်ခုတည်း</b>မှာ မှတ်ရမယ်။ ငွေ ဘယ်တော့ ပေး/ရ လဲ မကြည့်ဘဲ "ဒီနှစ်အတွက်လား" ကိုပဲ ကြည့်တယ်။ ဒါကြောင့် ပေးခဲ့တဲ့ငွေ (Cash paid) နဲ့ Income statement charge က ကွာနိုင်တယ်။'],
      ['Expense account ကို T-account နဲ့ ညှိနည်း', 'Expense A/c မှာ — Dr ဘက် <b>Bank (ပေးငွေ)</b> + နှစ်ကုန် <b>Accrual c/d</b>၊ Cr ဘက် နှစ်ကုန် <b>Prepayment c/d</b> + <b>Income statement (balancing figure)</b>။ နှစ်စမှာ ယခင်နှစ်ရဲ့ Accrual b/d က Cr ဘက်၊ Prepayment b/d က Dr ဘက်မှာ ပေါ်တယ်။'],
      ['နှစ်စ + နှစ်ကုန် နှစ်ခုလုံး ရှိရင်', 'Charge = ပေးငွေ − နှစ်စ Accrual + နှစ်ကုန် Accrual + နှစ်စ Prepayment − နှစ်ကုန် Prepayment။ ယခင်နှစ်က Accrual ကို ဒီနှစ် ပေးလိုက်ရင် အဲဒီငွေက ယခင်နှစ်အတွက်မို့ ဒီနှစ် Charge ထဲက နုတ်တယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — နှစ်စ နဲ့ နှစ်ကုန် Accrual နှစ်ခုလုံး (လျှပ်စစ်ဖိုး)', steps: ['နှစ်စ Accrual b/d 70,000 (ယခင်နှစ် ဒီဇင်ဘာ မီးဖိုး)', 'နှစ်အတွင်း ပေးငွေ 960,000 (ယခင်နှစ် 70,000 ပါ)', 'နှစ်ကုန် Accrual 90,000'],
        tAccounts: [{ name: 'Electricity', dr: ['Bank 960,000', 'Accrual c/d 90,000'], cr: ['Accrual b/d 70,000', 'Income statement 980,000'] }],
        check: '960,000 − 70,000 + 90,000 = 980,000' },
      { t: 'ဥပမာ ၃ — Accrued income (အခန်းငှားခ ရရန်ကျန်)', steps: ['ဆိုင်ခန်း တစ်ခန်းကို လစဉ် 150,000 နဲ့ ငှား — တစ်နှစ် ရသင့် 1,800,000', 'နှစ်အတွင်း ရငွေ 1,500,000 (၂ လ မရသေး)', 'Accrued income 300,000 → Income statement Rent received 1,800,000', 'Financial position — Current asset 300,000'],
        check: 'ရငွေ 1,500,000 + ရရန်ကျန် 300,000 = 1,800,000' }
    ],
    err: [
      ['Prepayment ကို Expense ထဲ ပေါင်းတာ', 'Prepayment က နောက်နှစ်အတွက် — Expense ကို <b>နုတ်</b>'],
      ['Accrued expense ကို Current asset ထဲ ထည့်တာ', 'ပေးရန်ကျန် = <b>Current liability</b>'],
      ['နှစ်စ Accrual b/d ကို မေ့ပြီး ပေးငွေ အကုန် Expense လုပ်တာ', 'ယခင်နှစ်အတွက် ပေးတဲ့ငွေကို ဒီနှစ် Charge ထဲက <b>နုတ်</b>']
    ],
    prac: [
      ['Insurance — နှစ်စ Prepaid 40,000 · ပေးငွေ 520,000 · နှစ်ကုန် Prepaid 60,000။ Charge?', '40,000 + 520,000 − 60,000 = <b>500,000</b>'],
      ['Wages — ပေးငွေ 3,600,000 · နှစ်ကုန် ပေးရန်ကျန် 300,000။ Charge နဲ့ Financial position?', 'Charge <b>3,900,000</b> · Current liability <b>300,000</b>'],
      ['Commission received — ရငွေ 400,000 · နှစ်ကုန် ကြိုရ (နောက်နှစ်အတွက်) 50,000။ Income statement?', '400,000 − 50,000 = <b>350,000</b> · Income in advance 50,000 = Current liability']
    ],
    quiz: [
      ['နှစ်စ Accrual 30,000 · ပေးငွေ 400,000 · နှစ်ကုန် Accrual 50,000 — Charge?', ['380,000', '420,000', '480,000'], 1, '400 − 30 + 50 = 420 (ထောင်)။', 'နှစ်စ Accrual နုတ်၊ နှစ်ကုန် Accrual ပေါင်း။'],
      ['Income in advance က Financial position မှာ?', ['Current asset', 'Current liability', 'Capital'], 1, 'ကြိုရထားတာ — ဝန်ဆောင်မှု ပေးရဖို့ ကျန်တယ်။', 'ငွေ ရပြီးပေမဲ့ အလုပ် မပြီးသေးဘူး။'],
      ['Matching concept ရဲ့ အဓိပ္ပာယ်?', ['ငွေပေးတဲ့နေ့ မှတ်', 'ဝင်ငွေနဲ့ ကုန်ကျ ကာလ တူအောင် မှတ်', 'ဈေးနှုန်း မှန်'], 1, 'သက်ဆိုင်ရာ ကာလမှာ ဝင်ငွေနဲ့ ကုန်ကျ ကိုက်။', 'Matching = ကိုက်ညီ။']
    ]
  }),

  'l2-02': D({
    deep: [
      ['Depreciation ဘာလို့ ဖြစ်လဲ', 'ပစ္စည်း တန်ဖိုး လျော့တဲ့ အကြောင်း — <b>သုံးစွဲမှု</b> (ကား ကီလိုမီတာ)၊ <b>အချိန်ကြာ</b>၊ <b>ခေတ်နောက်ကျ</b> (ကွန်ပျူတာ Model ဟောင်း)၊ <b>ကုန်ဆုံး</b> (မိုင်း၊ Lease)။ မြေ (Land) ကို ပုံမှန်အားဖြင့် Depreciation မလုပ်ဘူး။'],
      ['Ledger entries — Account ၃ ခု', '<b>Asset at cost A/c</b> — ဝယ်ဈေး မပြောင်း။ <b>Accumulated depreciation A/c</b> — နှစ်စဉ် Cr ဘက် တိုး။ <b>Depreciation expense A/c</b> — နှစ်စဉ် Dr ပြီး Income statement သို့ ပိတ်။ Financial position မှာ Cost − Accumulated = <b>NBV</b>။'],
      ['ပစ္စည်း ရောင်းချ (Disposal)', '<b>Disposal A/c</b> ဖွင့်ပြီး — Dr Cost (Asset A/c ကနေ လွှဲ)၊ Cr Accumulated depreciation၊ Cr ရောင်းရငွေ။ ကျန်တဲ့ Balance = <b>Profit / Loss on disposal</b>။ ရောင်းရငွေ > NBV ဆိုရင် Profit၊ < NBV ဆိုရင် Loss။ Disposal နှစ်မှာ Depreciation ဘယ်လောက်တွက်လဲ (တစ်နှစ်လုံး / လအလိုက် / မတွက်) ကို မေးခွန်းရဲ့ Policy အတိုင်း လုပ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — လအလိုက် Depreciation (Straight-line)', steps: ['1 Apr မှာ Machine 2,400,000 ဝယ် · ၅ နှစ် · Residual 0', 'တစ်နှစ် = 480,000 → တစ်လ = 40,000', 'နှစ်ကုန် 31 Dec — Apr ကနေ Dec = ၉ လ', 'ပထမနှစ် Depreciation = 40,000 × 9 = 360,000'],
        check: 'NBV 31 Dec = 2,400,000 − 360,000 = 2,040,000' },
      { t: 'ဥပမာ ၃ — Disposal', steps: ['Van Cost 6,000,000 · Accumulated depreciation 3,800,000 → NBV 2,200,000', 'ငွေသား 1,900,000 နဲ့ ရောင်း'],
        tAccounts: [{ name: 'Disposal', dr: ['Van (cost) 6,000,000'], cr: ['Acc. depreciation 3,800,000', 'Cash 1,900,000', 'Loss on disposal 300,000'] }],
        check: 'ရောင်းရငွေ 1,900,000 < NBV 2,200,000 → Loss 300,000 (Income statement Expense)' }
    ],
    err: [
      ['Reducing balance ကို Cost ပေါ်မှာ နှစ်တိုင်း တွက်တာ', 'နှစ်တိုင်း <b>NBV</b> (Cost − Accumulated) ပေါ်မှာ % တွက်'],
      ['Depreciation entry မှာ Bank ကို Credit တာ', 'ငွေ မထွက် — Cr <b>Accumulated depreciation</b>'],
      ['Disposal မှာ ရောင်းရငွေ အကုန် Profit ထင်တာ', 'Profit = ရောင်းရငွေ − <b>NBV</b>']
    ],
    prac: [
      ['Equipment 1,800,000 · Residual 200,000 · ၈ နှစ် · Straight-line — တစ်နှစ်?', '(1,800,000 − 200,000) ÷ 8 = <b>200,000</b>'],
      ['Car 8,000,000 · Reducing 25% — နှစ် ၁ နဲ့ နှစ် ၂ Depreciation?', 'နှစ် ၁ — <b>2,000,000</b> · နှစ် ၂ — 6,000,000 × 25% = <b>1,500,000</b>'],
      ['Cost 900,000 · Acc. dep 650,000 · ရောင်းရငွေ 300,000 — Profit/Loss?', 'NBV 250,000 → <b>Profit 50,000</b>']
    ],
    quiz: [
      ['1 Oct ဝယ် · တစ်နှစ် Dep 120,000 · နှစ်ကုန် 31 Dec · လအလိုက် — ပထမနှစ်?', ['30,000', '90,000', '120,000'], 0, 'Oct–Dec ၃ လ = 120,000 × 3/12 = 30,000။', 'ဘယ်နှလ သုံးခဲ့လဲ ရေပါ။'],
      ['Disposal — NBV 500,000 · ရောင်းရငွေ 620,000', ['Loss 120,000', 'Profit 120,000', 'Profit 620,000'], 1, '620 − 500 = Profit 120 (ထောင်)။', 'ရောင်းရငွေ − NBV။'],
      ['Depreciation မလုပ်လေ့ရှိတဲ့ ပစ္စည်း?', ['Land', 'Building', 'Computer'], 0, 'မြေက သက်တမ်း မကုန်လို့ ပုံမှန် Depreciation မလုပ်။', 'အချိန်ကြာလည်း မဟောင်းတဲ့ ပစ္စည်း။']
    ]
  }),

  'l2-03': D({
    deep: [
      ['Irrecoverable debt ဆုံးဖြတ်ချိန်', 'ဝယ်သူ <b>ဒေဝါလီ</b>၊ <b>ဆက်သွယ်မရ</b>၊ ငွေတောင်းတာ အကြိမ်ကြိမ် မရ၊ တရားစွဲလည်း မရနိုင် — ဒီလို ခိုင်လုံတဲ့ အထောက်အထား ရှိမှ ဖျက်တယ်။ ဖျက်ပြီးနောက် ဝယ်သူ Account balance သုည ဖြစ်သွားတယ်။'],
      ['Specific vs General allowance', '<b>Specific</b> — ဝယ်သူ တစ်ယောက်ချင်း (ဥပမာ Ko Min 100,000 မရနိုင်) ကို သတ်မှတ်။ <b>General</b> — ကျန် Receivables ရဲ့ % (ယခင် အတွေ့အကြုံအရ)။ Allowance တွက်တဲ့အခါ Irrecoverable debt <b>ဖျက်ပြီးမှ</b> ကျန် Receivables ပေါ်မှာ % တွက်ရမယ်။'],
      ['Recovered debt — ဖျက်ပြီးမှ ပြန်ရ', 'ယခင်နှစ်က ဖျက်ထားတဲ့ ကြွေး ပြန်ရရင် — (၁) ဝယ်သူ A/c ကို ပြန်ဖွင့် (Dr Customer / Cr Irrecoverable debts recovered) (၂) ငွေလက်ခံ (Dr Bank / Cr Customer)။ Recovered ငွေက Income statement မှာ <b>Income</b> (သို့) Irrecoverable debts expense ကို လျော့။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Allowance account T-account', steps: ['နှစ်စ Allowance 120,000', 'နှစ်ကုန် Receivables (ဖျက်ပြီးနောက်) 3,000,000 · 5% = 150,000', 'တိုးငွေ 30,000 → Dr Irrecoverable debts expense'],
        tAccounts: [{ name: 'Allowance for irrecoverable debts', dr: ['Bal c/d 150,000'], cr: ['Bal b/d 120,000', 'Income statement 30,000'] }],
        check: 'Financial position — Receivables 3,000,000 − 150,000 = 2,850,000' },
      { t: 'ဥပမာ ၃ — Specific + General', steps: ['Receivables 5,200,000 · Ko Min 200,000 ဖျက်', 'Ma Aye 300,000 — Specific allowance (တစ်ဝက် မရနိုင်) 150,000', 'ကျန် (5,000,000 − 300,000) = 4,700,000 × 2% General = 94,000', 'စုစုပေါင်း Allowance = 150,000 + 94,000 = 244,000'],
        check: 'General % ကို Specific ပါပြီးသား ဝယ်သူ မပါဘဲ တွက်' }
    ],
    err: [
      ['Allowance % ကို ဖျက်မယ့်ကြွေး မနုတ်ခင် တွက်တာ', 'Irrecoverable debt <b>ဖျက်ပြီးမှ</b> ကျန်တဲ့ Receivables ပေါ်မှာ %'],
      ['Allowance balance အပြည့်ကို နှစ်တိုင်း Expense လုပ်တာ', '<b>တိုး/လျော့ ပမာဏ</b>ကိုသာ Income statement'],
      ['Allowance ကို Current liability အဖြစ်ပြတာ', 'Receivables ထဲက <b>နုတ်ပြ</b> (Current asset အောက်)']
    ],
    prac: [
      ['Receivables 2,500,000 · 100,000 ဖျက် · Allowance 4% · အဟောင်း 80,000 — Income statement မှာ ဘာတွေ?', 'Irrecoverable 100,000 · Allowance အသစ် 2,400,000 × 4% = 96,000 → တိုး <b>16,000</b> · စုစုပေါင်း Expense <b>116,000</b>'],
      ['Allowance အဟောင်း 200,000 · အသစ် 170,000 — Income statement?', 'လျော့ 30,000 → <b>Income / Expense ကို လျော့</b> (အမြတ် +30,000)'],
      ['ယခင်နှစ် ဖျက်ထားတဲ့ Ko Min 60,000 ပြန်ရ — Entry?', 'Dr Ko Min / Cr Irrecoverable debts recovered 60,000 · Dr Bank / Cr Ko Min 60,000']
    ],
    quiz: [
      ['Allowance ကို Financial position မှာ ဘယ်လို ပြလဲ?', ['Receivables ထဲက နုတ်', 'Current liability', 'Capital ထဲ'], 0, 'Receivables − Allowance = Net။', 'ရရန်ငွေ အမှန် ဘယ်လောက်လဲ ပြချင်တယ်။'],
      ['Receivables 4,000,000 · 5% · အဟောင်း 250,000 — ပြောင်းလဲမှု?', ['50,000 လျော့', '200,000 တိုး', '50,000 တိုး'], 0, '4,000,000 × 5% = 200,000 < 250,000 → 50,000 လျော့။', 'အသစ် − အဟောင်း။'],
      ['Recovered debt က အမြတ်ကို?', ['တိုး', 'လျော့', 'မထိ'], 0, 'ဆုံးပြီလို့ ထင်ထားတဲ့ငွေ ပြန်ရ — အမြတ် တိုး။', 'ငွေ ပြန်ရတာ ကောင်းတာလား။']
    ]
  }),

  'l2-04': D({
    deep: [
      ['Purchases ledger control account', 'ရောင်းသူ (Creditors) အားလုံးရဲ့ စုစုပေါင်း။ <b>Cr ဘက် (တိုး)</b> — Balance b/d, Credit purchases, Interest charged by suppliers။ <b>Dr ဘက် (လျော့)</b> — Bank paid, Discount received, Purchase returns, Contra။ Balance က Credit balance (ပေးရန်) ဖြစ်တယ်။'],
      ['Contra (Set-off)', 'တစ်ယောက်တည်းက ဝယ်သူရော ရောင်းသူပါ ဖြစ်နေရင် — ပေးရန်နဲ့ ရရန်ကို အချင်းချင်း ချေ။ Entry — <b>Dr Purchases ledger control / Cr Sales ledger control</b>။ ချေနိုင်တာ နှစ်ခုထဲက သေးတဲ့ ပမာဏ။'],
      ['Control နဲ့ Ledger စုစုပေါင်း မကိုက်ရင်', 'Day book ပေါင်းမှား (Control ကို ထိ) vs တစ်ယောက်ချင်း Account မှာ ပို့မှား (Ledger list ကို ထိ) — အမှား တစ်ခုစီက ဘယ်ဘက်ကို ထိလဲ ခွဲပြီး နှစ်ဘက်လုံး ပြင်ပြီးမှ ညီအောင် လုပ်ရတယ်။ စာမေးပွဲမှာ "Corrected control" နဲ့ "Corrected list" ဇယား ၂ ခု ပြရလေ့ရှိတယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Purchases ledger control', steps: ['Bal b/d 1,800,000 · Credit purchases 4,500,000', 'ငွေပေး 4,100,000 · Discount received 90,000 · Returns 160,000 · Contra 50,000'],
        tAccounts: [{ name: 'Purchases ledger control', dr: ['Bank 4,100,000', 'Discount 90,000', 'Returns 160,000', 'Contra 50,000', 'Bal c/d 1,900,000'], cr: ['Bal b/d 1,800,000', 'Purchases 4,500,000'] }],
        check: 'Cr 6,300,000 = Dr 4,400,000 + 1,900,000' },
      { t: 'ဥပမာ ၃ — Control နဲ့ List ညှိခြင်း', steps: ['Control balance 2,600,000 · ဝယ်သူ List စုစုပေါင်း 2,540,000', 'အမှား ၁ — Sales DB ကို 40,000 ပိုပေါင်းမိ → Control −40,000', 'အမှား ၂ — Ko Aung ကို 20,000 ပို့ဖို့ မေ့ → List +20,000'],
        table: [['', 'Control', 'List'], ['မူလ', '2,600,000', '2,540,000'], ['အမှား ၁', '(40,000)', ''], ['အမှား ၂', '', '20,000'], ['ပြင်ပြီး', '2,560,000', '2,560,000']],
        check: 'နှစ်ဘက် ညီ — 2,560,000' }
    ],
    err: [
      ['Cash sales ကို Sales ledger control ထဲ ထည့်တာ', 'Control က <b>အကြွေး</b>သာ'],
      ['Allowance for irrecoverable debts ကို Control ထဲ ထည့်တာ', 'Allowance က Control ထဲ <b>မပါ</b> — ဝယ်သူ ကြွေး မပြောင်းလို့'],
      ['Contra ကို ပမာဏ ကြီးတဲ့ဘက်နဲ့ ချေတာ', 'နှစ်ခုထဲက <b>သေးတဲ့</b> ပမာဏနဲ့ပဲ ချေ']
    ],
    prac: [
      ['Sales LC — Bal b/d 900,000 · Credit sales 2,600,000 · Receipts 2,300,000 · Returns 80,000 · Dishonoured 40,000 — Bal c/d?', '900 + 2,600 + 40 − 2,300 − 80 = <b>1,160,000</b>'],
      ['Ko Win က ဝယ်သူ (ကြွေး 120,000) ရော ရောင်းသူ (ပေးရန် 70,000) ပါ — Contra?', '<b>70,000</b> · Dr Purchases LC / Cr Sales LC'],
      ['Discount allowed 25,000 ကို Cash book ကနေ Control ကို မပို့မိ — Control ကို ဘယ်လို ပြင်?', 'Sales LC ကို <b>Cr 25,000</b> (လျော့)']
    ],
    quiz: [
      ['Purchases ledger control ရဲ့ ပုံမှန် Balance?', ['Debit', 'Credit', 'သုည'], 1, 'ရောင်းသူကို ပေးရန် — Credit balance။', 'Liability က ဘယ်ဘက်လဲ။'],
      ['Contra entry?', ['Dr Sales LC / Cr Purchases LC', 'Dr Purchases LC / Cr Sales LC', 'Dr Bank / Cr Sales'], 1, 'ပေးရန်လျော့ (Dr PLC)၊ ရရန်လျော့ (Cr SLC)။', 'နှစ်ဘက်လုံး လျော့တယ်။'],
      ['Day book ပေါင်းမှားက ဘာကို ထိလဲ?', ['Control account', 'ဝယ်သူ တစ်ယောက်ချင်း', 'မထိ'], 0, 'Day book စုစုပေါင်းကို Control ကို ပို့လို့။', 'စုစုပေါင်း ဘယ်ကို သွားလဲ။']
    ]
  }),

  'l2-05': D({
    deep: [
      ['Journal entry ရေးပုံ အဆင့် ၃ ဆင့်', '(၁) <b>မှတ်ခဲ့တာ</b> ဘာလဲ (Dr ? Cr ?) (၂) <b>မှန်ရမှာ</b> ဘာလဲ (Dr ? Cr ?) (၃) ကွာခြားချက်ကို ပြင်တဲ့ Entry ရေး။ Suspense ပါတဲ့ အမှားဆိုရင် ဘက်တစ်ဘက် ပျောက်နေတာကို Suspense နဲ့ ဖြည့်ပေးတယ်။'],
      ['Statement of corrected net profit', 'အမှားတစ်ခုချင်းကို "အမြတ်ကို ထိလား" စစ်။ Income / Expense Account ကို ထိရင်သာ အမြတ် ပြောင်း — Expense ကို လျော့ပြင်ရင် အမြတ် <b>တိုး</b>၊ Expense တိုးပြင်ရင် အမြတ် <b>လျော့</b>။ Asset/Liability ချင်းကြားပဲ ပြင်ရင် အမြတ် မပြောင်း။'],
      ['Suspense ကို Financial position မှာ', 'နှစ်ကုန်အထိ အမှား မတွေ့သေးရင် Suspense balance ကို ယာယီ Current asset (Dr) / Current liability (Cr) အဖြစ် ပြရတယ်။ ဒါပေမဲ့ ပုံမှန်မှာ ရှင်းတမ်း မထုတ်ခင် အမှား အားလုံး ရှာပြီး Suspense = 0 ဖြစ်ရမယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Journal entries (Suspense မပါ)', steps: ['Ko Aung ကို ရောင်းတာ 80,000 ကို Ko Aye A/c မှာ Dr မှတ်မိ (Commission)', 'Office computer 900,000 ကို Purchases A/c မှာ Dr မှတ်မိ (Principle)'],
        table: [['', 'Dr', 'Cr'], ['Ko Aung', '80,000', ''], ['  Ko Aye', '', '80,000'], ['Office equipment', '900,000', ''], ['  Purchases', '', '900,000']],
        check: 'ဒုတိယ အမှား ပြင်ရင် Purchases လျော့ → အမြတ် +900,000' },
      { t: 'ဥပမာ ၃ — Corrected net profit', steps: ['မူလ Net profit 2,400,000', 'Purchases ထဲ Computer 900,000 ပါနေ → +900,000', 'Rent 60,000 မမှတ်ခဲ့ → −60,000', 'Purchases 30,000 နည်းမှတ် → −30,000 · Commission အမှား → အမြတ် မထိ'],
        table: [['', 'ငွေ'], ['Net profit (မူလ)', '2,400,000'], ['+ Computer ကို Purchases က ဖယ်', '900,000'], ['− Rent', '(60,000)'], ['− Purchases undercast', '(30,000)'], ['Corrected net profit', '3,210,000']],
        check: '2,400 + 900 − 60 − 30 = 3,210 (ထောင်)' }
    ],
    err: [
      ['Commission error ကို အမြတ် ပြင်တာ', 'လူ Account ချင်း (Asset ↔ Asset) — အမြတ် <b>မထိ</b>'],
      ['Suspense balance ကို Income statement ထဲ ထည့်တာ', 'Suspense က <b>ယာယီ</b> — အမှားရှာပြီး ရှင်းရမယ်'],
      ['Journal ကို Narration မပါဘဲ ရေးတာ', 'Entry တိုင်းအောက်မှာ <b>ဘာကြောင့်</b> ပြင်လဲ ရေး']
    ],
    prac: [
      ['Wages 45,000 ကို Bank မှာပဲ Cr မှတ်ပြီး Wages A/c မှာ မမှတ် — Journal?', 'Dr <b>Wages 45,000</b> / Cr <b>Suspense 45,000</b>'],
      ['Sales DB ကို 20,000 ပိုပေါင်းမိ — Journal နဲ့ အမြတ်?', 'Dr <b>Sales 20,000</b> / Cr <b>Suspense 20,000</b> · အမြတ် <b>−20,000</b>'],
      ['Net profit 1,500,000 · Repairs ထဲ Machine 400,000 ပါ · Discount received 15,000 မမှတ် — Corrected?', '1,500 + 400 + 15 = <b>1,915,000</b>']
    ],
    quiz: [
      ['Error of principle ကို ပြင်ရင် အမြတ် ပြောင်းလား (Asset ကို Expense မှတ်မိ)?', ['တိုး', 'လျော့', 'မပြောင်း'], 0, 'Expense ကို ဖယ်ရင် အမြတ် တိုး။', 'Expense နည်းလာရင် ဘာဖြစ်မလဲ။'],
      ['Trial balance မှာ Dr ဘက် နည်းနေ — Suspense ဘယ်ဘက်မှာ ဖွင့်လဲ?', ['Dr', 'Cr', 'နှစ်ဘက်လုံး'], 0, 'နည်းနေတဲ့ Dr ဘက်ကို Suspense နဲ့ ဖြည့်။', 'နည်းတဲ့ဘက်ကို ဖြည့်ရမယ်။'],
      ['Ko Aung နေရာ Ko Aye မှတ်မိ — Suspense ပါလား?', ['ပါ', 'မပါ', 'တစ်ဝက်'], 1, 'Error of commission — Trial balance ညီ။', 'ပမာဏ မှန်၊ ဘက် ၂ ဘက် ရှိ။']
    ]
  }),

  'l2-06': D({
    deep: [
      ['Adjustments ကို ဇယားနဲ့ စီပါ', 'စာမေးပွဲမှာ Trial balance ဘေးမှာ ကော်လံ ၂ ခု ထပ်ဆွဲ — <b>Income statement ချိန်ညှိ</b> နဲ့ <b>Financial position ချိန်ညှိ</b>။ ချိန်ညှိ တစ်ခုချင်းကို ဖတ်တိုင်း နှစ်နေရာလုံး ချက်ချင်း ရေး (✓ ခြစ်)။ ဒါက မေ့ကျန်မှု အလျော့ဆုံး နည်းပါ။'],
      ['Income statement အစီအစဉ်', 'Sales → Cost of sales → <b>Gross profit</b> → Add: Other income (Discount received, Rent received, Profit on disposal, Allowance လျော့) → Less: Expenses (Wages, Rent, Insurance, Electricity, Depreciation, Irrecoverable debts, Allowance တိုး, Loss on disposal, Discount allowed, Carriage outwards) → <b>Net profit</b>။'],
      ['Financial position ပြည့်စုံ ပုံစံ', 'NCA (Cost / Acc. dep / NBV ကော်လံ ၃ ခု) → CA (Inventory, Receivables − Allowance, Prepayments, Bank, Cash) → CL (Payables, Accruals, Overdraft) → Net current assets → NCL (Loan) → Net assets → Capital (Opening + Profit − Drawings)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ချိန်ညှိ ၆ ခု ဇယား', steps: ['Closing inventory 1,250,000', 'Rent prepaid 100,000 · Electricity accrued 45,000', 'Equipment 3,000,000 · Dep 10% Straight-line', 'Irrecoverable 60,000 · Allowance 5% of Receivables (1,260,000 − 60,000)'],
        table: [['ချိန်ညှိ', 'Income statement', 'Financial position'], ['Closing inv.', 'CoS ထဲ နုတ် 1,250,000', 'CA 1,250,000'], ['Rent prepaid', 'Rent −100,000', 'CA 100,000'], ['Electricity', '+45,000', 'CL 45,000'], ['Depreciation', '300,000', 'Acc. dep +300,000'], ['Irrecoverable', '60,000', 'Receivables −60,000'], ['Allowance', '60,000 (1,200,000×5%)', 'Receivables −60,000']],
        check: 'ချိန်ညှိ တစ်ခုစီ — နှစ်နေရာ ✓✓' },
      { t: 'ဥပမာ ၃ — Equipment ကော်လံ ၃ ခု', steps: ['Equipment cost 3,000,000 · Acc. dep (နှစ်စ) 900,000 · ဒီနှစ် 300,000'],
        table: [['', 'Cost', 'Acc. dep', 'NBV'], ['Equipment', '3,000,000', '1,200,000', '1,800,000']],
        check: 'Acc. dep = 900,000 + 300,000 = 1,200,000' }
    ],
    err: [
      ['Depreciation ကို Income statement ထဲပဲ ထည့်ပြီး Financial position မှာ NBV မပြင်တာ', 'Acc. dep ကို <b>နှစ်နေရာလုံး</b> ပြင်'],
      ['Closing inventory ကို Income statement ထဲပဲ ထည့်တာ', 'Financial position <b>Current asset</b> ထဲလည်း ထည့်'],
      ['Discount received ကို Expenses ထဲ ထည့်တာ', 'Discount received = <b>Income</b> — Gross profit ပြီးနောက် ပေါင်း']
    ],
    prac: [
      ['Gross profit 2,800,000 · Discount received 40,000 · Expenses 1,600,000 · Dep 250,000 · Allowance လျော့ 10,000 — Net profit?', '2,800 + 40 + 10 − 1,600 − 250 = <b>1,000,000</b>'],
      ['Receivables 1,500,000 · Irrecoverable 100,000 · Allowance 3% — Financial position မှာ Net receivables?', '1,400,000 − 42,000 = <b>1,358,000</b>'],
      ['Machine 5,000,000 · Acc. dep နှစ်စ 1,800,000 · Reducing 20% — ဒီနှစ် Dep နဲ့ NBV?', 'Dep = 3,200,000 × 20% = <b>640,000</b> · NBV = <b>2,560,000</b>']
    ],
    quiz: [
      ['Allowance လျော့တာက Income statement မှာ?', ['Expense ထဲ', 'Income (အမြတ်တိုး)', 'မပါ'], 1, 'Allowance လျော့ — အမြတ် တိုး။', 'Allowance တိုးရင် Expense ဆိုရင် လျော့ရင်?'],
      ['NCA ကို Financial position မှာ ဘယ်ကော်လံ ၃ ခုနဲ့ ပြလဲ?', ['Cost · Acc. dep · NBV', 'Dr · Cr · Balance', 'Opening · Closing · Change'], 0, 'Cost − Acc. dep = NBV။', 'ဝယ်ဈေး၊ တန်ဖိုးလျော့ စုစုပေါင်း၊ ကျန်တန်ဖိုး။'],
      ['Carriage outwards က?', ['Cost of sales', 'Expense', 'Current asset'], 1, 'ရောင်းကုန်ပို့ခ — Expense။', 'Outwards = ထွက်သွားတဲ့ ကုန်။']
    ]
  }),

  'l2-07': D({
    deep: [
      ['Statement of affairs', 'နှစ်စ (သို့) နှစ်ကုန် ရက်တစ်ရက်မှာ Assets အားလုံး − Liabilities အားလုံး = <b>Capital</b>။ ပိုင်ရှင်ဆီက မေး၊ ဘဏ် Statement၊ ဝယ်သူ/ရောင်းသူ စာရင်း၊ စတော့ ရေတွက် — ရနိုင်သမျှ အချက်အလက်နဲ့ ပြင်ဆင်တယ်။'],
      ['Missing figure ရှာနည်း — Account ပြန်ဆောက်', 'Cash/Bank summary → ငွေပေး/ရ အမှန် · Receivables control → Credit sales · Payables control → Credit purchases · Expense A/c → Accrual/Prepayment ပါ Charge။ T-account ဆောက်ပြီး မသိတဲ့ ဂဏန်းကို <b>Balancing figure</b> အဖြစ် ရှာ။'],
      ['Mark-up နဲ့ Margin ပြောင်းနည်း', 'Mark-up 25% = ကုန်ကျ 100 ရင် အမြတ် 25 ၊ ရောင်းဈေး 125 → Margin = 25 ÷ 125 = <b>20%</b>။ Margin 20% = ရောင်းဈေး 100 မှာ အမြတ် 20 ၊ ကုန်ကျ 80 → Mark-up = 20 ÷ 80 = 25%။ CoS သိရင် Sales = CoS × (1 + Mark-up)၊ Sales သိရင် GP = Sales × Margin။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Credit purchases ရှာ', steps: ['Payables နှစ်စ 420,000 · နှစ်ကုန် 510,000', 'ရောင်းသူကို ပေးငွေ 3,100,000 · Discount received 30,000'],
        tAccounts: [{ name: 'Payables control', dr: ['Bank 3,100,000', 'Discount 30,000', 'Bal c/d 510,000'], cr: ['Bal b/d 420,000', 'Credit purchases ? = 3,220,000'] }],
        check: '3,100 + 30 + 510 − 420 = 3,220 (ထောင်)' },
      { t: 'ဥပမာ ၃ — Mark-up နဲ့ Sales ရှာ', steps: ['Opening inv 500,000 · Purchases 3,220,000 · Closing inv 620,000', 'CoS = 500,000 + 3,220,000 − 620,000 = 3,100,000', 'Mark-up 40% → Sales = 3,100,000 × 1.4 = 4,340,000', 'Gross profit = 1,240,000'],
        check: 'Margin = 1,240 ÷ 4,340 ≈ 28.6%' }
    ],
    err: [
      ['Mark-up နဲ့ Margin ကို ရောတာ', 'Mark-up — <b>ကုန်ကျ</b>ပေါ် % · Margin — <b>ရောင်းဈေး</b>ပေါ် %'],
      ['Net assets နည်းမှာ Capital introduced ကို မနုတ်တာ', 'နှစ်အတွင်း ထပ်ထည့်ငွေက အမြတ် <b>မဟုတ်</b> — နုတ်'],
      ['Cash sales ကို Receivables control ထဲ ထည့်တာ', 'Control မှာ <b>Credit sales</b>သာ']
    ],
    prac: [
      ['Mark-up 50% — Margin?', '50 ÷ 150 = <b>33⅓%</b>'],
      ['Receivables နှစ်စ 300,000 · နှစ်ကုန် 380,000 · ရငွေ 2,500,000 · Irrecoverable 20,000 — Credit sales?', '2,500 + 20 + 380 − 300 = <b>2,600,000</b>'],
      ['Capital နှစ်စ 4,200,000 · နှစ်ကုန် 5,000,000 · Drawings 900,000 · Capital introduced 300,000 — Profit?', '5,000 − 4,200 + 900 − 300 = <b>1,400,000</b>']
    ],
    quiz: [
      ['Margin 25% ဆိုရင် Mark-up?', ['20%', '25%', '33⅓%'], 2, '25 ÷ 75 = 33⅓%။', 'ရောင်းဈေး 100 ဆိုရင် ကုန်ကျ ဘယ်လောက်လဲ။'],
      ['Credit sales ရှာဖို့ ဘယ် Account ဆောက်မလဲ?', ['Receivables control', 'Payables control', 'Capital'], 0, 'ဝယ်သူ ကြွေး Account ပြန်ဆောက်။', 'အကြွေးရောင်း — ဝယ်သူ ဘက်။'],
      ['Statement of affairs ရဲ့ ရလဒ်?', ['Net profit', 'Capital', 'Sales'], 1, 'Assets − Liabilities = Capital။', 'A − L = ?']
    ]
  }),

  'l2-08': D({
    deep: [
      ['Accumulated fund ကို ရှာနည်း', 'နှစ်စ Accumulated fund = နှစ်စ Assets (ငွေ၊ ပစ္စည်း၊ ရရန် အသင်းဝင်ကြေး၊ Bar inventory) − နှစ်စ Liabilities (ကြိုရ အသင်းဝင်ကြေး၊ ပေးရန်ကျန်)။ Statement of affairs နဲ့ နည်းတူ။'],
      ['Bar / ကော်ဖီဆိုင် trading account', 'အသင်းမှာ ကုန်ရောင်းတဲ့ Bar ရှိရင် သီးသန့် <b>Bar trading account</b> ထုတ် — Bar sales − Cost of sales = Bar profit။ အဲဒီ Profit ကို I&E account ထဲ Income အဖြစ် တစ်ကြောင်းတည်း ထည့်။'],
      ['Life membership နဲ့ Entrance fees', '<b>Life membership</b> ကို တစ်ကြိမ်တည်း ရပေမဲ့ နှစ်ပေါင်းများစွာအတွက်မို့ Deferred income အဖြစ် ထားပြီး နှစ်စဉ် ခွဲ (ဥပမာ ၁၀ နှစ်) I&E ထဲ လွှဲ။ <b>Entrance fees</b> ကို အသင်း Policy အတိုင်း (I&E / Accumulated fund) ထည့်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Subscriptions T-account (နှစ်စ ရော နှစ်ကုန် ရော)', steps: ['နှစ်စ — ရရန်ကျန် (Arrears) 60,000 · ကြိုရ (Advance) 40,000', 'နှစ်အတွင်း ရငွေ 2,000,000', 'နှစ်ကုန် — Arrears 80,000 · Advance 50,000'],
        tAccounts: [{ name: 'Subscriptions', dr: ['Arrears b/d 60,000', 'I&E 2,010,000', 'Advance c/d 50,000'], cr: ['Advance b/d 40,000', 'Bank 2,000,000', 'Arrears c/d 80,000'] }],
        check: 'I&E = 2,000 − 60 + 40 + 80 − 50 = 2,010 (ထောင်) · Dr 2,120,000 = Cr 2,120,000' },
      { t: 'ဥပမာ ၃ — Bar trading account', steps: ['Bar sales 900,000', 'Bar inventory နှစ်စ 80,000 · ဝယ် 550,000 · နှစ်ကုန် 100,000', 'Bar CoS = 80,000 + 550,000 − 100,000 = 530,000', 'Bar profit = 370,000 → I&E ထဲ Income'],
        check: '900 − 530 = 370 (ထောင်)' }
    ],
    err: [
      ['Receipts & payments ကို I&E လို့ ထင်တာ', 'R&P = <b>ငွေ</b> အနှစ်ချုပ် (Accruals မပါ) · I&E = Accruals ပါ'],
      ['Non-current asset ဝယ်ငွေကို I&E ထဲ Expense လုပ်တာ', 'Asset ဝယ်ငွေ — R&P မှာ ပါ၊ I&E မှာ <b>Depreciation သာ</b>'],
      ['Bar sales နဲ့ Bar purchases ကို I&E ထဲ သီးသန့် ထည့်တာ', 'Bar trading account ထုတ်ပြီး <b>Bar profit</b> တစ်ကြောင်းတည်း ထည့်']
    ],
    prac: [
      ['နှစ်စ Arrears 30,000 · Advance 20,000 · ရငွေ 1,200,000 · နှစ်ကုန် Arrears 50,000 · Advance 10,000 — I&E Subscriptions?', '1,200 − 30 + 20 + 50 − 10 = <b>1,230,000</b>'],
      ['နှစ်စ — Cash 150,000 · Equipment 600,000 · Arrears 30,000 · Advance 20,000 · ပေးရန် 10,000 — Accumulated fund?', '150 + 600 + 30 − 20 − 10 = <b>750,000</b>'],
      ['Life membership 1,000,000 ရ · ၁၀ နှစ်ခွဲ — ဒီနှစ် I&E?', '<b>100,000</b> · ကျန် 900,000 Deferred']
    ],
    quiz: [
      ['နှစ်စ Arrears က Subscriptions T-account မှာ?', ['Dr b/d', 'Cr b/d', 'မပါ'], 0, 'ရရန် (Asset) — Dr ဘက် b/d။', 'Asset balance ဘယ်ဘက်လဲ။'],
      ['Bar profit ကို I&E မှာ?', ['Income တစ်ကြောင်း', 'Sales နဲ့ Purchases ခွဲ', 'Accumulated fund'], 0, 'Bar trading ရလဒ်ကို Income အဖြစ်။', 'အနှစ်ချုပ် တစ်ကြောင်း။'],
      ['I&E မှာ ငွေပို (Income > Expenditure) ကို?', ['Profit', 'Surplus', 'Capital'], 1, 'အသင်းမှာ Surplus လို့ ခေါ်။', 'အမြတ်မယူ အဖွဲ့ စကားလုံး။']
    ]
  })
};
