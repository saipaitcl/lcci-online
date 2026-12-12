// LCCI infographics, sample documents and charts — one connected story through Level 1:
// cash book (l1-05) → bank reconciliation (l1-06) → trial balance (l1-07) → financial statements (l1-08).
module.exports = {
  // ───────────── LEVEL 1 ─────────────
  'l1-01': [
    { type: 'eq', title: 'စာရင်းညီမျှခြင်း — အမြဲ ညီရမယ်', parts: [
      { t: 'Assets', s: 'ပိုင်ဆိုင်မှု', v: 800000, c: 'navy' }, '=',
      { t: 'Liabilities', s: 'ပေးရန်ကြွေး', v: 300000, c: 'red' }, '+',
      { t: 'Capital', s: 'ပိုင်ရှင် ရင်းနှီး', v: 500000, c: 'green' }],
      note: 'ပိုင်ဆိုင်မှု တိုင်းကို တစ်ယောက်ယောက်က ငွေထည့်ထားတာ — ချေးသူ (Liabilities) ဒါမှမဟုတ် ပိုင်ရှင် (Capital)။' },
    { type: 'cards', title: 'စာရင်းကိုင် အခြေခံ ၅ မျိုး', min: 170, items: [
      { i: '🏢', t: 'Assets', d: 'ပိုင်ဆိုင်မှု', e: 'ငွေ၊ ဘဏ်၊ စတော့၊ ကွန်ပျူတာ၊ ရရန်ငွေ', c: 'navy' },
      { i: '🧾', t: 'Liabilities', d: 'ပေးရန်ကြွေး', e: 'ရောင်းသူကို ပေးရန်၊ ဘဏ်ချေးငွေ', c: 'red' },
      { i: '👤', t: 'Capital', d: 'ပိုင်ရှင် ရင်းနှီးငွေ', e: 'ထည့်ငွေ + အမြတ် − ထုတ်ငွေ', c: 'green' },
      { i: '📈', t: 'Income', d: 'ဝင်ငွေ', e: 'အရောင်း၊ ဝန်ဆောင်ခ၊ အတိုး', c: 'teal' },
      { i: '📉', t: 'Expenses', d: 'အသုံးစရိတ်', e: 'ဆိုင်ခ၊ လစာ၊ မီးဖိုး', c: 'gold' }] },
    { type: 'grid', title: 'ဖြစ်ရပ်တိုင်း ညီမျှခြင်းကို ဘယ်လို ပြောင်းလဲ', head: ['ငွေကြေး ဖြစ်ရပ်', 'Assets', 'Liabilities', 'Capital'], rows: [
      ['① ပိုင်ရှင် ฿500,000 ဘဏ်ထဲ ထည့်', '+500,000', '', '+500,000'],
      ['② Laptop ฿300,000 အကြွေးဝယ်', '+300,000', '+300,000', ''],
      ['③ ฿100,000 တန် Laptop ကို ฿150,000 နဲ့ ငွေသား ရောင်း', '+50,000', '', '+50,000 (အမြတ်)'],
      ['④ ရောင်းသူကို ฿200,000 ဆပ်', '−200,000', '−200,000', ''],
      ['<b>နောက်ဆုံး</b>', '<b>650,000</b>', '<b>100,000</b>', '<b>550,000</b>']],
      note: '650,000 = 100,000 + 550,000 — ဖြစ်ရပ်တိုင်းပြီးနောက် ညီနေဆဲ။' },
    { type: 'cycle', title: 'စာရင်းကိုင် လည်ပတ်မှု (Accounting cycle)', center: 'Accounting', center2: 'cycle', steps: [
      { t: 'မူရင်း စာရွက်', d: 'Invoice, Receipt, Credit note' },
      { t: 'မူလ စာရင်းစာအုပ်', d: 'Day books, Cash book, Journal', c: 'teal' },
      { t: 'Ledger', d: 'Double-entry — Dr/Cr', c: 'blue' },
      { t: 'Trial balance', d: 'Dr = Cr စစ်', c: 'purple' },
      { t: 'ချိန်ညှိချက်', d: 'Accruals, Depreciation…', c: 'gold' },
      { t: 'ဘဏ္ဍာရေး ရှင်းတမ်း', d: 'Income statement + SFP', c: 'green' }] }
  ],

  'l1-02': [
    { type: 'flow', title: 'ဝယ်ယူမှု တစ်ခုရဲ့ စာရွက်စာတမ်း လမ်းကြောင်း', steps: [
      { i: '💬', t: 'Quotation', d: 'ဈေးနှုန်း ကမ်းလှမ်း' },
      { i: '📝', t: 'Purchase order', d: 'ဝယ်သူ မှာ', c: 'teal' },
      { i: '🚚', t: 'Delivery note', d: 'ပစ္စည်း ပို့', c: 'blue' },
      { i: '🧾', t: 'Invoice', d: 'ငွေတောင်း', c: 'navy' },
      { i: '↩️', t: 'Credit note', d: 'ပြန်ပို့/လျှော့', c: 'red' },
      { i: '📄', t: 'Statement', d: 'လကုန် အနှစ်ချုပ်', c: 'purple' },
      { i: '✅', t: 'Receipt', d: 'ငွေ လက်ခံ', c: 'green' }] },
    { type: 'doc', title: 'နမူနာ — Sales invoice', kind: 'INVOICE', to: ['Ko Aung Trading', 'Market Street, Tachileik'],
      meta: [['Invoice No.', 'INV-2026-118'], ['Date', '12 Dec 2026'], ['Terms', '2% / 14 days, net 30']],
      cols: ['Description', 'Qty', 'Unit ฿', 'Amount ฿'], numCols: 3, rows: [['ThinkPad E14 Laptop', 2, 15000, 30000], ['Wireless Mouse', 10, 300, 3000]],
      totals: [['Gross', 33000], ['Less: Trade discount 10%', -3300], ['Total due', 29700, 'b']],
      foot: '၁၄ ရက်အတွင်း ပေးရင် Cash discount 2% (฿594) ထပ်လျှော့ပေးမည်။',
      note: '<b>Trade discount</b> ကို Invoice ပေါ်မှာ တန်းနုတ် (စာအုပ်ထဲ မမှတ်) · <b>Cash discount</b> က စောပေးမှ ရ (Discount allowed အဖြစ် မှတ်)။' },
    { type: 'doc', title: 'နမူနာ — Credit note (ပစ္စည်း ပြန်ပို့)', kind: 'CREDIT NOTE', c: 'red', to: ['Ko Aung Trading', 'Market Street, Tachileik'],
      meta: [['Credit note No.', 'CN-031'], ['Date', '15 Dec 2026'], ['Ref. invoice', 'INV-2026-118']],
      cols: ['Description', 'Qty', 'Unit ฿', 'Amount ฿'], numCols: 3, rows: [['Wireless Mouse — returned (faulty)', 2, 300, 600]],
      totals: [['Gross', 600], ['Less: Trade discount 10%', -60], ['Credit', 540, 'b']], stamp: 'CREDIT', stampC: 'red' },
    { type: 'doc', title: 'နမူနာ — Statement of account (လကုန်)', kind: 'STATEMENT', c: 'purple', to: ['Ko Aung Trading'],
      meta: [['Month', 'December 2026']], cols: ['Date', 'Details', 'Dr ฿', 'Cr ฿', 'Balance ฿'], numCols: 3,
      rows: [['01 Dec', 'Balance b/f', '', '', 5000], ['12 Dec', 'Invoice INV-118', 29700, '', 34700], ['15 Dec', 'Credit note CN-031', '', 540, 34160], ['20 Dec', 'Bank — thank you', '', 20000, 14160]],
      totals: [['Amount now due', 14160, 'b']] },
    { type: 'vs', title: 'Trade discount နဲ့ Cash discount', a: { t: 'Trade discount', c: 'teal', items: ['လက်ကား/အများဝယ် အတွက်', 'Invoice ပေါ်မှာ တန်းနုတ်', 'စာအုပ်ထဲ <b>မမှတ်</b>', 'ဥပမာ 10% off list price'] },
      b: { t: 'Cash discount', c: 'gold', items: ['စောစော ပေးချေရင်', 'ငွေပေးတဲ့အခါမှ ရ', '<b>Discount allowed / received</b> မှတ်', 'ဥပမာ 2% / 14 days'] } }
  ],

  'l1-03': [
    { type: 'cards', title: 'မူလ စာရင်းစာအုပ် ၆ မျိုး — ဘယ်စာရွက်က ဘယ်စာအုပ်', min: 190, items: [
      { i: '📘', t: 'Sales day book', d: 'အကြွေး ရောင်း', e: '← ကိုယ်ထုတ်တဲ့ Sales invoice', c: 'navy' },
      { i: '📗', t: 'Purchases day book', d: 'အကြွေး ဝယ်', e: '← ရလာတဲ့ Purchase invoice', c: 'green' },
      { i: '📕', t: 'Sales returns DB', d: 'ဝယ်သူ ပြန်ပို့', e: '← ကိုယ်ထုတ်တဲ့ Credit note', c: 'red' },
      { i: '📙', t: 'Purchases returns DB', d: 'ရောင်းသူထံ ပြန်ပို့', e: '← ရလာတဲ့ Credit note', c: 'gold' },
      { i: '💵', t: 'Cash book', d: 'ငွေသား + ဘဏ်', e: '← Receipt, Cheque, Bank slip', c: 'teal' },
      { i: '📓', t: 'Journal', d: 'ကျန်တာ အားလုံး', e: 'Asset အကြွေးဝယ်၊ အမှားပြင်၊ အဖွင့်', c: 'purple' }] },
    { type: 'doc', title: 'နမူနာ — Sales day book (December)', kind: 'SALES DAY BOOK', cols: ['Date', 'Customer', 'Invoice', 'Amount ฿'], numCols: 1,
      rows: [['03 Dec', 'Ko Aung Trading', 'INV-111', 12000], ['08 Dec', 'Ma Hla Shop', 'INV-114', 8500], ['12 Dec', 'Ko Aung Trading', 'INV-118', 29700]],
      totals: [['Total → Sales A/c (Cr)', 50200, 'b']], foot: 'တစ်ကြောင်းချင်း → ဝယ်သူ Account (Dr) · စုစုပေါင်း တစ်ခါ → Sales Account (Cr)' },
    { type: 'tacc', title: 'Day book ကနေ Ledger ကို ပို့ပုံ', accounts: [
      { name: 'Sales', dr: [], cr: [['Sales day book total', 50200]] },
      { name: 'Ko Aung Trading', dr: [['Sales INV-111', 12000], ['Sales INV-118', 29700]], cr: [] },
      { name: 'Ma Hla Shop', dr: [['Sales INV-114', 8500]], cr: [] }],
      note: 'Dr 12,000 + 29,700 + 8,500 = 50,200 = Cr 50,200 — Double-entry ညီ။' }
  ],

  'l1-04': [
    { type: 'grid', title: 'DEAD CLIC — တိုးရင် ဘယ်ဘက်၊ လျော့ရင် ဘယ်ဘက်', head: ['Account အမျိုးအစား', 'တိုး (Increase)', 'လျော့ (Decrease)'], rows: [
      ['<b>D</b>rawings — ပိုင်ရှင် ထုတ်ငွေ', 'Dr', 'Cr'], ['<b>E</b>xpenses — အသုံးစရိတ်', 'Dr', 'Cr'], ['<b>A</b>ssets — ပိုင်ဆိုင်မှု', 'Dr', 'Cr'],
      ['<b>L</b>iabilities — ပေးရန်ကြွေး', 'Cr', 'Dr'], ['<b>I</b>ncome — ဝင်ငွေ', 'Cr', 'Dr'], ['<b>C</b>apital — ရင်းနှီးငွေ', 'Cr', 'Dr']] },
    { type: 'vs', title: 'ဘယ်ဘက် DEAD · ညာဘက် CLIC', a: { t: 'Debit (ဘယ်) = DEAD', c: 'blue', items: ['Drawings', 'Expenses', 'Assets', '→ တိုးရင် Dr'] }, b: { t: 'Credit (ညာ) = CLIC', c: 'green', items: ['Capital', 'Liabilities', 'Income', '→ တိုးရင် Cr'] } },
    { type: 'flow', title: 'ဖြစ်ရပ်တိုင်း မေးရမယ့် မေးခွန်း ၄ ခု', steps: [
      { i: '❓', t: 'ဘယ် Account ၂ ခု?', d: 'ဥပမာ Equipment, Bank' },
      { i: '🏷️', t: 'အမျိုးအစား?', d: 'Asset / Liability…', c: 'teal' },
      { i: '↕️', t: 'တိုး / လျော့?', d: 'Equipment ↑ · Bank ↓', c: 'blue' },
      { i: '⚖️', t: 'Dr / Cr', d: 'Dr Equipment · Cr Bank', c: 'green' }] },
    { type: 'tacc', title: 'နမူနာ — ကွန်ပျူတာ ฿20,000 ဘဏ်ကနေ ဝယ်', accounts: [
      { name: 'Office equipment', dr: [['Bank', 20000]], cr: [] }, { name: 'Bank', dr: [], cr: [['Office equipment', 20000]] }],
      note: 'Account တစ်ခုရဲ့ T-account ထဲမှာ <b>ဆန့်ကျင်ဘက် Account နာမည်</b>ကို ရေးတယ်။' }
  ],

  'l1-05': [
    { type: 'grid', wide: true, align: ['', 'l', 'r', 'r', 'r', 'l', 'l', 'r', 'r', 'r'], title: 'နမူနာ — Three-column cash book (December)', head: ['Date', 'Details (ဝင် · Dr)', 'Disc', 'Cash', 'Bank', 'Date', 'Details (ထွက် · Cr)', 'Disc', 'Cash', 'Bank'], rows: [
      ['1 Dec', 'Balance b/d', '', '2,000', '15,000', '7 Dec', 'Rent', '', '', '6,000'],
      ['5 Dec', 'Sales', '', '3,500', '', '12 Dec', 'Ma Hla (supplier)', '200', '', '9,800'],
      ['9 Dec', 'Ko Aung Trading', '300', '', '14,700', '14 Dec', 'Bank (C)', '', '4,000', ''],
      ['14 Dec', 'Cash (C)', '', '', '4,000', '31 Dec', 'Balance c/d', '', '1,500', '17,900'],
      ['', '<b>Total</b>', '<b>300</b>', '<b>5,500</b>', '<b>33,700</b>', '', '<b>Total</b>', '<b>200</b>', '<b>5,500</b>', '<b>33,700</b>']],
      note: '<b>(C)</b> = Contra — ငွေသား ဘဏ်ထဲ သွင်းတာ — နှစ်ဘက်လုံးမှာ ပေါ်။ Discount ကော်လံက Balance မဆွဲဘဲ စုစုပေါင်းကို Ledger ပို့ (Dr 300 = Discount allowed · Cr 200 = Discount received)။' },
    { type: 'flow', title: 'Imprest system — အသုံးစရိတ်ငွေ ฿5,000', steps: [
      { i: '💰', t: 'Float ฿5,000', d: 'လဆန်း' }, { i: '🧾', t: 'သုံး ฿4,200', d: 'Voucher နဲ့', c: 'red' },
      { i: '👛', t: 'ကျန် ฿800', d: 'ရေတွက်', c: 'gold' }, { i: '🔁', t: 'ဖြည့် ฿4,200', d: 'သုံးသလောက်', c: 'teal' }, { i: '✅', t: 'ပြန် ฿5,000', d: 'နောက်လ စ', c: 'green' }] },
    { type: 'chart', kind: 'bar', title: 'Petty cash analysis — ဘာတွေ သုံးလဲ (฿)', labels: ['Postage', 'Travel', 'Cleaning', 'Stationery'],
      series: [{ v: [600, 1450, 900, 1250], cs: ['blue', 'teal', 'gold', 'purple'] }], note: '600 + 1,450 + 900 + 1,250 = 4,200 = ဖြည့်ရမယ့် ငွေ။' }
  ],

  'l1-06': [
    { type: 'vs', title: 'Cash book နဲ့ Bank statement ဘာကြောင့် မတူလဲ', a: { t: 'Bank က မသိသေး (Timing)', c: 'blue', items: ['<b>Unpresented cheque</b> — ကိုယ်ပေးပြီး Bank မရောက်သေး', '<b>Outstanding lodgement</b> — သွင်းပြီး Bank မမှတ်သေး', '→ Reconciliation statement မှာ ညှိ'] },
      b: { t: 'ကိုယ် မသိသေး (Cash book ပြင်)', c: 'red', items: ['Bank charges · Interest', 'Standing order · Direct debit', 'Direct credit (ဝယ်သူ လွှဲ)', 'Dishonoured cheque', '→ <b>Cash book ကို Update</b>'] } },
    { type: 'doc', title: 'နမူနာ — Bank statement', kind: 'BANK STATEMENT', c: 'teal', logo: 'ABC', from: ['ABC Bank', 'Tachileik Branch'], to: ['PM Computer Co., Ltd.', 'A/c 0012-3345-67'], toLab: 'Account',
      meta: [['Period', '1–31 Dec 2026']], cols: ['Date', 'Details', 'Withdrawal', 'Deposit', 'Balance'], numCols: 3,
      rows: [['01 Dec', 'Opening balance', '', '', 15000], ['07 Dec', 'Cheque 1001', 6000, '', 9000], ['09 Dec', 'Deposit', '', 14700, 23700], ['20 Dec', 'Credit transfer — Ma Mya', '', 2500, 26200], ['28 Dec', 'Standing order — Insurance', 1200, '', 25000], ['31 Dec', 'Bank charges', 300, '', 24700]],
      totals: [['Closing balance', 24700, 'b']] },
    { type: 'stmt', title: 'Updated cash book (Bank column)', sub: '31 December 2026', cols: 1, lines: [
      ['Balance per cash book', 17900, '', ''], ['Add: Credit transfer — Ma Mya', 2500, '', 'i'], ['Less: Standing order — Insurance', -1200, '', 'i'], ['Less: Bank charges', -300, '', 'i'], ['Updated balance', 18900, '', 'b uu']] },
    { type: 'stmt', title: 'Bank reconciliation statement', sub: 'as at 31 December 2026', cols: 1, lines: [
      ['Balance per bank statement', 24700, '', ''], ['Add: Outstanding lodgement (14 Dec cash)', 4000, '', 'i'], ['', 28700, '', 'u'], ['Less: Unpresented cheque — Ma Hla', -9800, '', 'i'], ['Balance per updated cash book', 18900, '', 'b uu']],
      note: '24,700 + 4,000 − 9,800 = 18,900 = Updated cash book ✓' }
  ],

  'l1-07': [
    { type: 'stmt', title: 'Trial balance', sub: 'as at 31 December 2026', colHead: ['Dr ฿', 'Cr ฿'], lines: [
      ['Capital', '', 57600], ['Drawings', 4000, ''], ['Bank', 18900, ''], ['Cash', 1500, ''], ['Inventory (1 Jan)', 12000, ''], ['Office equipment', 25000, ''],
      ['Trade receivables', 14160, ''], ['Trade payables', '', 9560], ['Sales', '', 62000], ['Purchases', 38000, ''], ['Rent', 6000, ''], ['Wages', 8000, ''],
      ['Insurance', 1200, ''], ['Bank charges', 300, ''], ['Discount allowed', 300, ''], ['Discount received', '', 200], ['Total', 129360, 129360, 'b uu']],
      note: 'Dr ဘက် = Assets + Expenses + Drawings · Cr ဘက် = Liabilities + Income + Capital' },
    { type: 'cards', title: 'Trial balance ညီနေပေမဲ့ ရှိနိုင်တဲ့ အမှား ၆ မျိုး (CROCOP)', min: 180, items: [
      { i: 'C', t: 'Commission', d: 'Account မှား (Ko Aung → Ko Aye)', c: 'navy' }, { i: 'R', t: 'Reversal', d: 'Dr/Cr ပြောင်းပြန်', c: 'red' },
      { i: 'O', t: 'Original entry', d: 'မူရင်း ပမာဏ မှား (နှစ်ဘက်လုံး)', c: 'gold' }, { i: 'C', t: 'Compensating', d: 'အမှား ၂ ခု ချေ', c: 'teal' },
      { i: 'O', t: 'Omission', d: 'လုံးဝ မမှတ်', c: 'purple' }, { i: 'P', t: 'Principle', d: 'Asset ကို Expense မှတ်', c: 'blue' }] },
    { type: 'flow', title: 'Trial balance မညီရင်', steps: [{ i: '➕', t: 'ပြန်ပေါင်း', d: 'Column တိုင်း' }, { i: '🔍', t: 'ကွာခြားချက် ÷ 2 / ÷ 9', d: 'ဘက်မှား / ဂဏန်းပြောင်း', c: 'gold' }, { i: '📒', t: 'Suspense ဖွင့်', d: 'ယာယီ', c: 'red' }, { i: '🛠️', t: 'အမှား ရှာပြင်', d: 'Journal', c: 'green' }],
      note: 'ကွာခြားချက်ကို 9 နဲ့ စားလို့ ပြတ်ရင် ဂဏန်း ပြောင်းရေး (54 → 45) ဖြစ်နိုင်ခြေ မြင့်။' }
  ],

  'l1-08': [
    { type: 'stmt', title: 'Income statement', sub: 'for the year ended 31 December 2026', lines: [
      ['Sales', '', 62000, 'b'], ['Opening inventory', 12000, '', 'i'], ['Add: Purchases', 38000, '', 'i'], ['', 50000, '', 'u'], ['Less: Closing inventory', -15000, '', 'i'],
      ['Cost of sales', '', -35000, 'u'], ['Gross profit', '', 27000, 'b u'], ['Add: Discount received', '', 200], ['', '', 27200, 'u'],
      ['Less expenses:', '', '', 'h'], ['Rent', 6000, '', 'i'], ['Wages', 8000, '', 'i'], ['Insurance', 1200, '', 'i'], ['Bank charges', 300, '', 'i'], ['Discount allowed', 300, '', 'i'],
      ['', '', -15800, 'u'], ['Net profit', '', 11400, 'b uu']] },
    { type: 'stmt', title: 'Statement of financial position', sub: 'as at 31 December 2026', lines: [
      ['Non-current assets', '', '', 'h'], ['Office equipment', '', 25000], ['Current assets', '', '', 'h'], ['Inventory', 15000, '', 'i'], ['Trade receivables', 14160, '', 'i'], ['Bank', 18900, '', 'i'], ['Cash', 1500, '', 'i'],
      ['', '', 49560, 'u'], ['Total assets', '', 74560, 'b uu'], ['Capital', '', '', 'h'], ['Opening capital', 57600, '', 'i'], ['Add: Net profit', 11400, '', 'i'], ['Less: Drawings', -4000, '', 'i'],
      ['', '', 65000, 'u'], ['Current liabilities', '', '', 'h'], ['Trade payables', '', 9560], ['Total capital and liabilities', '', 74560, 'b uu']],
      note: 'Trial balance (သင်ခန်းစာ ၇) က ဂဏန်းတွေနဲ့ — Closing inventory ฿15,000 ထပ်ပေါင်း။ 74,560 = 74,560 ✓' },
    { type: 'chart', kind: 'bar', title: 'Sales ကနေ Net profit အထိ (฿)', labels: ['Sales', 'Cost of sales', 'Gross profit', 'Expenses', 'Net profit'],
      series: [{ v: [62000, 35000, 27000, 15800, 11400], cs: ['navy', 'red', 'teal', 'gold', 'green'] }],
      note: 'GP margin = 27,000 ÷ 62,000 = 43.5% · NP margin = 11,400 ÷ 62,000 = 18.4%' }
  ],

  // ───────────── LEVEL 2 ─────────────
  'l2-01': [
    { type: 'cards', title: 'ချိန်ညှိချက် ၄ မျိုးနဲ့ နေရာ', min: 200, items: [
      { i: '⏳', t: 'Accrued expense', d: 'သုံးပြီး မပေးရသေး', e: '→ Expense ↑ · <b>Current liability</b>', c: 'red' },
      { i: '📅', t: 'Prepaid expense', d: 'ကြိုပေးထား (နောက်နှစ်)', e: '→ Expense ↓ · <b>Current asset</b>', c: 'teal' },
      { i: '💸', t: 'Accrued income', d: 'ရပိုင်ခွင့်ရှိ မရသေး', e: '→ Income ↑ · <b>Current asset</b>', c: 'green' },
      { i: '🎟️', t: 'Income in advance', d: 'ကြိုရထား', e: '→ Income ↓ · <b>Current liability</b>', c: 'gold' }] },
    { type: 'chart', kind: 'bar', title: 'Insurance ฿1,200 ကို 1 Apr မှာ ၁၂ လစာ ပေး — နှစ်ကုန် 31 Dec', labels: ['ဒီနှစ် Apr–Dec (၉ လ)', 'နောက်နှစ် Jan–Mar (၃ လ)'],
      series: [{ v: [900, 300], cs: ['navy', 'teal'] }], note: 'Income statement မှာ ฿900 · ฿300 က Prepayment (Current asset)။' },
    { type: 'tacc', title: 'နမူနာ — Rent (လစဉ် ฿500) ၁၁ လပဲ ပေးရသေး', accounts: [{ name: 'Rent', dr: [['Bank (11 × 500)', 5500], ['Accrual c/d', 500]], cr: [['Income statement', 6000]] }],
      note: 'Charge = ၁၂ လ × 500 = 6,000 · Accrual 500 က Current liability။' },
    { type: 'grid', title: 'အမြတ်နဲ့ Financial position အပေါ် သက်ရောက်မှု', head: ['ချိန်ညှိ', 'Net profit', 'SFP'], rows: [
      ['Accrued expense', '−', 'CL +'], ['Prepaid expense', '+', 'CA +'], ['Accrued income', '+', 'CA +'], ['Income in advance', '−', 'CL +']] }
  ],

  'l2-02': [
    { type: 'chart', kind: 'line', title: 'NBV — Straight-line 20% vs Reducing balance 40% (Cost ฿1,000 ထောင်)', unit: '฿ ထောင်', labels: ['ဝယ်', 'Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5'],
      series: [{ n: 'Straight-line', v: [1000, 800, 600, 400, 200, 0], c: 'navy' }, { n: 'Reducing balance', v: [1000, 600, 360, 216, 129.6, 77.76], c: 'gold' }],
      note: 'Reducing balance က အစောပိုင်း နှစ်တွေမှာ ပိုလျော့ — Computer, ကား လို မြန်မြန်ဟောင်းတာနဲ့ ကိုက်။ Straight-line က နှစ်တိုင်း တူ — အဆောက်အဦ၊ ပရိဘောဂ။' },
    { type: 'stat', title: 'တွက်နည်း ၄ ခု', items: [
      { t: 'Straight-line', f: '(Cost − Residual) ÷ နှစ်', e: '(1,000 − 0) ÷ 5 = 200 / နှစ်', c: 'navy' },
      { t: 'Reducing balance', f: 'NBV × %', e: 'Yr 2: 600 × 40% = 240', c: 'gold' },
      { t: 'NBV', f: 'Cost − Acc. depreciation', e: '1,000 − 400 = 600', c: 'teal' },
      { t: 'Disposal', f: 'ရောင်းရငွေ − NBV', e: '+ = Profit · − = Loss', c: 'green' }] },
    { type: 'grid', align: ['', 'r', 'r', 'r'], title: 'Financial position မှာ ပြပုံ (Note)', head: ['ပစ္စည်း', 'Cost ฿', 'Acc. dep ฿', 'NBV ฿'], rows: [
      ['Equipment', '1,000,000', '400,000', '600,000'], ['Delivery van', '6,000,000', '3,800,000', '2,200,000'], ['<b>Total</b>', '<b>7,000,000</b>', '<b>4,200,000</b>', '<b>2,800,000</b>']] },
    { type: 'flow', title: 'Disposal account — အဆင့် ၄ ဆင့်', steps: [
      { i: '1', t: 'Cost လွှဲ', d: 'Dr Disposal · Cr Asset' }, { i: '2', t: 'Acc. dep လွှဲ', d: 'Dr Acc dep · Cr Disposal', c: 'teal' },
      { i: '3', t: 'ရောင်းရငွေ', d: 'Dr Bank · Cr Disposal', c: 'blue' }, { i: '4', t: 'Balance', d: 'Profit / Loss → IS', c: 'green' }] }
  ],

  'l2-03': [
    { type: 'chart', kind: 'bar', title: 'Aged receivables — ကြွေး ဘယ်လောက်ကြာပြီလဲ (฿)', labels: ['၃၀ ရက်အတွင်း', '31–60', '61–90', '90 ကျော်'],
      series: [{ v: [1800000, 700000, 350000, 150000], cs: ['green', 'teal', 'gold', 'red'] }], note: 'ကြာလေ မရနိုင်ခြေ များလေ — 90 ရက်ကျော်ကို အရင် ဖုန်းဆက်/တောင်း။' },
    { type: 'flow', title: 'ကြွေးတစ်ခုရဲ့ ခရီး', steps: [
      { i: '🧾', t: 'အကြွေးရောင်း', d: 'Dr Customer' }, { i: '⏰', t: 'ရက်ကျော်', d: 'သတိပေးစာ', c: 'gold' }, { i: '❓', t: 'မရနိုင်ခြေ', d: 'Allowance', c: 'purple' },
      { i: '✂️', t: 'ဖျက်', d: 'Irrecoverable debt', c: 'red' }, { i: '🎉', t: 'ပြန်ရ', d: 'Recovered', c: 'green' }] },
    { type: 'grid', align: ['', 'l', 'l'], title: 'Double-entry အနှစ်ချုပ်', head: ['ဖြစ်ရပ်', 'Dr', 'Cr'], rows: [
      ['ကြွေး ဖျက်', 'Irrecoverable debts', 'Customer'], ['Allowance တိုး', 'Irrecoverable debts', 'Allowance'], ['Allowance လျော့', 'Allowance', 'Irrecoverable debts (Income)'],
      ['ဖျက်ပြီးသား ပြန်ရ ①', 'Customer', 'Irrecoverable debts recovered'], ['ဖျက်ပြီးသား ပြန်ရ ②', 'Bank', 'Customer']] },
    { type: 'stmt', title: 'Financial position — Current assets အပိုင်း', sub: '31 December', cols: 2, lines: [
      ['Trade receivables', 3000000, '', 'i'], ['Less: Allowance (5%)', -150000, '', 'i'], ['', '', 2850000, 'b']] }
  ],

  'l2-04': [
    { type: 'flow', title: 'Control account ဘယ်လို အလုပ်လုပ်လဲ', steps: [
      { i: '🧾', t: 'Source documents' }, { i: '📘', t: 'Day books', c: 'teal' },
      { i: 'Σ', t: 'စုစုပေါင်း → Control A/c', d: 'General ledger', c: 'navy' }, { i: '👥', t: 'တစ်ခုချင်း → Customer A/c', d: 'Sales ledger', c: 'blue' }, { i: '⚖️', t: 'နှိုင်းယှဉ်', d: 'ညီရမယ်', c: 'green' }] },
    { type: 'grid', align: ['', 'l'], title: 'Sales ledger control — ဘာတွေ ဘယ်ဘက်', head: ['Dr ဘက် (ကြွေး တိုး)', 'Cr ဘက် (ကြွေး လျော့)'], rows: [
      ['Balance b/d', 'Bank / Cash ရငွေ'], ['Credit sales', 'Discount allowed'], ['Dishonoured cheques', 'Sales returns'], ['Interest charged', 'Irrecoverable debts'], ['', 'Contra (Set-off)'], ['', 'Balance c/d']],
      note: '<b>မပါ</b> — Cash sales · Allowance for irrecoverable debts' },
    { type: 'vs', title: 'Sales vs Purchases ledger control', a: { t: 'Sales ledger control', c: 'blue', items: ['ဝယ်သူ အားလုံး', 'Dr balance (ရရန်)', 'Current asset'] }, b: { t: 'Purchases ledger control', c: 'red', items: ['ရောင်းသူ အားလုံး', 'Cr balance (ပေးရန်)', 'Current liability'] } },
    { type: 'stat', title: 'ဘာကြောင့် သုံးလဲ', items: [{ t: 'အမှား ရှာ', f: 'Control ≠ List', e: 'ဘယ် Ledger မှာ မှားလဲ ချက်ချင်း သိ', c: 'red' }, { t: 'မြန်', f: 'စုစုပေါင်း တစ်ခု', e: 'Trial balance ပြင်ဆင်ရ မြန်', c: 'teal' }, { t: 'လိမ်လည်မှု ကာ', f: 'တာဝန် ခွဲ', e: 'Control နဲ့ Ledger လူ မတူ', c: 'navy' }] }
  ],

  'l2-05': [
    { type: 'vs', title: 'Suspense ပါ/မပါ', a: { t: 'TB ညီ — Suspense မလို', c: 'green', items: ['Commission', 'Reversal', 'Original entry', 'Compensating', 'Omission', 'Principle'] },
      b: { t: 'TB မညီ — Suspense လို', c: 'red', items: ['တစ်ဘက်ပဲ ပို့', 'ပမာဏ ၂ ဘက် မတူ', 'Day book ပေါင်းမှား', 'Balance ဆွဲမှား/ကူးမှား', 'ဘက်တူ ၂ ခါ ပို့'] } },
    { type: 'flow', title: 'Journal ပြင်ရေး ၃ ဆင့်', steps: [{ i: '①', t: 'မှတ်ခဲ့တာ', d: 'Dr ? Cr ?' }, { i: '②', t: 'မှန်ရမှာ', d: 'Dr ? Cr ?', c: 'green' }, { i: '③', t: 'ကွာတာ ပြင်', d: 'Correcting entry', c: 'gold' }] },
    { type: 'tacc', title: 'နမူနာ — TB Dr ဘက် ฿6,000 နည်း', accounts: [{ name: 'Suspense', dr: [['Difference per TB', 6000]], cr: [['Wages (မပို့မိ)', 4500], ['Discount allowed (မပို့မိ)', 1500]] }],
      note: 'Journal — Dr Wages 4,500 / Cr Suspense 4,500 · Dr Discount allowed 1,500 / Cr Suspense 1,500 → Suspense = 0 ✓' },
    { type: 'grid', title: 'အမြတ် ပြောင်းလား', head: ['ပြင်ရေး', 'Net profit'], rows: [['Expense တိုး (Wages 4,500)', '−4,500'], ['Expense ဖယ် (Computer ကို Purchases က)', '+900,000'], ['Customer ချင်း (Commission)', 'မပြောင်း']] }
  ],

  'l2-06': [
    { type: 'flow', title: 'Final accounts ပြင်ဆင်ပုံ', steps: [
      { i: '📋', t: 'Trial balance' }, { i: '✍️', t: 'ချိန်ညှိ စာရင်း', d: 'နှစ်နေရာ ✓✓', c: 'gold' }, { i: '📈', t: 'Income statement', c: 'teal' },
      { i: '🏦', t: 'Financial position', c: 'navy' }, { i: '⚖️', t: 'A = C + L စစ်', c: 'green' }] },
    { type: 'stmt', title: 'Income statement (ချိန်ညှိချက် ပါ)', sub: 'for the year ended 31 December', lines: [
      ['Sales', '', 9800000, 'b'], ['Opening inventory', 1100000, '', 'i'], ['Purchases', 6200000, '', 'i'], ['Closing inventory', -1250000, '', 'i'], ['Cost of sales', '', -6050000, 'u'],
      ['Gross profit', '', 3750000, 'b u'], ['Discount received', '', 40000], ['', '', 3790000, 'u'], ['Expenses', '', '', 'h'],
      ['Wages', 1200000, '', 'i'], ['Rent (600,000 − prepaid 100,000)', 500000, '', 'i'], ['Electricity (240,000 + accrued 45,000)', 285000, '', 'i'],
      ['Depreciation — equipment', 300000, '', 'i'], ['Irrecoverable debts', 60000, '', 'i'], ['Allowance for irrecoverable debts', 60000, '', 'i'], ['', '', -2405000, 'u'], ['Net profit', '', 1385000, 'b uu']] },
    { type: 'cards', title: 'ချိန်ညှိ တစ်ခု = နေရာ ၂ ခု', min: 200, items: [
      { i: '📦', t: 'Closing inventory', d: 'CoS ↓', e: 'CA ↑', c: 'navy' }, { i: '⏳', t: 'Accrual', d: 'Expense ↑', e: 'CL ↑', c: 'red' }, { i: '📅', t: 'Prepayment', d: 'Expense ↓', e: 'CA ↑', c: 'teal' },
      { i: '🔧', t: 'Depreciation', d: 'Expense ↑', e: 'NCA NBV ↓', c: 'gold' }, { i: '✂️', t: 'Irrecoverable / Allowance', d: 'Expense ↑', e: 'Receivables ↓', c: 'purple' }] }
  ],

  'l2-07': [
    { type: 'eq', title: 'Statement of affairs', parts: [{ t: 'Capital', s: 'ရင်းနှီးငွေ', c: 'green' }, '=', { t: 'Assets', s: 'အားလုံး', c: 'navy' }, '−', { t: 'Liabilities', s: 'အားလုံး', c: 'red' }] },
    { type: 'stat', title: 'အမြတ်ကို Capital ပြောင်းလဲမှုကနေ ရှာ', items: [{ t: 'Net profit', f: 'Closing capital − Opening capital + Drawings − Capital introduced', e: '5,000 − 4,200 + 900 − 300 = 1,400 (ထောင်)', c: 'green' }] },
    { type: 'chart', kind: 'bar', title: 'Mark-up 25% = Margin 20% (ကုန်ကျ ฿100)', labels: ['Cost', 'Gross profit', 'Sales'], series: [{ v: [100, 25, 125], cs: ['navy', 'gold', 'teal'] }],
      note: 'Mark-up = 25 ÷ <b>100</b> (Cost) = 25% · Margin = 25 ÷ <b>125</b> (Sales) = 20%' },
    { type: 'grid', title: 'Mark-up ↔ Margin ပြောင်းဇယား', head: ['Mark-up (Cost ပေါ်)', 'Margin (Sales ပေါ်)'], rows: [['25%', '20%'], ['33⅓%', '25%'], ['50%', '33⅓%'], ['100%', '50%']],
      note: 'Margin = Mark-up ÷ (1 + Mark-up) · Mark-up = Margin ÷ (1 − Margin)' },
    { type: 'tacc', title: 'Credit sales ရှာ — Receivables control ပြန်ဆောက်', accounts: [{ name: 'Receivables control', dr: [['Balance b/d', 300000], ['Credit sales (?)', 2600000]], cr: [['Bank', 2500000], ['Irrecoverable debts', 20000], ['Balance c/d', 380000]] }] }
  ],

  'l2-08': [
    { type: 'vs', title: 'Receipts & Payments vs Income & Expenditure', a: { t: 'Receipts & Payments', c: 'teal', items: ['ငွေ ဝင်/ထွက် အနှစ်ချုပ်', 'Cash book နဲ့ တူ', 'Asset ဝယ်ငွေ ပါ', 'Accruals မပါ', 'Balance = ငွေလက်ကျန်'] },
      b: { t: 'Income & Expenditure', c: 'navy', items: ['အမြတ်ရှင်းတမ်းနဲ့ တူ', 'Accruals ပါ', 'Depreciation ပါ', 'Asset ဝယ်ငွေ မပါ', 'Balance = Surplus / Deficit'] } },
    { type: 'grid', align: ['', 'l'], title: 'စီးပွားရေး စကားလုံး → အသင်း စကားလုံး', head: ['လုပ်ငန်း', 'အသင်း / အဖွဲ့'], rows: [['Income statement', 'Income & Expenditure account'], ['Net profit', 'Surplus'], ['Net loss', 'Deficit'], ['Capital', 'Accumulated fund'], ['Trading account', 'Bar trading account']] },
    { type: 'stmt', title: 'Income & Expenditure account', sub: 'PM Computer Club · year ended 31 Dec', co: 'PM Computer Club', lines: [
      ['Income', '', '', 'h'], ['Subscriptions', 2010000, '', 'i'], ['Bar profit', 370000, '', 'i'], ['Competition fees', 150000, '', 'i'], ['', '', 2530000, 'u'],
      ['Expenditure', '', '', 'h'], ['Rent', 900000, '', 'i'], ['Wages', 600000, '', 'i'], ['Electricity', 180000, '', 'i'], ['Depreciation', 120000, '', 'i'], ['', '', -1800000, 'u'],
      ['Surplus for the year', '', 730000, 'b uu']], note: 'Subscriptions 2,010,000 နဲ့ Bar profit 370,000 က Level 2 သင်ခန်းစာ ၈ ဥပမာများမှ။' }
  ],

  // ───────────── LEVEL 3 ─────────────
  'l3-01': [
    { type: 'flow', title: 'Appropriation account အစဉ်', steps: [
      { i: '💰', t: 'Net profit' }, { i: '➕', t: 'Interest on drawings', c: 'green' }, { i: '➖', t: 'Interest on capital', c: 'red' }, { i: '➖', t: 'Partner salary', c: 'red' }, { i: '🍰', t: 'Residual ကို ratio နဲ့ ခွဲ', c: 'gold' }] },
    { type: 'stmt', title: 'Appropriation account', sub: 'A & B · year ended 31 Dec · ratio 1:1', co: 'A & B Partnership', lines: [
      ['Net profit', '', 5000000, 'b'], ['Add: Interest on drawings — A', 60000, '', 'i'], ['Add: Interest on drawings — B', 40000, '', 'i'],
      ['', '', 5100000, 'u'], ['Less: Interest on capital — A', 400000, '', 'i'], ['Less: Interest on capital — B', 300000, '', 'i'], ['Less: Salary — B', 600000, '', 'i'], ['', '', -1300000, 'u'],
      ['Residual profit', '', 3800000, 'b u'], ['Share — A (½)', 1900000, '', 'i'], ['Share — B (½)', 1900000, '', 'i'], ['', '', 3800000, 'uu']] },
    { type: 'chart', kind: 'bar', title: 'Partner တစ်ယောက်ချင်း ရရှိမှု (฿ ထောင်)', labels: ['A', 'B'], series: [
      { n: 'Interest on capital', v: [400, 300], c: 'teal' }, { n: 'Salary', v: [0, 600], c: 'gold' }, { n: 'Share of residual', v: [1900, 1900], c: 'navy' }],
      note: 'Interest on drawings (A 60 · B 40) ကို Current account မှာ ပြန်နုတ်။ A အသားတင် 2,240 · B 2,760 (ထောင်)။' },
    { type: 'vs', title: 'Capital account vs Current account', a: { t: 'Capital account (Fixed)', c: 'navy', items: ['မူလ ထည့်ငွေ', 'ပုံမှန် မပြောင်း', 'ထပ်ထည့် / ထုတ်ယူ ကြီးမှ ပြောင်း'] },
      b: { t: 'Current account', c: 'gold', items: ['Interest, Salary, Share (Cr)', 'Drawings, Interest on drawings (Dr)', 'နှစ်တိုင်း ပြောင်း'] } }
  ],

  'l3-02': [
    { type: 'cards', title: 'ငွေရင်း ရင်းမြစ် ၃ မျိုး', min: 210, items: [
      { i: '👑', t: 'Ordinary shares', d: 'ပိုင်ရှင်၊ မဲပေးခွင့်', e: 'Dividend — အမြတ်အလိုက် (မသေချာ)', c: 'navy' },
      { i: '⭐', t: 'Preference shares', d: 'Dividend ပုံသေ % (ဥပမာ 8%)', e: 'Ordinary ထက် အရင်ရ · မဲ များသောအားဖြင့် မရှိ', c: 'gold' },
      { i: '🏦', t: 'Debentures / Loan', d: 'ချေးငွေ — ပိုင်ရှင် မဟုတ်', e: 'အတိုး ပုံသေ · <b>Non-current liability</b>', c: 'red' }] },
    { type: 'stmt', title: 'Equity — Financial position အပိုင်း', sub: 'as at 31 December', co: 'PM Holdings Ltd', cols: 1, lines: [
      ['Ordinary share capital (฿500 shares)', 110000000, ''], ['Share premium', 50000000, ''], ['Retained earnings', 35000000, ''], ['Total equity', 195000000, '', 'b uu']],
      note: 'Share capital + Share premium = Capital reserve · Retained earnings = Revenue reserve (Dividend ပေးလို့ရ)' },
    { type: 'vs', title: 'Bonus issue vs Rights issue', a: { t: 'Bonus issue', c: 'purple', items: ['Reserves → Share capital', '<b>ငွေ မဝင်</b>', 'Total equity မပြောင်း', 'Dr Reserves · Cr Share capital'] },
      b: { t: 'Rights issue', c: 'green', items: ['ရှယ်ယာရှင်ဟောင်းကို ဈေးလျှော့ရောင်း', '<b>ငွေ ဝင်</b>', 'Total equity တိုး', 'Dr Bank · Cr Share capital + Premium'] } },
    { type: 'stat', title: 'Share issue at premium (ရှယ်ယာ 200,000 × nominal 500 · ဈေး 800)', items: [
      { t: 'Bank', f: '200,000 × 800', e: '160,000,000', c: 'green' }, { t: 'Share capital', f: '200,000 × 500', e: '100,000,000', c: 'navy' }, { t: 'Share premium', f: '200,000 × 300', e: '60,000,000', c: 'gold' }] }
  ],

  'l3-03': [
    { type: 'cards', title: 'Cash flow ရဲ့ အပိုင်း ၃ ပိုင်း', min: 220, items: [
      { i: '⚙️', t: 'Operating', d: 'နေ့စဉ် လုပ်ငန်း', e: 'Profit ± non-cash ± working capital − tax/interest', c: 'navy' },
      { i: '🏗️', t: 'Investing', d: 'ရေရှည် ပိုင်ဆိုင်မှု', e: 'NCA ဝယ် (−) · ရောင်း (+) · Interest/Dividend received', c: 'teal' },
      { i: '🏦', t: 'Financing', d: 'ငွေရင်း ရှာ/ပြန်ပေး', e: 'Shares (+) · Loan (+/−) · Dividends paid (−)', c: 'gold' }] },
    { type: 'stmt', title: 'Statement of cash flows (Indirect)', sub: 'year ended 31 December · ฿', co: 'PM Holdings Ltd', lines: [
      ['Profit from operations', 3600000, ''], ['Add: Depreciation', 700000, '', 'i'], ['Less: Profit on disposal', -50000, '', 'i'], ['Increase in inventory', -300000, '', 'i'],
      ['Decrease in receivables', 200000, '', 'i'], ['Increase in payables', 150000, '', 'i'], ['Cash generated from operations', 4300000, '', 'b u'], ['Tax paid', -200000, '', 'i'],
      ['Net cash from operating activities', '', 4100000, 'b'], ['Purchase of equipment', -1500000, '', 'i'], ['Proceeds from disposal', 250000, '', 'i'], ['Net cash used in investing', '', -1250000, 'b'],
      ['Share issue', 2000000, '', 'i'], ['Loan repaid', -800000, '', 'i'], ['Dividends paid', -1200000, '', 'i'], ['Net cash from financing', '', 0, 'b'],
      ['Net increase in cash', '', 2850000, 'b u'], ['Cash at 1 January', '', 650000], ['Cash at 31 December', '', 3500000, 'b uu']] },
    { type: 'chart', kind: 'bar', title: 'ငွေ ဘယ်ကလာ ဘယ်သွား (฿ ထောင်)', labels: ['Operating', 'Investing', 'Financing', 'Net change'], series: [{ v: [4100, -1250, 0, 2850], cs: ['navy', 'red', 'gold', 'green'] }],
      note: 'ကျန်းမာတဲ့ လုပ်ငန်း — Operating cash အပေါင်း (+) ကနေ Investing ကို ငွေ ထောက်ပံ့နိုင်။' }
  ],

  'l3-04': [
    { type: 'stat', title: 'Ratio အုပ်စု ၄ စု', items: [
      { t: 'Profitability', f: 'GP% · NP% · ROCE', e: 'ROCE = PBIT ÷ (Equity + NCL)', c: 'green' },
      { t: 'Liquidity', f: 'Current · Quick (Acid test)', e: 'Quick = (CA − Inventory) ÷ CL', c: 'teal' },
      { t: 'Efficiency', f: 'Inventory · Receivable · Payable days', e: 'Receivable days = Receivables ÷ Credit sales × 365', c: 'blue' },
      { t: 'Gearing / Investor', f: 'Gearing · EPS · Dividend cover', e: 'Gearing = NCL ÷ (Equity + NCL)', c: 'purple' }] },
    { type: 'chart', kind: 'bar', title: 'နှစ် ၂ နှစ် နှိုင်းယှဉ် (%)', labels: ['GP margin', 'NP margin', 'ROCE', 'Gearing'], series: [{ n: '2025', v: [33, 12, 18, 25], c: 'navy' }, { n: '2026', v: [30, 9, 15, 38], c: 'gold' }],
      note: 'Margin ၂ ခုလုံး ကျ + Gearing တက် → ဝယ်ဈေး တက်/ဈေးလျှော့ ရောင်း + ချေးငွေ အသစ် ယူထား ဖြစ်နိုင်' },
    { type: 'grid', align: ['', 'c', 'l', 'l'], title: 'ရှင်းပြပုံ — ပြောင်းလဲ · အကြောင်း · အကြံ', head: ['Ratio', 'ပြောင်းလဲ', 'ဖြစ်နိုင်တဲ့ အကြောင်း', 'အကြံ'], rows: [
      ['GP margin', '−3%', 'ဝယ်ဈေး တက် / Discount များ', 'ပေးသွင်းသူ ညှိ / ဈေး ပြန်သတ်'], ['Current ratio', '1.8 → 1.1', 'ငွေ နည်း / ပေးရန် များ', 'ကြွေး မြန်မြန်တောင်း'],
      ['Inventory days', '45 → 70', 'စတော့ ပို / ရောင်းအား ကျ', 'Slow-moving ရှင်း'], ['Gearing', '25% → 38%', 'ချေးငွေ အသစ်', 'အတိုး ဖုံးနိုင်လား စစ်']] }
  ],

  'l3-05': [
    { type: 'flow', title: 'ကုန်ကြမ်းကနေ ကုန်ချော အထိ', steps: [
      { i: '🪵', t: 'Raw materials consumed', c: 'gold' }, { i: '👷', t: '+ Direct labour', c: 'teal' }, { i: '©️', t: '+ Direct expenses', d: 'Royalties', c: 'purple' },
      { i: '🎯', t: '= Prime cost', c: 'navy' }, { i: '🏭', t: '+ Factory overheads ± WIP', c: 'blue' }, { i: '📦', t: '= Production cost → Trading', c: 'green' }] },
    { type: 'stmt', title: 'Manufacturing account', sub: 'year ended 31 December · ฿', co: 'PM 3D Print Workshop', lines: [
      ['Opening raw materials', 300000, '', 'i'], ['Purchases of raw materials', 2500000, '', 'i'], ['Carriage inwards', 50000, '', 'i'], ['Closing raw materials', -350000, '', 'i'],
      ['Raw materials consumed', '', 2500000, 'u'], ['Direct labour', '', 1300000], ['Direct expenses — royalties', '', 200000], ['Prime cost', '', 4000000, 'b u'],
      ['Factory overheads:', '', '', 'h'], ['Factory rent (¾)', 900000, '', 'i'], ['Factory electricity (60%)', 480000, '', 'i'], ['Factory supervisor', 900000, '', 'i'], ['', '', 2280000, 'u'],
      ['', '', 6280000], ['Add: Opening work in progress', '', 200000], ['Less: Closing work in progress', '', -300000], ['Production cost of goods completed', '', 6180000, 'b uu']] },
    { type: 'chart', kind: 'bar', title: 'ကုန်ကျစရိတ် ဖွဲ့စည်းပုံ (฿ ထောင်)', labels: ['Raw materials', 'Direct labour', 'Direct exp.', 'Factory OH'], series: [{ v: [2500, 1300, 200, 2280], cs: ['gold', 'teal', 'purple', 'blue'] }] }
  ],

  'l3-06': [
    { type: 'cards', title: 'စာရင်းကိုင် မူ (Concepts) ၈ ခု', min: 190, items: [
      { i: '🏃', t: 'Going concern', d: 'ဆက်လုပ်မယ်လို့ ယူဆ', e: 'NBV နဲ့ ပြလို့ရ', c: 'navy' }, { i: '⏱️', t: 'Accruals (Matching)', d: 'ကာလ တူရာ မှတ်', e: 'ငွေပေးရက် မကြည့်', c: 'teal' },
      { i: '🛡️', t: 'Prudence', d: 'ဆုံးရှုံးမှု ကြို၊ အမြတ် သေချာမှ', e: 'Cost/NRV နိမ့်', c: 'red' }, { i: '🔁', t: 'Consistency', d: 'နည်းလမ်း မပြောင်း', e: 'နှစ်ချင်း နှိုင်းလို့ရ', c: 'blue' },
      { i: '👤', t: 'Business entity', d: 'ပိုင်ရှင် ≠ လုပ်ငန်း', e: 'ကိုယ်ပိုင်သုံး = Drawings', c: 'purple' }, { i: '💲', t: 'Money measurement', d: 'ငွေနဲ့ တိုင်းလို့ရမှ', e: 'ဝန်ထမ်း စိတ်ဓာတ် မမှတ်', c: 'gold' },
      { i: '🧾', t: 'Historical cost', d: 'ဝယ်ဈေးနဲ့ မှတ်', e: 'Verifiable', c: 'green' }, { i: '🔍', t: 'Materiality', d: 'သေးရင် ရိုးရိုး', e: 'ကြိုးဝါ ฿20 = Expense', c: 'gray' }] },
    { type: 'grid', align: ['', 'r', 'r', 'r'], title: 'Inventory — တစ်ခုချင်း Cost နဲ့ NRV နိမ့်တာ', head: ['ပစ္စည်း', 'Cost', 'NRV', 'သုံးမယ့် တန်ဖိုး'], rows: [['A', '200,000', '260,000', '200,000'], ['B', '150,000', '120,000', '120,000'], ['C', '90,000', '90,000', '90,000'], ['<b>Total</b>', '440,000', '470,000', '<b>410,000</b>']],
      note: 'စုစုပေါင်း 440,000 vs 470,000 နှိုင်းရင် 440,000 ရ — <b>မှား</b>။ တစ်ခုချင်း နှိုင်းမှ 410,000။' },
    { type: 'grid', align: ['', 'l'], title: 'ဖြစ်ရပ် → Concept', head: ['ဖြစ်ရပ်', 'Concept'], rows: [['ပိုင်ရှင် အိမ်မီးဖိုး ဆိုင်ငွေနဲ့ ပေး', 'Business entity'], ['ဒီဇင်ဘာ ဆိုင်ခ ဇန်နဝါရီမှ ပေး', 'Accruals'], ['Depreciation နည်းလမ်း နှစ်တိုင်း တူ', 'Consistency'], ['ပိတ်တော့မယ့် လုပ်ငန်း — Break-up value', 'Going concern (မဟုတ်)']] }
  ],

  'l3-07': [
    { type: 'grid', align: ['', 'l'], title: 'Shared cost ခွဲဝေ Basis', head: ['ကုန်ကျစရိတ်', 'Basis'], rows: [['Rent, Rates, Electricity (lighting)', 'ဧရိယာ (m²)'], ['Staff welfare, Canteen', 'ဝန်ထမ်း အရေ'], ['Advertising, Discount allowed', 'Sales'], ['Insurance of inventory', 'Inventory တန်ဖိုး'], ['Machine depreciation', 'စက် တန်ဖိုး']] },
    { type: 'grid', align: ['', 'r', 'r', 'r', 'r'], title: 'Departmental income statement (฿ ထောင်)', head: ['', 'Laptop', 'Repair', 'Training', 'Total'], rows: [
      ['Sales', '12,000', '3,000', '1,500', '16,500'], ['Cost of sales', '(9,000)', '(900)', '–', '(9,900)'], ['<b>Gross profit</b>', '3,000', '2,100', '1,500', '6,600'],
      ['Direct expenses', '(800)', '(1,200)', '(1,300)', '(3,300)'], ['<b>Contribution</b>', '<b>2,200</b>', '<b>900</b>', '<b>200</b>', '<b>3,300</b>'],
      ['Shared expenses', '(900)', '(400)', '(300)', '(1,600)'], ['<b>Net profit</b>', '1,300', '500', '<b>(100)</b>', '<b>1,700</b>']] },
    { type: 'chart', kind: 'bar', title: 'Contribution vs Net profit (฿ ထောင်)', labels: ['Laptop', 'Repair', 'Training'], series: [{ n: 'Contribution', v: [2200, 900, 200], c: 'teal' }, { n: 'Net profit', v: [1300, 500, -100], c: 'navy' }],
      note: 'Training က Net loss (100) ပေမဲ့ Contribution +200 — ပိတ်ရင် Shared 300 ဆက်ရှိလို့ စုစုပေါင်း အမြတ် 1,700 → 1,500 <b>ကျ</b>။' }
  ],

  'l3-08': [
    { type: 'flow', title: 'စာမေးပွဲ ခန်းထဲ ၂ နာရီ', steps: [
      { i: '📖', t: 'ဖတ် + Plan', d: '၅–၁၀ မိနစ်' }, { i: '💪', t: 'ကျွမ်းတာ အရင်', d: 'အမှတ် အမြန်ရ', c: 'green' }, { i: '⏱️', t: 'အမှတ် × 1.2 မိနစ်', d: 'အချိန် လွန်ရင် ကျော်', c: 'gold' },
      { i: '🔁', t: 'ကျန်တာ ပြန်', c: 'teal' }, { i: '✅', t: 'နောက်ဆုံး ၁၀ မိနစ် စစ်', d: 'ခေါင်းစဉ်၊ Total', c: 'navy' }] },
    { type: 'chart', kind: 'bar', title: 'အချိန် ခွဲဝေ — ၁၀၀ မှတ် / ၁၂၀ မိနစ်', unit: 'မိနစ်', labels: ['Q1 (25)', 'Q2 (20)', 'Q3 (20)', 'Q4 (15)', 'Q5 (20)'],
      series: [{ v: [30, 24, 24, 18, 24], cs: ['navy', 'teal', 'blue', 'gold', 'purple'] }], note: '1 မှတ် = 1.2 မိနစ် · 30 + 24 + 24 + 18 + 24 = 120' },
    { type: 'cards', title: 'Command words — အဖြေ ပုံစံ', min: 170, items: [
      { i: '📝', t: 'State / List', d: 'အချက်ပဲ', c: 'gray' }, { i: '💬', t: 'Explain', d: 'အချက် + ဘာကြောင့်', c: 'teal' }, { i: '⚖️', t: 'Evaluate / Discuss', d: 'အားသာ + အားနည်း + ကောက်ချက်', c: 'purple' },
      { i: '🔢', t: 'Calculate', d: 'Working + အဖြေ + ယူနစ်', c: 'blue' }, { i: '📑', t: 'Prepare', d: 'ခေါင်းစဉ် အပြည့် ရှင်းတမ်း', c: 'navy' }] },
    { type: 'stat', title: 'Presentation အမှတ်', items: [{ t: 'ခေါင်းစဉ်', f: 'နာမည် · ရှင်းတမ်း · ရက်စွဲ', e: 'Income statement for the year ended…', c: 'navy' }, { t: 'အနုတ်', f: '(ကွင်း) ထဲ', e: '(35,000)', c: 'red' }, { t: 'Working', f: 'W1, W2…', e: 'အဖြေမှားလည်း Method mark', c: 'green' }] }
  ]
};
