// LCCI Level 3 (Advanced) infographics
module.exports = {
  'a3-01': [
    { type: 'flow', title: 'Partner အသစ် ဝင်တဲ့ အဆင့် ၄ ဆင့်', steps: [
      { i: '🏠', t: 'Revaluation', d: 'Asset ယနေ့တန်ဖိုး', c: 'teal' }, { i: '⚖️', t: 'အမြတ်ခွဲ', d: 'အချိုးဟောင်း', c: 'navy' },
      { i: '⭐', t: 'Goodwill', d: 'Cr ဟောင်း · Dr သစ်', c: 'gold' }, { i: '💰', t: 'ငွေထည့်', d: 'Partner အသစ်', c: 'green' }] },
    { type: 'grid', align: ['', 'r', 'r', 'r'], title: 'Capital accounts — Ma Hla (C) ဝင်ပြီး', head: ['', 'A', 'B', 'C'], rows: [
      ['အစ / ထည့်ငွေ', '5,000,000', '4,000,000', '3,000,000'], ['Revaluation (3:2)', '480,000', '320,000', '—'], ['Goodwill Cr (3:2)', '900,000', '600,000', '—'],
      ['Goodwill Dr (2:2:1)', '(600,000)', '(600,000)', '(300,000)'], ['<b>အသစ်</b>', '<b>5,780,000</b>', '<b>4,320,000</b>', '<b>2,700,000</b>']] },
    { type: 'chart', kind: 'bar', title: 'အမြတ်ခွဲ အချိုး — ဟောင်း vs သစ် (%)', labels: ['A', 'B', 'C'], series: [{ n: 'အချိုးဟောင်း 3:2', v: [60, 40, 0], c: 'navy' }, { n: 'အချိုးသစ် 2:2:1', v: [40, 40, 20], c: 'gold' }],
      note: 'A ပဲ 20% စွန့် (Sacrifice) — ဒါကြောင့် C ရဲ့ Goodwill ဝေစု 300,000 က A ဆီ သွား။' },
    { type: 'vs', title: 'ဝင်ခြင်း vs ထွက်ခြင်း', a: { t: 'Admission (ဝင်)', c: 'green', items: ['Revaluation + Goodwill (အချိုးဟောင်း)', 'အသစ်က Capital ငွေ ထည့်', 'Goodwill ဖျက် — အချိုးသစ်'] },
      b: { t: 'Retirement (ထွက်)', c: 'red', items: ['Revaluation + Goodwill (အချိုးဟောင်း)', 'ပေးရန် = Capital + Current + ဝေစု', 'Bank (သို့) Loan account'] } }
  ],
  'a3-02': [
    { type: 'flow', title: 'ဖျက်သိမ်း အဆင့်', steps: [
      { i: '📦', t: 'Asset → Realisation', d: 'Bank မပါ', c: 'navy' }, { i: '💵', t: 'ရောင်း', d: 'ရငွေ Cr', c: 'green' }, { i: '🧾', t: 'ကြွေးဆပ်', d: 'Discount ရ', c: 'teal' },
      { i: '➗', t: 'Profit/Loss ခွဲ', d: 'အမြတ်ခွဲ အချိုး', c: 'gold' }, { i: '🏁', t: 'Capital ပေး', d: 'Bank = 0', c: 'purple' }] },
    { type: 'tacc', title: 'Realisation account', accounts: [{ name: 'Realisation', dr: [['Equipment', 2000000], ['Inventory', 1200000], ['Receivables', 800000], ['Bank — expenses', 50000], ['Bank — payables', 880000]], cr: [['Payables', 900000], ['Bank — Equipment', 1500000], ['Bank — Inventory', 1000000], ['Bank — Receivables', 750000], ['Loss — A', 390000], ['Loss — B', 390000]] }],
      note: 'Dr 4,930,000 = Cr 4,930,000 · Loss 780,000 ကို A:B 1:1 ခွဲ' },
    { type: 'chart', kind: 'bar', title: 'စာအုပ်တန်ဖိုး vs ရောင်းရငွေ (฿ ထောင်)', labels: ['Equipment', 'Inventory', 'Receivables'], series: [{ n: 'စာအုပ်တန်ဖိုး', v: [2000, 1200, 800], c: 'navy' }, { n: 'ရောင်းရငွေ', v: [1500, 1000, 750], c: 'red' }] },
    { type: 'stmt', title: 'Bank account — ပိတ်ခြင်း', co: 'A & B Partnership', cols: 1, lines: [
      ['Opening balance', 500000, ''], ['Proceeds from assets', 3250000, '', 'i'], ['Realisation expenses', -50000, '', 'i'], ['Payables settled', -880000, '', 'i'], ['Available for partners', 2820000, '', 'b u'],
      ['Paid to A (2,000,000 − 390,000)', -1610000, '', 'i'], ['Paid to B (1,600,000 − 390,000)', -1210000, '', 'i'], ['Closing balance', 0, '', 'b uu']] }
  ],
  'a3-03': [
    { type: 'stmt', title: 'Statement of profit or loss', sub: 'for the year ended 31 December 2026', co: 'PM Holdings Ltd', cols: 1, lines: [
      ['Revenue', 20000000, '', 'b'], ['Cost of sales', -12000000, ''], ['Gross profit', 8000000, '', 'b u'], ['Distribution costs', -1800000, ''], ['Administrative expenses', -2200000, ''],
      ['Profit from operations', 4000000, '', 'b u'], ['Finance costs', -400000, ''], ['Profit before tax', 3600000, '', 'b u'], ['Tax', -900000, ''], ['Profit for the year', 2700000, '', 'b uu']] },
    { type: 'cards', title: 'ကုန်ကျစရိတ် ဘယ်ခေါင်းစဉ်', min: 200, items: [
      { i: '🏭', t: 'Cost of sales', d: 'ဝယ်ကုန်၊ Carriage inwards', e: 'Inventory ပြောင်းလဲမှု', c: 'navy' },
      { i: '🚚', t: 'Distribution costs', d: 'ရောင်း/ပို့', e: 'Sales staff၊ ကြော်ငြာ၊ ပို့ကား Dep၊ Carriage outwards', c: 'teal' },
      { i: '🏢', t: 'Administrative', d: 'ရုံး', e: 'ရုံးလစာ၊ Directors၊ Audit fee၊ ရုံးငှား', c: 'purple' },
      { i: '🏦', t: 'Finance costs', d: 'အတိုး', e: 'Loan notes၊ Debentures၊ Overdraft', c: 'red' }] },
    { type: 'grid', align: ['', 'r', 'r', 'r', 'r'], title: 'Statement of changes in equity', head: ['', 'Share capital', 'Share premium', 'Retained earnings', 'Total'], rows: [
      ['Opening', '10,000,000', '2,000,000', '5,000,000', '17,000,000'], ['Issue of shares', '2,000,000', '1,000,000', '', '3,000,000'], ['Profit for the year', '', '', '2,700,000', '2,700,000'],
      ['Dividends paid', '', '', '(1,200,000)', '(1,200,000)'], ['<b>Closing</b>', '<b>12,000,000</b>', '<b>3,000,000</b>', '<b>6,500,000</b>', '<b>21,500,000</b>']] }
  ],
  'a3-04': [
    { type: 'chart', kind: 'bar', title: 'Machine — Cost ထဲ ပါ / မပါ (฿ ထောင်)', labels: ['ဝယ်ဈေး', 'ပို့ခ', 'တပ်ဆင်', 'စမ်းသပ်', 'Training', 'Maintenance'],
      series: [{ v: [5000, 200, 300, 100, 150, 250], cs: ['navy', 'navy', 'navy', 'navy', 'red', 'red'] }], note: 'အပြာ = Cost (5,600) · အနီ = Expense (400)' },
    { type: 'stat', title: 'အရေးကြီး ဖော်မြူလာ', items: [
      { t: 'Revaluation surplus', f: 'Revalued − Carrying amount', e: '12,000,000 − 8,000,000 = 4,000,000', c: 'green' },
      { t: 'Recoverable amount', f: 'Max (FV − costs to sell, Value in use)', e: 'Max (2.2M, 2.5M) = 2.5M', c: 'teal' },
      { t: 'Impairment loss', f: 'Carrying amount − Recoverable', e: '3.0M − 2.5M = 0.5M', c: 'red' }] },
    { type: 'flow', title: 'Impairment စစ်ပုံ', steps: [{ i: '🔎', t: 'လက္ခဏာ', d: 'ပျက်၊ ခေတ်နောက်ကျ', c: 'gold' }, { i: '🧮', t: 'Recoverable', d: 'ကြီးတာ ယူ', c: 'teal' }, { i: '⚖️', t: 'CA နှိုင်း', d: 'CA > RA ?', c: 'navy' }, { i: '📉', t: 'Loss', d: 'P/L expense', c: 'red' }] },
    { type: 'grid', align: ['', 'r', 'r', 'r'], title: 'PPE note — Building revaluation', head: ['', 'Cost / Valuation', 'Acc. dep', 'Carrying'], rows: [
      ['မပြင်ခင်', '10,000,000', '2,000,000', '8,000,000'], ['Revaluation', '+2,000,000', '−2,000,000', '+4,000,000'], ['<b>ပြင်ပြီး</b>', '<b>12,000,000</b>', '<b>0</b>', '<b>12,000,000</b>']],
      note: 'Revaluation ပြီး Dep = 12,000,000 ÷ 40 = 300,000 / နှစ်' }
  ],
  'a3-05': [
    { type: 'flow', title: 'IAS 37 ဆုံးဖြတ်ချက် လမ်းကြောင်း', steps: [
      { i: '❓', t: 'တာဝန် ရှိလား', d: 'ယခင် ဖြစ်ရပ်ကြောင့်', c: 'navy' }, { i: '📊', t: 'Probable?', d: '> 50%', c: 'gold' }, { i: '🧮', t: 'ခန့်မှန်းရ?', c: 'teal' },
      { i: '✅', t: 'Provision', d: 'Liability မှတ်', c: 'green' }] , note: 'Possible (< 50%) → Contingent liability (Note) · Remote → ဘာမှ မလုပ်' },
    { type: 'grid', align: ['', 'l', 'l'], title: 'ဖြစ်နိုင်ခြေ → ဆက်ဆံပုံ', head: ['ဖြစ်နိုင်ခြေ', 'ကြွေး (Liability)', 'ရနိုင်ငွေ (Asset)'], rows: [
      ['Virtually certain', 'Provision', 'မှတ် (Asset)'], ['Probable', 'Provision', 'Note ဖော်ပြ'], ['Possible', 'Note ဖော်ပြ', 'ဘာမှ မလုပ်'], ['Remote', 'ဘာမှ မလုပ်', 'ဘာမှ မလုပ်']] },
    { type: 'chart', kind: 'bar', title: 'Warranty — Expected value (฿)', labels: ['မရှိ (80%)', 'အသေး (15%)', 'အကြီး (5%)', 'Provision'], series: [{ v: [0, 75000, 100000, 175000], cs: ['gray', 'gold', 'red', 'navy'] }] },
    { type: 'vs', title: 'IAS 10 — နှစ်ကုန်ပြီး ဖြစ်ရပ်', a: { t: 'Adjusting — ဂဏန်း ပြင်', c: 'navy', items: ['ကြွေးရှိသူ ဒေဝါလီ', 'Inventory ကို Cost အောက် ရောင်းရ', 'နှစ်ကုန်က အမှု ဆုံးဖြတ်ချက်', 'နှစ်ကုန်က အမှား တွေ့'] },
      b: { t: 'Non-adjusting — Note ပဲ', c: 'gold', items: ['ဂိုဒေါင် မီးလောင်/ရေကြီး', 'ရှယ်ယာ ထုတ်', 'Dividend ကြေညာ', 'လုပ်ငန်း ဝယ်ယူ'] } }
  ],
  'a3-06': [
    { type: 'grid', align: ['', 'r', 'r', 'r'], title: 'Stock card — Mouse (January)', head: ['ရက်', 'ဝင်', 'ထွက်', 'လက်ကျန် (units)'], rows: [
      ['1 Jan', '100 @ 50', '', '100'], ['5 Jan', '200 @ 56', '', '300'], ['10 Jan', '', '250', '50'], ['20 Jan', '150 @ 60', '', '200'], ['25 Jan', '', '120', '80']] },
    { type: 'chart', kind: 'bar', title: 'FIFO vs AVCO (฿)', labels: ['COGS', 'Closing inventory'], series: [{ n: 'FIFO', v: [20400, 4800], c: 'navy' }, { n: 'AVCO', v: [20520, 4680], c: 'gold' }],
      note: 'ဈေးတက်နေလို့ FIFO — COGS နိမ့်၊ Inventory မြင့်၊ Profit ฿120 ပိုမြင့်။ နှစ်ခုလုံး ပေါင်း = 25,200' },
    { type: 'vs', title: 'FIFO vs AVCO', a: { t: 'FIFO', c: 'navy', items: ['အရင်ဝင် အရင်ထွက်', 'လက်ကျန် = ဈေးသစ်', 'ဈေးတက် → Profit မြင့်', 'ကုန်ပစ္စည်း စီးဆင်းမှုနဲ့ ကိုက်'] }, b: { t: 'AVCO', c: 'gold', items: ['ဝယ်တိုင်း ပျမ်းမျှ ပြန်', 'ဈေးအတက်အကျ ချော', 'တွက်ရ ပိုရှုပ်', 'ဓာတ်ဆီ၊ အရည် လို ရောနှောတာ'] } },
    { type: 'stat', title: 'AVCO ပျမ်းမျှ တွက်', items: [{ t: '5 Jan', f: '(5,000 + 11,200) ÷ 300', e: '= 54.00', c: 'teal' }, { t: '20 Jan', f: '(2,700 + 9,000) ÷ 200', e: '= 58.50', c: 'purple' }] }
  ],
  'a3-07': [
    { type: 'vs', title: 'Fixed production overhead ဘယ်သွား', a: { t: 'Marginal costing', c: 'teal', items: ['Variable cost ပဲ Inventory ထဲ', 'Fixed OH အကုန် ချက်ချင်း နုတ်', 'Contribution ပြ', 'ဆုံးဖြတ်ချက် အတွက်'] }, b: { t: 'Absorption costing', c: 'navy', items: ['Variable + Fixed OH (OAR)', 'Fixed တစ်ချို့ Inventory ထဲ ကျန်', 'Gross profit ပြ', 'ထုတ်ပြန် ရှင်းတမ်း (IAS 2)'] } },
    { type: 'grid', align: ['', 'r', 'r'], title: 'Profit နှိုင်းယှဉ် — ထုတ် 6,000 · ရောင်း 5,000', head: ['', 'Marginal', 'Absorption'], rows: [
      ['Sales', '5,000,000', '5,000,000'], ['Cost of sales', '(3,000,000)', '(4,000,000)'], ['Contribution / GP', '2,000,000', '1,000,000'], ['Fixed production', '(1,200,000)', '—'], ['Fixed selling', '(300,000)', '(300,000)'], ['<b>Profit</b>', '<b>500,000</b>', '<b>700,000</b>']] },
    { type: 'chart', kind: 'bar', title: 'Unit တစ်ခုချင်း ကုန်ကျ (฿)', labels: ['Marginal', 'Absorption'], series: [{ n: 'Variable', v: [600, 600], c: 'teal' }, { n: 'Fixed OAR', v: [0, 200], c: 'gold' }],
      note: 'ကွာ 200,000 = Closing inventory 1,000 units × OAR 200' }
  ],
  'a3-08': [
    { type: 'chart', kind: 'line', title: 'Break-even chart (฿ ထောင်)', unit: '฿ ထောင်', labels: ['0', '2,000', '3,750', '5,000', '6,000'],
      series: [{ n: 'Revenue', v: [0, 2000, 3750, 5000, 6000], c: 'green' }, { n: 'Total cost', v: [1500, 2700, 3750, 4500, 5100], c: 'red' }],
      note: 'Units 3,750 မှာ ဆုံ = Break-even · ညာဘက် အမြတ် · ဘယ်ဘက် အရှုံး' },
    { type: 'stat', title: 'CVP ဖော်မြူလာ (Price 1,000 · Variable 600 · Fixed 1,500,000)', items: [
      { t: 'Contribution / unit', f: '1,000 − 600', e: '= 400 · C/S 40%', c: 'teal' }, { t: 'Break-even', f: '1,500,000 ÷ 400', e: '= 3,750 units', c: 'navy' },
      { t: 'Target profit 500,000', f: '2,000,000 ÷ 400', e: '= 5,000 units', c: 'green' }, { t: 'Margin of safety', f: '(5,000 − 3,750) ÷ 5,000', e: '= 25%', c: 'gold' }] },
    { type: 'grid', align: ['', 'r', 'r'], title: 'What-if — Break-even ပြောင်းလဲမှု', head: ['ပြောင်းလဲ', 'CPU', 'BE units'], rows: [['မူလ', '400', '3,750'], ['ဈေး 10% လျှော့', '300', '5,000'], ['Variable 5% တိုး', '370', '4,054'], ['Fixed +300,000', '400', '4,500']] }
  ],
  'a3-09': [
    { type: 'flow', title: 'Budget အစဉ်', steps: [{ i: '📈', t: 'Sales', c: 'green' }, { i: '🏭', t: 'Production', c: 'teal' }, { i: '🛒', t: 'Purchases', c: 'blue' }, { i: '👷', t: 'Labour · OH', c: 'purple' }, { i: '💵', t: 'Cash budget', c: 'gold' }, { i: '📘', t: 'Master budget', c: 'navy' }] },
    { type: 'grid', align: ['', 'r', 'r', 'r'], title: 'Cash budget — Jan–Mar (฿ ထောင်)', head: ['', 'Jan', 'Feb', 'Mar'], rows: [
      ['Receipts from customers', '540', '640', '740'], ['Suppliers', '(300)', '(360)', '(420)'], ['Wages', '(120)', '(120)', '(120)'], ['Rent', '(90)', '—', '—'], ['Equipment', '—', '(250)', '—'],
      ['<b>Net cash flow</b>', '30', '(90)', '200'], ['Opening', '50', '80', '(10)'], ['<b>Closing</b>', '<b>80</b>', '<b>(10)</b>', '<b>190</b>']] },
    { type: 'chart', kind: 'bar', title: 'လကုန် ငွေလက်ကျန် (฿ ထောင်)', labels: ['Jan', 'Feb', 'Mar'], series: [{ v: [80, -10, 190], cs: ['green', 'red', 'green'] }],
      note: 'Feb မှာ Overdraft (10) — Equipment ကို Mar ရွှေ့ရင် Feb 240 ကျန်' },
    { type: 'vs', title: 'Cash budget ထဲ ပါ / မပါ', a: { t: 'ပါ', c: 'green', items: ['ငွေသား/အကြွေး ရငွေ (ရတဲ့လ)', 'ပေးသွင်းသူ ပေးငွေ', 'လစာ၊ ငှားခ', 'Asset ဝယ်/ရောင်း', 'ချေးငွေ ရ/ဆပ်'] }, b: { t: 'မပါ', c: 'red', items: ['Depreciation', 'Irrecoverable debts', 'Allowance', 'Accruals ချိန်ညှိ', 'Profit/loss on disposal'] } }
  ],
  'a3-10': [
    { type: 'stmt', title: 'Statement of profit or loss', sub: 'for the year ended 31 December 2026', co: 'PM Holdings Ltd', cols: 1, lines: [
      ['Revenue', 30000000, '', 'b'], ['Cost of sales (W1)', -16500000, ''], ['Gross profit', 13500000, '', 'b u'], ['Distribution costs (W3)', -2900000, ''], ['Administrative expenses (W4)', -4200000, ''],
      ['Profit from operations', 6400000, '', 'b u'], ['Finance costs (W5)', -500000, ''], ['Profit before tax', 5900000, '', 'b u'], ['Tax', -1000000, ''], ['Profit for the year', 4900000, '', 'b uu']] },
    { type: 'grid', align: ['', 'l', 'r'], title: 'Workings', head: ['W', 'တွက်ချက်မှု', '฿'], rows: [
      ['W1 Cost of sales', '2,500,000 + 17,000,000 − 3,000,000', '16,500,000'], ['W2 Depreciation', '(8,000,000 − 2,000,000) × 25%', '1,500,000'], ['W3 Distribution', '2,400,000 + 600,000 (40% dep) − 100,000 prepaid', '2,900,000'],
      ['W4 Administrative', '3,100,000 + 900,000 (60% dep) + 200,000 accrued', '4,200,000'], ['W5 Finance costs', '5,000,000 × 10% (paid 250,000 + accrued 250,000)', '500,000']] },
    { type: 'chart', kind: 'bar', title: 'Revenue ဘယ်သွားလဲ (฿ ထောင်)', labels: ['COS', 'Distribution', 'Admin', 'Finance', 'Tax', 'Profit'], series: [{ v: [16500, 2900, 4200, 500, 1000, 4900], cs: ['navy', 'teal', 'purple', 'red', 'gold', 'green'] }],
      note: '16,500 + 2,900 + 4,200 + 500 + 1,000 + 4,900 = 30,000 = Revenue' }
  ]
};
