/*
 * LCCI သင်ရိုးညွှန်းတမ်း နှင့် သင်ခန်းစာ အကြောင်းအရာ
 * ------------------------------------------------------------
 * သင်ခန်းစာ အသစ်ထည့်ရန် — lesson တစ်ခုရဲ့ `content` ကို null အစား
 * l1-01 / l1-04 ပုံစံအတိုင်း ဖြည့်ပါ။ content: null ဖြစ်နေရင်
 * website မှာ "မကြာမီ ရောက်လာမည်" လို့ ပြပါမယ်။
 *
 * HTML စာသား (<b>, <br>) တွေကို သုံးလို့ရပါတယ် — ဒီဖိုင်ကို ဆရာ/ဆရာမ
 * (သို့) admin သာ ပြင်ရပါမယ်။
 *
 * အဆင့် ၄ ဆင့် — what (ဘာလဲ) · why (ဘာကြောင့်လဲ) · how (ဘယ်လိုလုပ်လဲ) · quiz (စမ်းကြည့်)
 */

const levels = [
  {
    n: 1,
    name: 'Level 1 — Book-keeping',
    desc: 'စာရင်း လုံးဝမသိသေးသူများအတွက် အခြေခံ — ချိန်ညှိမှုများ၊ Control Account အထိ',
    lessons: [
      {
        id: 'l1-01',
        title: 'Book-keeping နဲ့ စာရင်းညီမျှခြင်း',
        en: 'Accounting Equation',
        simple: 'ပိုင်ဆိုင်မှု = ကြွေးမြီ + အရင်းအနှီး — လုပ်ငန်းရဲ့ «ချိန်ခွင်»',
        minutes: 15,
        content: {
          what: {
            heading: 'လုပ်ငန်းမှာရှိတဲ့ ပစ္စည်းတိုင်း «တစ်ယောက်ယောက်ရဲ့ ငွေ» နဲ့ ဝယ်ထားတာ',
            body: 'Book-keeping ဆိုတာ လုပ်ငန်းရဲ့ ငွေဝင်ငွေထွက်တိုင်းကို စနစ်တကျ မှတ်တမ်းတင်တာပါ။ လုပ်ငန်းမှာ ရှိတဲ့ ပစ္စည်းတွေ (<b>Assets</b>) ကို ငွေ ၂ မျိုးနဲ့ပဲ ဝယ်လို့ရတယ် — ပိုင်ရှင်ကိုယ်တိုင် ထည့်တဲ့ငွေ (<b>Capital</b>) နဲ့ သူများဆီက ချေးထားတဲ့ငွေ (<b>Liabilities</b>)။',
            example: '<b>နေ့စဉ်ဘဝ ဥပမာ —</b> ဖုန်းတစ်လုံး 500,000 ကျပ်တန်ကို ကိုယ့်ငွေ 300,000 နဲ့ သူငယ်ချင်းဆီက ချေးငွေ 200,000 ပေါင်းပြီး ဝယ်တယ်။ ဖုန်း (500,000) = ချေးငွေ (200,000) + ကိုယ့်ငွေ (300,000)။'
          },
          why: {
            heading: 'Assets = Liabilities + Capital — အမြဲ ညီနေရမယ်',
            body: 'ဒီညီမျှခြင်းက စာရင်းကိုင်ပညာ တစ်ခုလုံးရဲ့ အုတ်မြစ်ပါ။ ငွေလွှဲမှု ဘယ်လောက်ပဲ များများ ဘယ်ဘက်နဲ့ ညာဘက် <b>အမြဲ ညီ</b>နေရမယ်။ မညီရင် တစ်နေရာရာမှာ မှားနေပြီ။'
          },
          how: {
            heading: 'ငွေလွှဲမှုတိုင်းမှာ ညီမျှခြင်း ဘယ်လိုပြောင်းလဲ ကြည့်မယ်',
            rules: [
              { title: 'Assets — ပိုင်ဆိုင်မှု', lines: ['ငွေသား၊ ဘဏ်ငွေ', 'ကွန်ပျူတာ၊ ပရိဘောဂ', 'ရောင်းရန်ကုန်ပစ္စည်း'], dark: true },
              { title: 'Liabilities + Capital', lines: ['ဘဏ်ချေးငွေ — ကြွေးမြီ', 'ပေးရန်ကျန်ငွေ — ကြွေးမြီ', 'ပိုင်ရှင်ထည့်ငွေ — အရင်းအနှီး'], dark: false }
            ],
            example: {
              title: 'ဥပမာ — ကွန်ပျူတာဆိုင်လေး တစ်ဆိုင် စဖွင့်တယ်',
              steps: [
                'ပိုင်ရှင်က ငွေ 1,000,000 ထည့်ပြီး စတယ် → Assets (Cash) +1,000,000 / Capital +1,000,000',
                'ဘဏ်က 500,000 ချေးတယ် → Assets (Cash) +500,000 / Liabilities +500,000',
                'ကွန်ပျူတာ 300,000 ကို ငွေသားနဲ့ ဝယ်တယ် → Cash −300,000 / Equipment +300,000 (စုစုပေါင်း မပြောင်း)'
              ],
              table: {
                headers: ['', 'Assets', 'Liabilities', 'Capital'],
                rows: [
                  ['စဖွင့်', '1,000,000', '0', '1,000,000'],
                  ['ချေးငွေ', '1,500,000', '500,000', '1,000,000'],
                  ['ကွန်ပျူတာဝယ်', '1,500,000', '500,000', '1,000,000']
                ]
              },
              check: 'အဆင့်တိုင်းမှာ Assets = Liabilities + Capital — ညီပါတယ်'
            },
            glossary: [
              ['Assets', 'ပိုင်ဆိုင်မှု'], ['Liabilities', 'ကြွေးမြီ / ပေးရန်'],
              ['Capital', 'အရင်းအနှီး'], ['Book-keeping', 'စာရင်းမှတ်တမ်းတင်ခြင်း'],
              ['Transaction', 'ငွေလွှဲမှု'], ['Equipment', 'ပစ္စည်းကိရိယာ']
            ]
          },
          quiz: [
            {
              text: 'လုပ်ငန်းက ဘဏ်ဆီက ငွေသား 200,000 ချေးတယ်။ ဘာပြောင်းလဲသွားလဲ?',
              opts: ['Assets တိုး၊ Liabilities တိုး', 'Assets တိုး၊ Capital တိုး', 'Assets လျော့၊ Liabilities လျော့'],
              right: 0,
              ok: 'မှန်ပါတယ်! ငွေသား (Asset) တိုးပြီး ဘဏ်ကို ပြန်ပေးရမယ့် ကြွေး (Liability) လည်း တိုးတယ်။',
              no: 'ပြန်စဉ်းစားကြည့်ပါ — ချေးငွေက ပြန်ဆပ်ရမှာမို့ ကြွေးမြီ (Liability) ပါ။'
            },
            {
              text: 'Capital 2,000,000 နဲ့ Liabilities 500,000 ရှိတယ်။ Assets စုစုပေါင်း ဘယ်လောက်လဲ?',
              opts: ['1,500,000', '2,000,000', '2,500,000'],
              right: 2,
              ok: 'မှန်ပါတယ်! Assets = 500,000 + 2,000,000 = 2,500,000။',
              no: 'သဲလွန်စ — Assets = Liabilities + Capital ကို ပေါင်းကြည့်ပါ။'
            }
          ],
          takeaways: [
            'Assets = Liabilities + Capital',
            'ပစ္စည်းတိုင်းကို ကိုယ့်ငွေ (သို့) ချေးငွေနဲ့ ဝယ်ထားတာ',
            'ငွေလွှဲမှု ဘယ်လိုပဲ ဖြစ်ဖြစ် ဘက် ၂ ဘက် အမြဲ ညီရမယ်'
          ]
        }
      },
      { id: 'l1-02', title: 'လုပ်ငန်းသုံး စာရွက်စာတမ်းများ', en: 'Business Documents', simple: 'Invoice၊ Credit Note၊ Receipt — ဘယ်အချိန် ဘာသုံးလဲ', minutes: 15, content: null },
      { id: 'l1-03', title: 'မူလစာရင်းစာအုပ်များ', en: 'Books of Prime Entry', simple: 'ငွေလွှဲမှုကို ပထမဆုံး မှတ်တဲ့ «နေ့စဉ်မှတ်စု»', minutes: 15, content: null },
      {
        id: 'l1-04',
        title: 'Debit နဲ့ Credit',
        en: 'Double-entry',
        simple: 'ငွေ ဘယ်ကလာ ဘယ်ကိုသွား — အမြဲ ၂ နေရာမှာ မှတ်',
        minutes: 15,
        content: {
          what: {
            heading: 'ငွေလွှဲမှု တိုင်းမှာ «ဘက် ၂ ဘက်» အမြဲရှိတယ်',
            body: 'ဘာဝယ်ဝယ်၊ ဘာရောင်းရောင်း — တစ်ခုခု <b>ဝင်လာ</b>ရင် တစ်ခုခု <b>ထွက်သွား</b>တယ်။ Double-entry ဆိုတာ အဲဒီ ဘက် ၂ ဘက်လုံးကို စာရင်းထဲ မှတ်တာပါ။ ဘယ်ဘက်ကို <b>Debit (Dr)</b>၊ ညာဘက်ကို <b>Credit (Cr)</b> လို့ ခေါ်ပါတယ်။',
            example: '<b>နေ့စဉ်ဘဝ ဥပမာ —</b> ကော်ဖီ တစ်ခွက်ကို 3,000 ကျပ်နဲ့ ဝယ်တယ်။ ကော်ဖီ <b>ရ</b>တယ် (Debit)၊ ပိုက်ဆံ 3,000 <b>လျော့</b>တယ် (Credit)။ ဘက် ၂ ဘက်လုံး 3,000 စီ — အမြဲ ညီတယ်။'
          },
          why: {
            heading: 'Debit စုစုပေါင်း = Credit စုစုပေါင်း',
            body: 'ဘက် ၂ ဘက် အမြဲ ညီနေရမယ်ဆိုတော့ မညီတာနဲ့ <b>အမှားရှိနေပြီ</b>ဆိုတာ ချက်ချင်း သိနိုင်တယ်။ ဒါကြောင့် ကမ္ဘာတစ်ဝှမ်းက လုပ်ငန်းတိုင်း ဒီနည်းကို သုံးကြတာပါ။'
          },
          how: {
            heading: 'မှတ်ရလွယ်တဲ့ နည်း — DEAD CLIC',
            rules: [
              { title: 'DEAD → Debit ဘက် တိုး', lines: ['<b>D</b>rawings — ပိုင်ရှင် ထုတ်ယူငွေ', '<b>E</b>xpenses — ကုန်ကျစရိတ်', '<b>A</b>ssets — ပိုင်ဆိုင်မှု'], dark: true },
              { title: 'CLIC → Credit ဘက် တိုး', lines: ['<b>L</b>iabilities — ပေးရန်ကြွေး', '<b>I</b>ncome — ဝင်ငွေ', '<b>C</b>apital — အရင်းအနှီး'], dark: false }
            ],
            example: {
              title: 'ဥပမာ — ဆိုင်က ရောင်းရန် ကုန်ပစ္စည်း 50,000 ကျပ်ဖိုးကို ငွေသားနဲ့ ဝယ်တယ်',
              steps: [
                'ပါဝင်တဲ့ account ၂ ခု → <b>Purchases</b> နဲ့ <b>Cash</b>',
                'Purchases (ကုန်ကျစရိတ်) <b>တိုး</b> → DEAD → <b>Debit</b>',
                'Cash (ပိုင်ဆိုင်မှု) <b>လျော့</b> → တိုးရင် Debit ဆိုတော့ လျော့ရင် <b>Credit</b>'
              ],
              tAccounts: [
                { name: 'Purchases', dr: ['Cash 50,000'], cr: [] },
                { name: 'Cash', dr: [], cr: ['Purchases 50,000'] }
              ],
              check: 'Debit 50,000 = Credit 50,000 — ညီပါတယ်'
            },
            glossary: [
              ['Debit (Dr)', 'ဘယ်ဘက်'], ['Credit (Cr)', 'ညာဘက်'],
              ['Account', 'စာရင်းခေါင်း'], ['Transaction', 'ငွေလွှဲမှု'],
              ['Ledger', 'စာရင်းချုပ်စာအုပ်'], ['T-account', 'T ပုံစံ စာရင်း']
            ]
          },
          quiz: [
            {
              text: 'ဆိုင်က လျှပ်စစ်မီးဖိုး 20,000 ကျပ်ကို ငွေသားနဲ့ ပေးတယ်။ Debit ဘယ် account လဲ?',
              opts: ['Cash', 'Electricity Expense', 'Capital'],
              right: 1,
              ok: 'မှန်ပါတယ်! မီးဖိုးက Expense — DEAD ထဲမှာပါလို့ Debit။ Cash လျော့တာကတော့ Credit။',
              no: 'နည်းနည်း ပြန်စဉ်းစားကြည့်ပါ — မီးဖိုးက Expense ဖြစ်ပြီး DEAD ထဲက E ပါ။'
            },
            {
              text: 'ပိုင်ရှင်က ငွေ 100,000 ကျပ် ထည့်ပြီး လုပ်ငန်း စတယ်။ Credit ဘယ် account လဲ?',
              opts: ['Cash', 'Drawings', 'Capital'],
              right: 2,
              ok: 'မှန်ပါတယ်! ပိုင်ရှင်ထည့်ငွေက Capital — CLIC ထဲမှာပါလို့ Credit။ Cash တိုးတာက Debit။',
              no: 'သဲလွန်စ — ပိုင်ရှင်ထည့်တဲ့ ငွေကို အရင်းအနှီး (CLIC ထဲက C) လို့ ခေါ်ပါတယ်။'
            }
          ],
          takeaways: [
            'ငွေလွှဲမှုတိုင်း Debit တစ်ခု၊ Credit တစ်ခု အမြဲရှိတယ်',
            'DEAD တိုးရင် Debit၊ CLIC တိုးရင် Credit',
            'Debit စုစုပေါင်း = Credit စုစုပေါင်း'
          ]
        }
      },
      { id: 'l1-05', title: 'ငွေသားစာအုပ်နဲ့ အသုံးစရိတ်ငွေ', en: 'Cash Book & Petty Cash', simple: 'လက်ထဲငွေ၊ ဘဏ်ငွေကို တစ်စာအုပ်တည်းမှာ ခြေရာခံ', minutes: 15, content: null },
      { id: 'l1-06', title: 'ဘဏ်စာရင်း ညှိခြင်း', en: 'Bank Reconciliation', simple: 'ကိုယ့်စာရင်းနဲ့ ဘဏ်စာရင်း ဘာလို့ မတူတာလဲ', minutes: 15, content: null },
      { id: 'l1-07', title: 'စမ်းသပ်ချိန်ခွင်', en: 'Trial Balance', simple: 'Debit စုစုပေါင်း = Credit စုစုပေါင်း ဟုတ်မဟုတ် စစ်ဆေး', minutes: 15, content: null },
      { id: 'l1-08', title: 'ရိုးရှင်းသော ဘဏ္ဍာရေးရှင်းတမ်း', en: 'Financial Statements', simple: 'အမြတ်အရှုံးနဲ့ လုပ်ငန်းရဲ့ ငွေကြေးအခြေအနေ', minutes: 15, content: null },
      { id: 'l2-01', title: 'ကြိုပေး / ပေးရန်ကျန်', en: 'Accruals & Prepayments', simple: 'ဒီလအတွက် ကုန်ကျစရိတ်ကို ဒီလမှာပဲ မှတ်', minutes: 20, content: null },
      { id: 'l2-02', title: 'တန်ဖိုးလျော့ခြင်း', en: 'Depreciation', simple: 'ကွန်ပျူတာ၊ ကား စတာတွေ နှစ်စဉ် တန်ဖိုးကျတာ', minutes: 20, content: null },
      { id: 'l2-03', title: 'ပြန်မရနိုင်သော ကြွေး', en: 'Irrecoverable Debts', simple: 'ဝယ်သူ မပေးနိုင်တော့တဲ့ ငွေကို ဘယ်လိုမှတ်မလဲ', minutes: 20, content: null },
      { id: 'l2-04', title: 'ထိန်းချုပ်စာရင်း', en: 'Control Accounts', simple: 'ဝယ်သူ၊ ရောင်းသူ အားလုံးကို စုစုပေါင်း ထိန်းချုပ်', minutes: 20, content: null }
    ]
  },
  {
    n: 2,
    name: 'Level 2 — Accounts',
    desc: 'အမှားပြင်ခြင်း၊ နှစ်ချုပ်စာရင်းမှ ကုမ္ပဏီ၊ အစုစပ်နဲ့ ခွဲခြမ်းစိတ်ဖြာမှုအထိ',
    lessons: [
      { id: 'l2-05', title: 'အမှားပြင်ခြင်းနဲ့ Suspense', en: 'Correction of Errors', simple: 'Trial Balance မညီတဲ့အခါ အမှားရှာနည်း', minutes: 20, content: null },
      { id: 'l2-06', title: 'တစ်ဦးတည်းပိုင် လုပ်ငန်းရှင်းတမ်း', en: 'Sole Trader Accounts', simple: 'ဆိုင်ပိုင်ရှင် တစ်ယောက်ရဲ့ နှစ်ချုပ်စာရင်း', minutes: 20, content: null },
      { id: 'l2-07', title: 'မပြည့်စုံသော မှတ်တမ်းများ', en: 'Incomplete Records', simple: 'စာရင်း မစုံတဲ့ ဆိုင်ကနေ အမြတ်ကို ပြန်တွက်', minutes: 20, content: null },
      { id: 'l2-08', title: 'အသင်း / အဖွဲ့ စာရင်း', en: 'Clubs & Societies', simple: 'အမြတ်မယူတဲ့ အဖွဲ့အစည်းတွေရဲ့ စာရင်း', minutes: 20, content: null },
      { id: 'l3-01', title: 'အစုစပ်လုပ်ငန်း', en: 'Partnerships', simple: 'အမြတ်ခွဲဝေမှု၊ အစုရှယ်ယာဝင် ဝင်/ထွက်', minutes: 25, content: null },
      { id: 'l3-02', title: 'အများပိုင် ကုမ္ပဏီ စာရင်း', en: 'Limited Companies', simple: 'ရှယ်ယာ၊ အမြတ်ဝေစု နဲ့ ကုမ္ပဏီ ရှင်းတမ်း', minutes: 25, content: null },
      { id: 'l3-03', title: 'ငွေသားစီးဆင်းမှု ရှင်းတမ်း', en: 'Statement of Cash Flows', simple: 'အမြတ်ရှိပေမဲ့ ငွေမရှိတာ ဘာကြောင့်လဲ', minutes: 25, content: null },
      { id: 'l3-04', title: 'အချိုးများ ခွဲခြမ်းစိတ်ဖြာခြင်း', en: 'Ratio Analysis', simple: 'လုပ်ငန်း ကျန်းမာရေးကို ကိန်းဂဏန်းနဲ့ စစ်', minutes: 25, content: null },
      { id: 'l3-05', title: 'ထုတ်လုပ်မှု စာရင်း', en: 'Manufacturing Accounts', simple: 'ကုန်ကြမ်းကနေ ကုန်ချောအထိ ကုန်ကျစရိတ်', minutes: 25, content: null },
      { id: 'l3-06', title: 'စာရင်းကိုင် မူများ', en: 'Accounting Concepts', simple: 'Prudence၊ Consistency စတဲ့ အခြေခံ စည်းမျဉ်းများ', minutes: 25, content: null },
      { id: 'l3-07', title: 'ဌာနခွဲ စာရင်း', en: 'Departmental Accounts', simple: 'ဌာနတစ်ခုချင်းစီရဲ့ အမြတ်ကို ခွဲတွက်', minutes: 25, content: null },
      { id: 'l3-08', title: 'စာမေးပွဲ ပြင်ဆင်ခြင်း', en: 'Exam Practice', simple: 'Past Paper နဲ့ အချိန်မှတ် လေ့ကျင့်', minutes: 25, content: null }
    ]
  },
  {
    n: 3,
    name: 'Level 3 — Advanced Accounting',
    desc: 'အစုစပ် ပြောင်းလဲမှု၊ IFRS ကုမ္ပဏီရှင်းတမ်း၊ Costing နဲ့ Budget',
    lessons: [
      { id: 'a3-01', title: 'အစုစပ် ပြောင်းလဲမှု', en: 'Partnership Changes', simple: 'Partner ဝင်/ထွက် — Revaluation နဲ့ Goodwill', minutes: 30, content: null },
      { id: 'a3-02', title: 'အစုစပ် ဖျက်သိမ်းခြင်း', en: 'Partnership Dissolution', simple: 'ဆိုင်ပိတ်ရင် Realisation account နဲ့ ပြန်ခွဲ', minutes: 30, content: null },
      { id: 'a3-03', title: 'ကုမ္ပဏီ ထုတ်ပြန် ရှင်းတမ်း', en: 'Published Financial Statements (IAS 1)', simple: 'နိုင်ငံတကာ ပုံစံ P/L, SFP, SOCE', minutes: 30, content: null },
      { id: 'a3-04', title: 'ပိုင်ဆိုင်မှု — Revaluation နဲ့ Impairment', en: 'PPE — IAS 16 & 36', simple: 'Cost ထဲ ဘာပါလဲ၊ တန်ဖိုး တက်/ကျ', minutes: 30, content: null },
      { id: 'a3-05', title: 'Provisions နဲ့ နှစ်ကုန်ပြီး ဖြစ်ရပ်', en: 'Provisions & Events (IAS 37, 10)', simple: 'မသေချာတဲ့ ကြွေးနဲ့ နှစ်ကုန်ပြီး သိရတာ', minutes: 30, content: null },
      { id: 'a3-06', title: 'Inventory — FIFO နဲ့ AVCO', en: 'Inventory Valuation', simple: 'ဈေးပြောင်းရင် ရောင်းကုန် ကုန်ကျ ဘယ်လောက်လဲ', minutes: 30, content: null },
      { id: 'a3-07', title: 'Marginal vs Absorption Costing', en: 'Costing Methods', simple: 'Fixed overhead ကို ဘယ်လို ဆက်ဆံလဲ', minutes: 30, content: null },
      { id: 'a3-08', title: 'Break-even နဲ့ CVP', en: 'Cost-Volume-Profit', simple: 'ဘယ်လောက် ရောင်းမှ အရင်းကြေလဲ', minutes: 30, content: null },
      { id: 'a3-09', title: 'ဘတ်ဂျက်နဲ့ Cash Budget', en: 'Budgets & Cash Budget', simple: 'ငွေပြတ်မယ့်လကို ကြိုသိ', minutes: 30, content: null },
      { id: 'a3-10', title: 'စာမေးပွဲ Case — ကုမ္ပဏီ ရှင်းတမ်း', en: 'Exam Case: Company Accounts', simple: 'ချိန်ညှိ ၅ ခုပါ P/L အပြည့်', minutes: 30, content: null }
    ]
  }
];

// Flat lookup helpers
const all = [];
levels.forEach((lv) => lv.lessons.forEach((ls, i) => all.push({ ...ls, level: lv.n, index: i, levelName: lv.name })));
const byId = Object.fromEntries(all.map((l) => [l.id, l]));

function neighbours(id) {
  const i = all.findIndex((l) => l.id === id);
  return { prev: i > 0 ? all[i - 1] : null, next: i >= 0 && i < all.length - 1 ? all[i + 1] : null };
}

module.exports = { levels, all, byId, neighbours };
