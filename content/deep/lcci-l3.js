// LCCI Level 3 — detailed sections, extra examples, common mistakes, practice, extra quiz
const D = require('./_D');

module.exports = {
  'l3-01': D({
    deep: [
      ['Partnership agreement မှာ ပါရမယ့်အရာ', 'Capital ဘယ်လောက်စီ ထည့်မလဲ၊ <b>Profit-sharing ratio</b>၊ <b>Interest on capital</b> %၊ <b>Partner salary</b>၊ <b>Interest on drawings</b> % (ပိုထုတ်သူကို တားဖို့)၊ Partner ဝင်/ထွက်ရင် ဘယ်လိုလုပ်မလဲ။ သဘောတူညီချက် မရှိရင် — အမြတ်ကို <b>အညီအမျှ</b> ခွဲ၊ Interest/Salary မပေး (အစိုးရ Partnership Act အရ)။'],
      ['Interest on drawings', 'Partner က နှစ်အတွင်း ငွေထုတ်ရင် အတိုး တောင်းလို့ရတယ်။ Interest on drawings ကို Appropriation account မှာ <b>ပေါင်း</b> (ခွဲဝေမယ့် အမြတ် တိုး) ပြီး Partner Current account မှာ <b>Dr</b>။ ဥပမာ ၆ လ အစောကြီး ထုတ်ရင် ထုတ်ငွေ × % × 6/12။'],
      ['Goodwill — Partner အသစ် ဝင်လာရင်', 'လုပ်ငန်းရဲ့ နာမည်၊ ဝယ်သူ၊ တည်နေရာ တန်ဖိုး (<b>Goodwill</b>) ကို Partner ဟောင်းတွေ အမြတ်ခွဲ အချိုး <b>အဟောင်း</b>နဲ့ Capital Cr ထည့်။ Goodwill ကို စာအုပ်ထဲ မထားချင်ရင် Partner အားလုံး (အသစ်ပါ) အမြတ်ခွဲ အချိုး <b>အသစ်</b>နဲ့ Capital Dr ပြီး ဖျက်။ ရလဒ် — Partner ဟောင်းတွေ Goodwill ရဲ့ ကိုယ့်ဝေစုကို ရ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Interest on drawings ပါတဲ့ Appropriation', steps: ['Net profit 5,000,000 · A, B ratio 1:1', 'Interest on drawings — A 60,000 · B 40,000', 'Interest on capital — A 400,000 · B 300,000 · Salary B 600,000'],
        table: [['', 'ငွေ'], ['Net profit', '5,000,000'], ['+ Interest on drawings (A 60 + B 40)', '100,000'], ['− Interest on capital (A 400 + B 300)', '(700,000)'], ['− Salary B', '(600,000)'], ['Residual (1:1)', '3,800,000'], ['A 1,900,000 · B 1,900,000', '']],
        check: '5,000 + 100 − 700 − 600 = 3,800 (ထောင်)' },
      { t: 'ဥပမာ ၃ — Partner Current account', steps: ['A — Bal b/d Cr 200,000 · Interest on capital 400,000 · Share 1,900,000', 'Drawings 1,500,000 · Interest on drawings 60,000'],
        tAccounts: [{ name: 'Current A/c — A', dr: ['Drawings 1,500,000', 'Int. on drawings 60,000', 'Bal c/d 940,000'], cr: ['Bal b/d 200,000', 'Int. on capital 400,000', 'Share of profit 1,900,000'] }],
        check: 'Cr 2,500,000 = Dr 1,560,000 + 940,000' }
    ],
    err: [
      ['Interest on drawings ကို Appropriation မှာ နုတ်တာ', 'ခွဲဝေမယ့် အမြတ်ကို <b>ပေါင်း</b> · Partner Current A/c မှာ Dr'],
      ['Partner salary နဲ့ Interest ကို Income statement Expense လုပ်တာ', 'ဒါတွေက <b>Appropriation</b> — ဝန်ထမ်းလစာ မဟုတ်'],
      ['Goodwill ဖျက်ရာမှာ အချိုး အဟောင်းနဲ့ Dr တာ', 'ဖျက်ရင် <b>အချိုး အသစ်</b> (Partner အားလုံး)']
    ],
    prac: [
      ['Net profit 3,000,000 · Interest on capital — X 200,000, Y 100,000 · Ratio 2:1 — Residual ခွဲဝေ?', 'Residual 2,700,000 → X <b>1,800,000</b> · Y <b>900,000</b>'],
      ['P က 1 Jul မှာ 400,000 ထုတ် · Interest on drawings 10% · နှစ်ကုန် 31 Dec — Interest?', '400,000 × 10% × 6/12 = <b>20,000</b>'],
      ['Goodwill 900,000 · A, B ratio 2:1 (ဟောင်း) · C ဝင်ပြီး 1:1:1 (သစ်) · Goodwill ဖျက် — A ရဲ့ Capital အသားတင် ပြောင်းလဲမှု?', 'Cr 600,000 (2/3) − Dr 300,000 (1/3) = <b>+300,000</b>']
    ],
    quiz: [
      ['Partnership agreement မရှိရင် အမြတ်ခွဲ?', ['Capital အချိုး', 'အညီအမျှ', 'အလုပ်ချိန် အချိုး'], 1, 'Partnership Act အရ အညီအမျှ။', 'သဘောတူညီချက် မရှိရင် အခြေခံ စည်းမျဉ်း။'],
      ['Interest on drawings က Partner Current A/c မှာ?', ['Dr', 'Cr', 'မပါ'], 0, 'Partner ပေးရမှာ — Dr။', 'Partner ကို ငွေ တောင်းတာ။'],
      ['Goodwill ကို Partner ဟောင်းတွေဆီ Cr ရာမှာ ဘာအချိုး?', ['အဟောင်း', 'အသစ်', 'Capital'], 0, 'ဖန်တီးခဲ့သူ — အချိုး အဟောင်း။', 'Goodwill ကို ဘယ်သူတွေ တည်ဆောက်ခဲ့လဲ။']
    ]
  }),

  'l3-02': D({
    deep: [
      ['Share အမျိုးအစား', '<b>Ordinary shares</b> — ကုမ္ပဏီ ပိုင်ရှင်၊ မဲပေးခွင့်၊ Dividend မသေချာ (အမြတ်အလိုက်)။ <b>Preference shares</b> — Dividend ပုံသေ % (ဥပမာ 8%)၊ Ordinary ထက် အရင် ရ၊ မဲပေးခွင့် များသောအားဖြင့် မရှိ။ Redeemable preference shares က Liability လို ဆက်ဆံ။'],
      ['Reserves အမျိုးအစား', '<b>Revenue reserves</b> — Retained earnings (Dividend ပေးလို့ရ)။ <b>Capital reserves</b> — Share premium၊ Revaluation reserve (Dividend ပေးလို့ မရ)။ Revaluation — မြေ/အဆောက်အဦ တန်ဖိုး တက်ရင် Dr Asset / Cr Revaluation reserve။'],
      ['Bonus issue နဲ့ Rights issue', '<b>Bonus issue</b> — Reserves ကို Share capital အဖြစ် ပြောင်း၊ ငွေ မဝင် (Dr Reserves / Cr Share capital)။ <b>Rights issue</b> — ရှိပြီးသား ရှယ်ယာရှင်တွေကို အချိုးအလိုက် ဈေးလျှော့ ရောင်း၊ ငွေဝင် (Dr Bank / Cr Share capital + Share premium)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Share issue at premium', steps: ['Ordinary shares 200,000 @ nominal 500 ကို 800 နဲ့ ထုတ်', 'Bank = 200,000 × 800 = 160,000,000', 'Share capital = 200,000 × 500 = 100,000,000', 'Share premium = 200,000 × 300 = 60,000,000'],
        check: 'Dr Bank 160M / Cr Share capital 100M / Cr Share premium 60M' },
      { t: 'ဥပမာ ၃ — Statement of changes in equity', steps: ['Share capital 100M · Share premium 60M · Retained earnings 25M (နှစ်စ)', 'Profit after tax 18M · Dividends paid 8M', 'Bonus issue 1 for 10 (Share premium ကနေ) = 10M'],
        table: [['', 'Share cap', 'Premium', 'Retained', 'Total'], ['နှစ်စ', '100M', '60M', '25M', '185M'], ['Profit', '', '', '18M', '18M'], ['Dividends', '', '', '(8M)', '(8M)'], ['Bonus issue', '10M', '(10M)', '', '0'], ['နှစ်ကုန်', '110M', '50M', '35M', '195M']],
        check: 'Bonus issue က Total equity မပြောင်း' }
    ],
    err: [
      ['Share premium ကို Dividend အဖြစ် ပေးတာ', 'Share premium = <b>Capital reserve</b> — Dividend ပေးလို့ မရ'],
      ['Bonus issue မှာ Bank ကို Dr တာ', 'Bonus issue — <b>ငွေ မဝင်</b>'],
      ['Proposed dividend (နှစ်ကုန်ပြီးမှ ကြေညာ) ကို Liability ထည့်တာ', 'နှစ်ကုန်ပြီးမှ ကြေညာတဲ့ Dividend က <b>မှတ်ချက် (Note)</b>သာ — Liability မဟုတ်']
    ],
    prac: [
      ['8% Preference shares 50,000,000 — တစ်နှစ် Preference dividend?', '<b>4,000,000</b>'],
      ['Land cost 30,000,000 ကို 42,000,000 အဖြစ် Revalue — Entry?', 'Dr Land 12,000,000 / Cr <b>Revaluation reserve</b> 12,000,000'],
      ['Rights issue 1 for 5 — ရှယ်ယာ 1,000,000 ရှိ · nominal 100 · ဈေး 150 — Bank နဲ့ Premium?', 'ရှယ်ယာ 200,000 → Bank <b>30,000,000</b> · Share capital 20,000,000 · Premium <b>10,000,000</b>']
    ],
    quiz: [
      ['Dividend ပေးလို့ရတဲ့ Reserve?', ['Retained earnings', 'Share premium', 'Revaluation reserve'], 0, 'Revenue reserve သာ ပေးလို့ရ။', 'အမြတ်က စုထားတာ ဘယ်ဟာလဲ။'],
      ['Bonus issue က Total equity ကို?', ['တိုး', 'လျော့', 'မပြောင်း'], 2, 'Reserve က Share capital ကို ရွှေ့ရုံ။', 'ငွေ မဝင်၊ မထွက်။'],
      ['Preference dividend ကို ဘယ်သူ အရင်ရလဲ?', ['Ordinary', 'Preference', 'တူတူ'], 1, 'Preference က ဦးစားပေး။', 'နာမည်ကိုက ဦးစားပေး (Preference)။']
    ]
  }),

  'l3-03': D({
    deep: [
      ['Investing activities အသေးစိတ်', 'Non-current asset <b>ဝယ်ငွေ</b> (−)၊ <b>ရောင်းရငွေ</b> (+ — Profit/Loss မဟုတ်၊ ရတဲ့ငွေ အပြည့်)၊ Investment ဝယ်/ရောင်း၊ <b>Interest / Dividends received</b>။ ဝယ်ငွေ မပေးထားရင် NCA cost ပြောင်းလဲမှုကနေ ရှာ — Closing cost = Opening + Purchases − Disposals (cost)။'],
      ['Financing activities အသေးစိတ်', 'Share issue ရငွေ (+ Share capital + Premium)၊ Loan / Debenture ရငွေ (+) / ပြန်ဆပ် (−)၊ <b>Dividends paid</b> (−)။ Dividends paid = Opening dividend payable + ကြေညာ − Closing payable။'],
      ['Tax paid ရှာနည်း', 'Tax liability T-account — Opening liability + Income statement tax charge − Closing liability = <b>Tax paid</b>။ ဒါကို Operating activities ထဲ (−) ထည့်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — NCA ဝယ်ငွေ ရှာ', steps: ['Equipment (NBV) နှစ်စ 4,000,000 · နှစ်ကုန် 4,600,000', 'ဒီနှစ် Depreciation 700,000 · ရောင်းတဲ့ ပစ္စည်း NBV 200,000', 'ဝယ်ငွေ = 4,600,000 + 700,000 + 200,000 − 4,000,000 = 1,500,000'],
        check: 'Opening 4,000 + ဝယ် 1,500 − Dep 700 − Disposal 200 = 4,600 (ထောင်)' },
      { t: 'ဥပမာ ၃ — Cash flow အပြည့် (အကျဉ်း)', steps: ['Operating 4,100,000 (l3-03 ဥပမာ ၁ မှ)', 'Investing — Equipment ဝယ် (1,500,000) · ရောင်းရငွေ 250,000', 'Financing — Share issue 2,000,000 · Loan ဆပ် (800,000) · Dividends (1,200,000)'],
        table: [['', 'ငွေ'], ['Net cash from operating', '4,100,000'], ['Net cash used in investing', '(1,250,000)'], ['Net cash from financing', '0'], ['Net increase in cash', '2,850,000'], ['Cash နှစ်စ', '650,000'], ['Cash နှစ်ကုန်', '3,500,000']],
        check: 'Financing = 2,000 − 800 − 1,200 = 0 · 4,100 − 1,250 + 0 = 2,850' }
    ],
    err: [
      ['Profit on disposal ကို Investing ထဲ ထည့်တာ', 'Investing မှာ <b>ရောင်းရငွေ အပြည့်</b> · Profit ကို Operating မှာ နုတ်'],
      ['Dividends ကြေညာငွေ ကို ပေးငွေ ထင်တာ', 'Dividends <b>paid</b> = ကြေညာ ± payable ပြောင်းလဲမှု'],
      ['Inventory တိုးရင် ပေါင်းတာ', 'Current asset တိုး = ငွေ ချုပ်ထား → <b>နုတ်</b>']
    ],
    prac: [
      ['Tax liability နှစ်စ 600,000 · Charge 900,000 · နှစ်ကုန် 700,000 — Tax paid?', '600 + 900 − 700 = <b>800,000</b>'],
      ['Profit before tax 3,000,000 · Dep 500,000 · Profit on disposal 100,000 · Receivables လျော့ 200,000 · Payables လျော့ 150,000 — Cash from operations (Tax မပါ)?', '3,000 + 500 − 100 + 200 − 150 = <b>3,450,000</b>'],
      ['Loan နှစ်စ 5,000,000 · နှစ်ကုန် 3,500,000 (ချေးငွေအသစ် မရှိ) — Financing?', 'Loan ဆပ် <b>(1,500,000)</b>']
    ],
    quiz: [
      ['Machine ရောင်းရငွေ 400,000 (Profit 50,000) — Investing မှာ?', ['+400,000', '+50,000', '+350,000'], 0, 'ရတဲ့ငွေ အပြည့်။', 'ဘဏ်ထဲ ဘယ်လောက် ဝင်လဲ။'],
      ['Payables လျော့ရင် Operating cash?', ['တိုး', 'လျော့', 'မပြောင်း'], 1, 'ရောင်းသူကို ပိုပေးလိုက်လို့ ငွေ လျော့။', 'ကြွေး ဆပ်လိုက်တာ။'],
      ['Dividends paid က ဘယ်အပိုင်း (IAS 7 မှာ ရွေးလို့ရပေမဲ့ LCCI မှာ ပုံမှန်)?', ['Operating', 'Investing', 'Financing'], 2, 'ပိုင်ရှင်တွေကို ပေးငွေ — Financing။', 'ငွေကြေး ရှာဖွေ/ပြန်ပေး။']
    ]
  }),

  'l3-04': D({
    deep: [
      ['Ratio တွက်ပြီး ဘယ်လို ရှင်းပြမလဲ — ၃ ဆင့်', '(၁) <b>ပြောင်းလဲမှု</b> ပြော — "Gross margin 33% ကနေ 30% ကျ" (၂) <b>အကြောင်းရင်း</b> ၂–၃ ခု — ဈေးလျှော့ရောင်း၊ ဝယ်ဈေးတက်၊ ကုန်ပစ္စည်း Mix ပြောင်း (၃) <b>အကြံပြု</b> — ပေးသွင်းသူ အသစ်ရှာ၊ ဈေးပြန်ညှိ။ ဂဏန်းတစ်ခုတည်း ပြောရုံ မလုံလောက်။'],
      ['Gearing ratio', 'Gearing = <b>Non-current liabilities ÷ (Equity + Non-current liabilities) × 100</b>။ 50% ကျော်ရင် High geared — ချေးငွေ အတိုး ပေးရ များ၊ အမြတ်ကျရင် အန္တရာယ် များ။ Low geared — လုံခြုံပေမဲ့ ကြီးထွားဖို့ ငွေ နည်းနိုင်။'],
      ['Investor ratios', '<b>EPS</b> = Profit after tax (− Preference dividend) ÷ Ordinary shares အရေ · <b>Dividend per share</b> · <b>Dividend cover</b> = EPS ÷ DPS (မြင့်ရင် Dividend ဆက်ပေးနိုင်ခြေ ကောင်း) · <b>P/E ratio</b> = Share price ÷ EPS။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Efficiency ratios', steps: ['Inventory 600,000 · CoS 7,300,000 → Inventory days = 600 ÷ 7,300 × 365 = 30 ရက်', 'Receivables 900,000 · Credit sales 10,950,000 → 900 ÷ 10,950 × 365 = 30 ရက်', 'Payables 800,000 · Credit purchases 7,300,000 → 800 ÷ 7,300 × 365 = 40 ရက်', 'Cash cycle = 30 + 30 − 40 = 20 ရက်'],
        check: 'Cash cycle တိုလေ ငွေလည်ပတ်မှု ကောင်းလေ' },
      { t: 'ဥပမာ ၃ — ROCE နဲ့ Gearing', steps: ['Profit before interest & tax 3,000,000', 'Equity 15,000,000 · Non-current liabilities 5,000,000', 'Capital employed = 20,000,000 → ROCE = 15%', 'Gearing = 5 ÷ 20 = 25% (Low geared)'],
        check: 'ROCE က ဘဏ်အတိုးနှုန်းထက် မြင့်ရင် ရင်းနှီးမှု တန်တယ်' }
    ],
    err: [
      ['Ratio တွက်ပြီး ရှင်းပြချက် မရေးတာ', 'Examiner က <b>ဘာကြောင့်</b> + <b>အကြံပြု</b> ကို အမှတ် ပေး'],
      ['Receivable days မှာ Total sales (Cash ပါ) နဲ့ စားတာ', '<b>Credit sales</b> နဲ့ စား (ရနိုင်ရင်)'],
      ['Current ratio မြင့်တိုင်း ကောင်းတယ် ထင်တာ', 'အရမ်း မြင့်ရင် ငွေ/စတော့ <b>အလဟဿ</b> ထားတာ ဖြစ်နိုင်']
    ],
    prac: [
      ['Profit after tax 6,000,000 · Ordinary shares 20,000,000 ရှယ်ယာ — EPS?', '6,000,000 ÷ 20,000,000 = <b>0.30</b> (တစ်ရှယ်ယာလျှင် 0.30)'],
      ['Equity 8,000,000 · Loan 12,000,000 — Gearing?', '12 ÷ 20 = <b>60%</b> (High geared)'],
      ['Inventory days 45 → 70 ရက် ဖြစ် — အကြောင်းရင်း ၂ ခု နဲ့ အကြံပြုချက်?', 'အကြောင်း — ရောင်းအား ကျ၊ စတော့ အလွန်အကျွံ ဝယ်/Model ဟောင်း ကျန်။ အကြံ — Slow-moving စတော့ Promotion နဲ့ ရှင်း၊ <b>ဝယ်ယူမှု Target level</b> နဲ့ ထိန်း']
    ],
    quiz: [
      ['Gearing 65% ဆိုတာ?', ['Low geared', 'High geared', 'ငွေလွယ်မှု ကောင်း'], 1, '50% ကျော် — ချေးငွေ အားကိုး များ။', 'ချေးငွေ အချိုး မြင့်တယ်။'],
      ['Dividend cover = EPS 0.60 ÷ DPS 0.20?', ['0.33', '3', '0.12'], 1, '0.60 ÷ 0.20 = 3 ဆ။', 'EPS ÷ DPS။'],
      ['Cash cycle = Inventory days + Receivable days − ?', ['Payable days', 'Current ratio', 'ROCE'], 0, 'ရောင်းသူကို ပေးချိန် ကြာလေ ငွေ ချုပ်ထား နည်းလေ။', 'ကိုယ် ပေးရမယ့် ရက်။']
    ]
  }),

  'l3-05': D({
    deep: [
      ['Direct vs Indirect costs', '<b>Direct</b> — ကုန်ချော တစ်ခုချင်းနဲ့ တိုက်ရိုက် ချိတ်လို့ရ (ကုန်ကြမ်း၊ စက်ကိုင်လုပ်သား လုပ်ခ၊ Royalty)။ <b>Indirect (Factory overheads)</b> — စက်ရုံ တစ်ခုလုံးအတွက် (စက်ရုံ ငှားခ၊ မီး၊ Supervisor လစာ၊ စက် Depreciation၊ စက်ပြင်)။ ရုံး/ရောင်းရေး ကုန်ကျက Manufacturing account <b>မပါ</b>။'],
      ['Apportionment — စက်ရုံ နဲ့ ရုံး ခွဲ', 'ဆိုင်ခ၊ မီး၊ Insurance ကို စက်ရုံ နဲ့ ရုံး မျှသုံးရင် မေးခွန်းရဲ့ အချိုး (ဥပမာ ¾ စက်ရုံ၊ ¼ ရုံး) နဲ့ ခွဲ — စက်ရုံ အပိုင်း Manufacturing account၊ ရုံး အပိုင်း Income statement။'],
      ['Factory profit (Transfer price)', 'တချို့ လုပ်ငန်းက စက်ရုံကုန်ချောကို "ဈေးကွက်ဈေး" (Production cost + %) နဲ့ Trading account ထဲ လွှဲ — <b>Factory profit</b> ကို Income statement မှာ ပေါင်း။ Closing finished goods ထဲက မသိရှိရသေး အမြတ် (Unrealised profit) ကို Provision နဲ့ နုတ်ရတယ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Overheads ခွဲဝေ', steps: ['Rent 1,200,000 · ¾ စက်ရုံ ¼ ရုံး', 'Electricity 800,000 · 60% စက်ရုံ', 'Factory supervisor 900,000 · Office salaries 700,000'],
        table: [['', 'Factory', 'Office'], ['Rent', '900,000', '300,000'], ['Electricity', '480,000', '320,000'], ['Salaries', '900,000', '700,000'], ['စုစုပေါင်း', '2,280,000', '1,320,000']],
        check: 'Factory → Manufacturing account · Office → Income statement' },
      { t: 'ဥပမာ ၃ — Finished goods နဲ့ Trading', steps: ['Production cost 6,200,000 (Manufacturing account မှ)', 'Finished goods နှစ်စ 700,000 · နှစ်ကုန် 900,000', 'CoS = 700,000 + 6,200,000 − 900,000 = 6,000,000', 'Sales 9,000,000 → Gross profit 3,000,000'],
        check: 'Production cost က Purchases နေရာမှာ ဝင်' }
    ],
    err: [
      ['Office salaries ကို Factory overheads ထဲ ထည့်တာ', 'ရုံးကုန်ကျ → <b>Income statement</b>'],
      ['WIP နှစ်စ/နှစ်ကုန် ကို ပြောင်းပြန် ပေါင်း/နုတ်', '<b>Opening WIP ပေါင်း · Closing WIP နုတ်</b>'],
      ['Raw materials inventory နဲ့ Finished goods ကို ရောတာ', 'ကုန်ကြမ်း → Prime cost · ကုန်ချော → <b>Trading account</b>']
    ],
    prac: [
      ['Raw materials နှစ်စ 300,000 · ဝယ် 2,500,000 · Carriage in 50,000 · နှစ်ကုန် 350,000 — Materials consumed?', '300 + 2,500 + 50 − 350 = <b>2,500,000</b>'],
      ['Prime cost 4,000,000 · Factory OH 1,800,000 · WIP နှစ်စ 200,000 · နှစ်ကုန် 300,000 — Production cost?', '4,000 + 1,800 + 200 − 300 = <b>5,700,000</b>'],
      ['Insurance 600,000 · ⅔ စက်ရုံ — Manufacturing ထဲ ဘယ်လောက်?', '<b>400,000</b> · ရုံး 200,000 Income statement']
    ],
    quiz: [
      ['Factory supervisor လစာ က?', ['Direct labour', 'Factory overhead', 'Office expense'], 1, 'ကုန်ချော တစ်ခုချင်း မဟုတ် — Overhead။', 'စက်ကိုင် မဟုတ်၊ ကြီးကြပ်သူ။'],
      ['Production cost က ဘယ်ကို သွားလဲ?', ['Trading account (Purchases နေရာ)', 'Financial position', 'Capital'], 0, 'ကုန်ချော ကုန်ကျ — CoS ထဲ။', 'ဝယ်ကုန်လို ဆက်ဆံ။'],
      ['Royalty (ထုတ်လုပ်တဲ့ တစ်ခုချင်းအလိုက်) က?', ['Direct expense', 'Overhead', 'Office'], 0, 'ကုန်ချော အလိုက် ပေး — Direct။', 'တစ်ခုချင်းနဲ့ ချိတ်လို့ရ။']
    ]
  }),

  'l3-06': D({
    deep: [
      ['Qualitative characteristics', 'ဘဏ္ဍာရေး အချက်အလက် ကောင်းဖို့ — <b>Relevance</b> (ဆုံးဖြတ်ချက်ကို အထောက်အကူ)၊ <b>Faithful representation</b> (အမှန်၊ ပြည့်စုံ၊ ဘက်မလိုက်)၊ ပြီးတော့ ထပ်ဆောင်း — <b>Comparability</b>၊ <b>Verifiability</b>၊ <b>Timeliness</b>၊ <b>Understandability</b>။'],
      ['Concept အချင်းချင်း ပဋိပက္ခ', 'ဥပမာ — <b>Prudence vs Accruals</b> (ရမယ်လို့ ယုံတဲ့ဝင်ငွေကို မှတ်မလား)၊ <b>Relevance vs Reliability</b> (လက်ရှိဈေး သုံးမလား Historical cost)။ စာမေးပွဲမှာ "ဘယ် Concept ကို ဦးစားပေးမလဲ၊ ဘာကြောင့်" ကို ဥပမာနဲ့ ရှင်းပြနိုင်ရမယ်။'],
      ['Going concern မဟုတ်ရင်', 'လုပ်ငန်း ပိတ်တော့မယ်ဆိုရင် Assets ကို <b>Break-up value</b> (အခုချက်ချင်း ရောင်းရမယ့်ဈေး) နဲ့ ပြရတယ်၊ NBV နဲ့ မဟုတ်။ Non-current ကို Current အဖြစ် ပြောင်းပြ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Concept ဖော်ထုတ်ခြင်း', steps: ['ပိုင်ရှင်က အိမ်မီးဖိုး 50,000 ကို ဆိုင်ငွေနဲ့ ပေး → Drawings (<b>Business entity</b>)', 'ကွန်ပျူတာ Depreciation ကို ဒီနှစ် Straight-line၊ နောက်နှစ် Reducing မပြောင်း (<b>Consistency</b>)', 'ဒီဇင်ဘာ ဆိုင်ခ ဇန်နဝါရီမှ ပေး → Accrual (<b>Accruals</b>)', 'ဝယ်သူ တစ်ယောက် တရားစွဲမယ်လို့ ခြိမ်း → ဖြစ်နိုင်ခြေ မြင့်ရင် Provision (<b>Prudence</b>)'],
        check: 'Concept + ဘာကြောင့် + စာရင်းအပေါ် သက်ရောက်မှု — ၃ ခု ပြော' },
      { t: 'ဥပမာ ၃ — Inventory တစ်ခုချင်း Cost/NRV', steps: ['A — Cost 200,000 · NRV 260,000 → 200,000', 'B — Cost 150,000 · NRV 120,000 → 120,000', 'C — Cost 90,000 · NRV 90,000 → 90,000'],
        table: [['ပစ္စည်း', 'Cost', 'NRV', 'တန်ဖိုး'], ['A', '200,000', '260,000', '200,000'], ['B', '150,000', '120,000', '120,000'], ['C', '90,000', '90,000', '90,000'], ['စုစုပေါင်း', '440,000', '470,000', '410,000']],
        check: 'တစ်ခုချင်း နိမ့်တာ ယူ (410,000) — စုစုပေါင်း နှိုင်းတာ (440,000) မဟုတ်' }
    ],
    err: [
      ['Cost/NRV ကို စုစုပေါင်းချင်း နှိုင်းတာ', '<b>ပစ္စည်း တစ်ခုချင်း</b> (သို့) အုပ်စုချင်း နှိုင်း'],
      ['Concept နာမည် ပြောပြီး ရှင်းပြချက် မပါတာ', 'နာမည် + <b>အဓိပ္ပာယ်</b> + <b>ဥပမာ</b>'],
      ['Prudence ကို "အမြတ် နည်းအောင် တမင်လုပ်" ထင်တာ', 'Prudence = <b>သတိကြီး</b> — Asset/ဝင်ငွေ ပိုမပြ၊ တမင် Hidden reserve မလုပ်']
    ],
    prac: [
      ['ပိုင်ရှင် ကိုယ်ပိုင်ကားကို လုပ်ငန်းစာရင်း Motor vehicles ထဲ ထည့်ထား — ဘာ Concept ချိုးဖောက်လဲ?', '<b>Business entity</b> — ကားကို ဖယ်၊ လုပ်ငန်းသုံး ရင် Capital introduced အဖြစ်'],
      ['Item X — Cost 80,000 · ရောင်းဈေး 95,000 · ပြင်ခ 20,000 — Inventory တန်ဖိုး?', 'NRV = 75,000 < Cost → <b>75,000</b>'],
      ['ဘာကြောင့် Historical cost ကို သုံးလဲ — အားသာ/အားနည်း တစ်ခုစီ', 'အားသာ — <b>Verifiable</b> (ဘောင်ချာနဲ့ စစ်လို့ရ) · အားနည်း — ငွေကြေးဖောင်းပွမှုမှာ <b>လက်ရှိတန်ဖိုး မပြ</b>']
    ],
    quiz: [
      ['လုပ်ငန်း ပိတ်တော့မယ် — Assets ကို?', ['NBV', 'Break-up value', 'Historical cost'], 1, 'Going concern မဟုတ်ရင် ချက်ချင်းရောင်းဈေး။', 'ဆက်မလုပ်တော့ရင် အခု ဘယ်လောက် ရမလဲ။'],
      ['Faithful representation ရဲ့ အဓိပ္ပာယ်?', ['အမှန်၊ ပြည့်စုံ၊ ဘက်မလိုက်', 'မြန်မြန်ထုတ်', 'လှလှပပ'], 0, 'အမှန်အတိုင်း ဖော်ပြ။', 'Faithful = သစ္စာရှိ။'],
      ['A cost 50 NRV 70 · B cost 60 NRV 40 — Inventory စုစုပေါင်း?', ['90', '110', '100'], 0, '50 + 40 = 90။', 'တစ်ခုချင်း နိမ့်တာ။']
    ]
  }),

  'l3-07': D({
    deep: [
      ['Departmental income statement ပုံစံ', 'ကော်လံ တစ်ခုစီ = ဌာန တစ်ခု + Total ကော်လံ။ အပေါ်ပိုင်း Trading (Sales − CoS = GP) ကို ဌာနအလိုက် တိုက်ရိုက်၊ အောက်ပိုင်း Expenses ကို Direct ဆိုရင် တိုက်ရိုက်၊ Shared ဆိုရင် Basis နဲ့ ခွဲ။ Total ကော်လံ ညီ/မညီ စစ်ရလွယ်တယ်။'],
      ['Basis ရွေးနည်း', 'ကုန်ကျစရိတ် ဖြစ်ပေါ်စေတဲ့ အကြောင်းနဲ့ ကိုက်တဲ့ Basis — ဆိုင်ခ/မီး → <b>ဧရိယာ</b>၊ ဝန်ထမ်းစရိတ် → <b>လူအရေ</b>၊ ကြော်ငြာ/Discount allowed → <b>Sales</b>၊ Insurance of inventory → <b>Inventory တန်ဖိုး</b>၊ စက် Depreciation → <b>စက်တန်ဖိုး</b>။'],
      ['ပိတ်မလား ဆုံးဖြတ်ချက် — ငွေကြေး မဟုတ်တဲ့ အချက်', 'Contribution အပြင် — <b>ဆက်စပ်ရောင်းအား</b> (Repair ပိတ်ရင် Laptop ရောင်းအား ကျနိုင်)၊ ဝန်ထမ်း စိတ်ဓာတ်၊ Brand ဂုဏ်၊ နေရာ အသုံးချ အခြားနည်း (နေရာကို ငှားလို့ရလား)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Basis အမျိုးမျိုး', steps: ['Staff welfare 600,000 · ဝန်ထမ်း A 6 · B 3 · C 3', 'Advertising 480,000 · Sales A 8M · B 4M · C 4M'],
        table: [['', 'A', 'B', 'C'], ['Staff welfare (6:3:3)', '300,000', '150,000', '150,000'], ['Advertising (8:4:4)', '240,000', '120,000', '120,000']],
        check: '300 + 150 + 150 = 600 · 240 + 120 + 120 = 480' },
      { t: 'ဥပမာ ၃ — ပိတ်ရင် ဘာဖြစ်မလဲ', steps: ['Training ဌာန Contribution 200,000 · ခွဲဝေထားတဲ့ Rent 300,000 → Loss 100,000', 'ပိတ်ရင် Rent 300,000 ဆက်ပေးရ (တခြားဌာနတွေ ထမ်း)', 'လုပ်ငန်း စုစုပေါင်း အမြတ် — 1,900,000 → 1,700,000'],
        check: 'Contribution အပေါင်းဆိုရင် ပိတ်ခြင်းက အမြတ်ကို လျော့' }
    ],
    err: [
      ['Direct cost ကိုပါ Basis နဲ့ ခွဲတာ', 'Direct cost → <b>သက်ဆိုင်ရာ ဌာန တိုက်ရိုက်</b>'],
      ['Loss ပြတဲ့ ဌာန ပိတ်ရင် Shared cost ပါ ပျောက်မယ် ထင်တာ', 'Shared cost <b>ဆက်ရှိ</b> — ကျန်ဌာနတွေ ထမ်းရ'],
      ['Total ကော်လံ မထည့်တာ', 'Total ကော်လံက <b>အဖြေစစ်</b> ရလွယ်']
    ],
    prac: [
      ['Rent 900,000 · ဧရိယာ X 400 · Y 200 · Z 300 m² — ခွဲဝေ?', 'စုစုပေါင်း 900 → X <b>400,000</b> · Y <b>200,000</b> · Z <b>300,000</b>'],
      ['ဌာန Sales 3,000,000 · CoS 2,100,000 · Direct exp 500,000 · Shared 450,000 — Contribution နဲ့ Net?', 'Contribution <b>400,000</b> · Net <b>(50,000)</b>'],
      ['အထက်က ဌာနကို ပိတ်ရင် လုပ်ငန်း စုစုပေါင်း အမြတ် ဘယ်လောက် ပြောင်း?', 'Contribution 400,000 ဆုံး → <b>−400,000</b> (Shared 450,000 ဆက်ရှိ)']
    ],
    quiz: [
      ['Insurance of inventory ကို ဘာ Basis?', ['Inventory တန်ဖိုး', 'ဧရိယာ', 'လူအရေ'], 0, 'အာမခံ ပမာဏက Inventory တန်ဖိုး အပေါ် မူတည်။', 'ဘာကို အာမခံထားလဲ။'],
      ['Contribution = ?', ['Sales − Direct costs', 'Sales − All costs', 'GP − Shared'], 0, 'ဌာနရဲ့ တိုက်ရိုက် ထည့်ဝင်မှု။', 'Shared မပါ။'],
      ['ငွေကြေး မဟုတ်တဲ့ အချက် ဥပမာ?', ['ဆက်စပ်ရောင်းအား', 'Rent', 'CoS'], 0, 'ဌာနတစ်ခု ပိတ်ရင် တခြားဌာနရောင်းအား ထိနိုင်။', 'ကိန်းဂဏန်း မဟုတ်တဲ့ သက်ရောက်မှု။']
    ]
  }),

  'l3-08': D({
    deep: [
      ['မေးခွန်း ဖတ်နည်း', 'မေးခွန်းရဲ့ <b>နောက်ဆုံး စာကြောင်း</b> (Required) ကို အရင်ဖတ် — ဘာထုတ်ရမလဲ သိပြီးမှ အချက်အလက် ဖတ်။ Notes (a), (b), (c) တစ်ခုချင်းကို ✓ ခြစ်ပြီး ဘယ်မှာ သုံးပြီးလဲ မှတ်။ "Prepare", "Calculate", "Explain", "Evaluate" — Verb အလိုက် အဖြေပုံစံ ကွာ။'],
      ['Command words', '<b>State / List</b> — အချက်ပဲ · <b>Explain</b> — အချက် + ဘာကြောင့် · <b>Discuss / Evaluate</b> — အားသာ/အားနည်း နှစ်ဘက် + ကောက်ချက် · <b>Calculate</b> — Working + အဖြေ + ယူနစ် (฿/%/ရက်) · <b>Prepare</b> — ခေါင်းစဉ် အပြည့်နဲ့ ပုံစံကျ ရှင်းတမ်း။'],
      ['Presentation က အမှတ်', 'ဂဏန်း ကော်လံ ညီညီ၊ အနုတ်ကို (ကွင်း) ထဲ၊ Sub-total မျဉ်း၊ Total မျဉ်းနှစ်ထပ်။ Working ကို အဖြေ စာရွက်အောက်/ဘေးမှာ နံပါတ်တပ်ပြီး (W1, W2) ပြ — ရှင်းတမ်းထဲမှာ W1 လို့ ညွှန်း။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Explain vs State', steps: ['State — "Prudence"', 'Explain — "Prudence ဆိုတာ ဆုံးရှုံးမှုကို ကြိုမှတ်ပြီး အမြတ်ကို သေချာမှ မှတ်တာ။ ဥပမာ Inventory ကို Cost နဲ့ NRV နိမ့်တာနဲ့ ပြတယ်။"', 'Explain မေးရင် State လောက်ဖြေရင် အမှတ် ⅓ လောက်ပဲ ရ'],
        check: 'Verb ကို အမြဲ ကြည့်ပြီး အဖြေ အရှည် ချိန်' },
      { t: 'ဥပမာ ၃ — Working ပြပုံ', steps: ['ရှင်းတမ်းထဲ — Rent ......... 600,000 (W1)', 'W1 — ပေးငွေ 650,000 − Prepaid 50,000 = 600,000', 'အဖြေ မှားလည်း W1 မှန်ရင် Method mark ရ'],
        check: 'Working မရှိရင် ဂဏန်း မှားတာနဲ့ အမှတ် ၀' }
    ],
    err: [
      ['Required ကို မဖတ်ဘဲ ရှင်းတမ်း အပြည့် ရေးတာ', 'Required မှာ <b>Income statement ပဲ</b> မေးရင် Financial position မရေးနဲ့ — အချိန် ဖြုန်း'],
      ['မေးခွန်းတစ်ခုမှာ အချိန် လွန်သုံးတာ', 'Time limit ပြည့်ရင် <b>နောက်မေးခွန်း ဆက်</b> — နောက်မှ ပြန်လာ'],
      ['ဘောပင် နီ/စိမ်း၊ Pencil နဲ့ ဖြေတာ', 'Examiner မှတ်ချက် ရေးတဲ့ အရောင်နဲ့ မရော — <b>အပြာ/အမည်း</b>']
    ],
    prac: [
      ['၂ နာရီ စာမေးပွဲ · ၁၀၀ မှတ် · 25 မှတ် မေးခွန်း — အချိန်?', '120 ÷ 100 = 1.2 မိနစ် × 25 = <b>30 မိနစ်</b>'],
      ['"Evaluate the use of Straight-line depreciation" — အဖြေ ဖွဲ့စည်းပုံ?', 'အဓိပ္ပာယ် → <b>အားသာ</b> ၂ ချက် (ရိုးရှင်း၊ နှစ်စဉ် တူ) → <b>အားနည်း</b> ၂ ချက် (သုံးစွဲမှု မပြ၊ ပြင်ခ နောက်နှစ်တွေ တိုး) → <b>ကောက်ချက်</b>'],
      ['Past paper တစ်စုံ ဖြေပြီး ဘာလုပ်ရမလဲ?', 'Mark scheme နဲ့ <b>ကိုယ်တိုင် အမှတ်ပေး</b> → မှားတဲ့ Topic စာရင်းလုပ် → အဲဒီ သင်ခန်းစာ ပြန်ဖတ် + ဥပမာ ပြန်တွက်']
    ],
    quiz: [
      ['"Explain" မေးရင်?', ['အချက်ပဲ', 'အချက် + ဘာကြောင့်', 'ဂဏန်းပဲ'], 1, 'State ထက် ပိုရှည် — အကြောင်းပြချက် ပါရမယ်။', 'ရှင်းပြ = ဘာကြောင့်။'],
      ['မေးခွန်းကို ဘယ်ကနေ အရင် ဖတ်သင့်လဲ?', ['Required (နောက်ဆုံး)', 'Note (a)', 'ခေါင်းစဉ်'], 0, 'ဘာထုတ်ရမလဲ အရင်သိ။', 'ရည်မှန်းချက် အရင်။'],
      ['ရှင်းတမ်းမှာ အနုတ်ဂဏန်းကို?', ['(ကွင်း) ထဲ', 'အနီရောင်', 'မျဉ်းတား'], 0, 'Accounting စံ — (100,000)။', 'စာရင်းကိုင် စံပုံစံ။']
    ]
  })
};
