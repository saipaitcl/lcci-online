// 07 Coding ကို အခြေခံကစပြီး လေ့လာကြမယ်
const L = require('./_L');

module.exports = {
  'code-01': L({
    wh: 'Coding = ကွန်ပျူတာကို အဆင့်လိုက် ညွှန်ကြားချက် ရေးပေးခြင်း',
    w: 'ကွန်ပျူတာက အရမ်းမြန်ပေမဲ့ ကိုယ်တိုင် မစဉ်းစားတတ်ဘူး — ပြောတဲ့အတိုင်း <b>အတိအကျ</b> လုပ်တယ်။ ညွှန်ကြားချက်တွေကို ကွန်ပျူတာ နားလည်တဲ့ ဘာသာ (<b>Programming language</b>) — Python၊ JavaScript စတာ — နဲ့ ရေးတာကို Coding လို့ ခေါ်တယ်။ ဒီသင်တန်းမှာ <b>Python</b> နဲ့ <b>HTML</b> ကို သုံးမယ်။',
    wx: 'ကော်ဖီဖျော်နည်းကို တစ်ခါမှ မမြင်ဖူးတဲ့ စက်ရုပ်ကို ပြောသလို — "ခွက်ယူ၊ ကော်ဖီမှုန့် ၂ ဇွန်း ထည့်၊ ရေနွေး ၂၀၀ ml ထည့်၊ မွှေ" — အဆင့် တစ်ခု ကျန်ရင် ကော်ဖီ မရဘူး။',
    yh: 'ပြဿနာကို အဆင့်လိုက် ခွဲစဉ်းစားတတ်လာ',
    y: 'Coding သင်ရင် Programmer ဖြစ်ဖို့သာ မဟုတ်၊ ပြဿနာကို အပိုင်းငယ်လေးတွေ ခွဲပြီး စနစ်တကျ ဖြေရှင်းတဲ့ အလေ့အကျင့် ရတယ်။ Excel Formula၊ Automation၊ AI သုံးတာ အားလုံးမှာ အထောက်အကူ ဖြစ်တယ်။',
    hh: 'ပထမဆုံး Program',
    rules: [
      ['ပြင်ဆင်', ['Browser မှာ <b>python.org/shell</b> ဒါမှမဟုတ် <b>replit.com</b>', 'Install မလိုဘဲ စရေးလို့ရ', 'ဖုန်းမှာ Pydroid App']],
      ['စည်းမျဉ်း', ['စာလုံး တစ်လုံး မှားရင် <b>Error</b>', 'စာသားကို "..." ထဲ', 'အပေါ်ကနေ အောက် တစ်ကြောင်းချင်း Run']]
    ],
    et: 'ဥပမာ — Hello, PM!',
    steps: ['<code>print("မင်္ဂလာပါ PM Training Center")</code> ရိုက် → Run', 'Screen ပေါ်မှာ မင်္ဂလာပါ PM Training Center ပေါ်', '<code>print(25 * 4)</code> → 100', '<code>Print("hi")</code> — P အကြီးဆိုရင် Error (NameError)'],
    check: 'Error ပေါ်တာ ပုံမှန်ပါ — Programmer တိုင်း နေ့တိုင်း Error ဖတ်ပြီး ပြင်တယ်',
    gl: [['Code', 'ညွှန်ကြားချက်'], ['Program', 'ပရိုဂရမ်'], ['Programming language', 'ပရိုဂရမ်ဘာသာ'], ['Run', 'လုပ်ဆောင်'], ['Error / Bug', 'အမှား'], ['Debug', 'အမှားရှာပြင်']],
    quiz: [
      ['<code>print(10 + 5)</code> ရဲ့ အဖြေ?', ['10 + 5', '15', 'Error'], 1, 'Python က တွက်ပြီး 15 ပြတယ်။', '"..." မပါရင် ဂဏန်းအဖြစ် တွက်တယ်။'],
      ['<code>print("10 + 5")</code> ရဲ့ အဖြေ?', ['15', '10 + 5', 'Error'], 1, '"..." ထဲမှာ ဆိုရင် စာသားအဖြစ် ပြတယ်။', 'မျက်တောင်အဖွင့်အပိတ် ထဲက အရာက စာသား။'],
      ['ကွန်ပျူတာနဲ့ ပတ်သက်ပြီး မှန်တာ?', ['ကိုယ်တိုင် စဉ်းစားတတ်', 'ပြောတဲ့အတိုင်း အတိအကျ လုပ်', 'အမှားကို အလိုလို ပြင်'], 1, 'ညွှန်ကြားချက် အတိုင်းပဲ လုပ်တယ် — ဒါကြောင့် တိကျရမယ်။', 'ကော်ဖီ စက်ရုပ် ဥပမာကို သတိရပါ။']
    ],
    take: ['Coding = အဆင့်လိုက် ညွှန်ကြားချက်', 'print() နဲ့ ပြ', 'Error ဖတ်ပြီး ပြင် — ပုံမှန်ပဲ']
  }),

  'code-02': L({
    wh: 'Algorithm — ပြဿနာ ဖြေရှင်းဖို့ အဆင့်လိုက် နည်းလမ်း',
    w: 'Code မရေးခင် <b>Algorithm</b> ကို စာနဲ့ (ဒါမှမဟုတ်) <b>Flowchart</b> နဲ့ အရင် ရေးတယ်။ Flowchart သင်္ကေတ — <b>ဘဲဥ</b> (Start/End)၊ <b>စတုဂံ</b> (လုပ်ဆောင်ချက်)၊ <b>စိန်ပုံ</b> (မေးခွန်း Yes/No)၊ <b>မြှား</b> (အစဉ်)။ <b>Pseudocode</b> က Code နဲ့ စာ ကြား ဘာသာ။',
    wx: 'ATM ကနေ ငွေထုတ်ခြင်း — Card ထည့် → PIN ရိုက် → PIN မှန်လား? (No → ပြန်ရိုက်) → ပမာဏ ရိုက် → လက်ကျန် လုံလောက်လား? → ငွေထုတ်။',
    yh: 'စဉ်းစား အရင်၊ ရေး နောက်မှ',
    y: 'Algorithm မရှင်းဘဲ Code တန်းရေးရင် ရှုပ်ပြီး Bug များတယ်။ ကောင်းတဲ့ Programmer တွေက ရေးချိန်ထက် စဉ်းစားချိန် ပိုပေးတယ်။',
    hh: 'Algorithm ရေးနည်း',
    rules: [
      ['အဆင့်', ['<b>Input</b> — ဘာ ရမလဲ', '<b>Process</b> — ဘာ လုပ်မလဲ', '<b>Output</b> — ဘာ ပြမလဲ', 'ဆုံးဖြတ်ချက် / ထပ်လုပ်မှု ရှိလား']],
      ['Flowchart', ['⬭ Start / End', '▭ Process', '◇ Decision (Yes / No)', '▱ Input / Output']]
    ],
    et: 'ဥပမာ — စာမေးပွဲ အောင်/ကျ',
    steps: ['START', 'INPUT အမှတ်', 'IF အမှတ် ≥ 50 THEN OUTPUT "အောင်" ELSE OUTPUT "ကျ"', 'END'],
    table: [['အမှတ်', 'အမှတ် ≥ 50 ?', 'Output'], ['72', 'Yes', 'အောင်'], ['50', 'Yes', 'အောင်'], ['49', 'No', 'ကျ']],
    check: 'Algorithm ကို နမူနာ တန်ဖိုး ၃ ခု (ပုံမှန်၊ နယ်စပ် 50၊ အောက်) နဲ့ စမ်းပါ',
    gl: [['Algorithm', 'ဖြေရှင်းနည်း အဆင့်များ'], ['Flowchart', 'စီးဆင်းမှုပုံ'], ['Pseudocode', 'Code ပုံစံ စာ'], ['Input', 'ထည့်'], ['Decision', 'ဆုံးဖြတ်ချက်'], ['Edge case', 'နယ်စပ် အခြေအနေ']],
    quiz: [
      ['Flowchart မှာ Yes/No မေးခွန်းကို ဘာပုံနဲ့ ဆွဲလဲ?', ['စတုဂံ', 'စိန်ပုံ', 'ဘဲဥ'], 1, 'စိန်ပုံ (Diamond) = Decision။', 'ထောင့် ၄ ထောင့်၊ ဒေါင်လိုက် ချွန်။'],
      ['အမှတ် 50 ဆိုရင် အထက်ပါ Algorithm အရ?', ['အောင်', 'ကျ', 'Error'], 0, '50 ≥ 50 မှန်လို့ အောင်။', '≥ က "ကြီးသို့မဟုတ် ညီ"။'],
      ['Algorithm ရဲ့ အစဉ် မှန်?', ['Output → Input → Process', 'Input → Process → Output', 'Process → Output → Input'], 1, 'ရ → လုပ် → ပြ။', 'Computer Basic သင်ခန်းစာ ၁ ကို သတိရပါ။']
    ],
    take: ['Input → Process → Output', '◇ = ဆုံးဖြတ်ချက်', 'နယ်စပ် တန်ဖိုးနဲ့ စမ်း']
  }),

  'code-03': L({
    wh: 'Variable — နာမည်တပ်ထားတဲ့ ဘူးလေး',
    w: '<b>Variable</b> က တန်ဖိုး သိမ်းထားတဲ့ နာမည်ပါ။ <code>price = 450000</code> — "price" ဆိုတဲ့ ဘူးထဲ 450000 ထည့်။ Data type အဓိက — <b>int</b> (ကိန်းပြည့်)၊ <b>float</b> (ဒသမ)၊ <b>str</b> (စာသား)၊ <b>bool</b> (True/False)။ <code>input()</code> နဲ့ အသုံးပြုသူဆီက တန်ဖိုး တောင်းတယ်။',
    wx: 'ဆိုင်က Laptop ဈေး ပြောင်းရင် Code တစ်ခုလုံး ပြင်စရာ မလို — <code>price</code> Variable တစ်နေရာပဲ ပြင်။',
    yh: 'တန်ဖိုး ပြောင်းလည်း Code မပြောင်း',
    y: 'Variable ကြောင့် Program က တန်ဖိုး မျိုးစုံနဲ့ အလုပ်လုပ်နိုင်တယ်။ နာမည် ရှင်းရှင်း ပေးရင် (<code>total_price</code>) နောက်မှ ဖတ်ရ လွယ်တယ်။',
    hh: 'Variable အသုံးပြုပုံ',
    rules: [
      ['နာမည်ပေး', ['စာလုံးသေး + _ (snake_case)', 'ဂဏန်းနဲ့ မစရ (2price ✗)', 'အဓိပ္ပာယ် ရှိရှိ — qty, price, total']],
      ['Data type', ['<code>qty = 3</code> → int', '<code>rate = 4.5</code> → float', '<code>name = "Ko Aung"</code> → str', '<code>int(input())</code> — စာကို ဂဏန်းပြောင်း']]
    ],
    et: 'ဥပမာ — ဈေးတွက်စက် လေး',
    steps: ['<code>name = input("ပစ္စည်းအမည်: ")</code>', '<code>price = int(input("ဈေး: "))</code>', '<code>qty = int(input("အရေ: "))</code>', '<code>total = price * qty</code> → <code>print(name, total)</code>'],
    table: [['Variable', 'တန်ဖိုး', 'Type'], ['name', '"Mouse"', 'str'], ['price', '8000', 'int'], ['qty', '3', 'int'], ['total', '24000', 'int']],
    check: 'input() က အမြဲ str ပြန်ပေးလို့ int() မပြောင်းရင် "8000" * 3 = "800080008000" ဖြစ်မယ်',
    gl: [['Variable', 'ပြောင်းလဲကိန်း'], ['Assign (=)', 'တန်ဖိုး ထည့်'], ['int / float', 'ကိန်းပြည့် / ဒသမ'], ['str', 'စာသား'], ['bool', 'True / False'], ['input()', 'တောင်းခံ']],
    quiz: [
      ['<code>x = 5</code> ပြီး <code>x = x + 2</code> ဆိုရင် x?', ['5', '7', '52'], 1, '5 + 2 = 7 ကို x ထဲ ပြန်ထည့်။', '= က "ညီ" မဟုတ်၊ "ထည့်" ပါ။'],
      ['ဘယ် Variable နာမည် မှားလဲ?', ['total_price', '2price', 'qty'], 1, 'ဂဏန်းနဲ့ စလို့ မရ။', 'ပထမ စာလုံးကို ကြည့်ပါ။'],
      ['<code>"5" + "3"</code> ရဲ့ အဖြေ?', ['8', '"53"', 'Error'], 1, 'str နှစ်ခု ပေါင်းရင် ဆက်ကပ် — "53"။', '"..." ထဲမှာ ဆိုတော့ ဂဏန်း မဟုတ်၊ စာသား။']
    ],
    take: ['Variable = နာမည်ပါ ဘူး', 'int, float, str, bool', 'input() → int() ပြောင်း']
  }),

  'code-04': L({
    wh: 'if / elif / else — Program ကို ဆုံးဖြတ်ချက် ချခိုင်း',
    w: '<code>if</code> နောက်က အခြေအနေ <b>True</b> ဖြစ်မှ အောက်က Code (Indent လုပ်ထား) ကို Run တယ်။ <code>elif</code> — နောက်ထပ် အခြေအနေ၊ <code>else</code> — ကျန်တာ အားလုံး။ နှိုင်းယှဉ် — <code>== != &gt; &lt; &gt;= &lt;=</code> · ပေါင်းစပ် — <code>and</code>, <code>or</code>, <code>not</code>။',
    wx: 'ဆိုင်မှာ 1,000,000 ကျော် ဝယ်ရင် 5% လျှော့၊ 500,000 ကျော်ရင် 2% လျှော့၊ ကျန်တာ မလျှော့ — ဒါ if/elif/else ပါ။',
    yh: 'Program တိုင်းမှာ ဆုံးဖြတ်ချက် ရှိ',
    y: 'Login စစ် (Password မှန်လား)၊ စတော့ စစ် (ကုန်ပြီလား)၊ အမှတ်စစ် — အားလုံး if နဲ့ပါ။ Python မှာ <b>Indent (Space 4)</b> က မရှိမဖြစ် — မှားရင် Error။',
    hh: 'ရေးပုံ',
    rules: [
      ['ပုံစံ', ['<code>if အခြေအနေ:</code> — <b>:</b> မမေ့', 'အောက်က Code ကို Space 4 Indent', '<code>elif</code> ကြိုက်သလောက်', '<code>else:</code> — နောက်ဆုံး']],
      ['သတိ', ['<code>=</code> ထည့် · <code>==</code> နှိုင်း', 'အပေါ်ကနေ စစ် — ပထမ True တစ်ခုပဲ Run', 'ကြီးတာကို အရင် စစ်']]
    ],
    et: 'ဥပမာ — လျှော့ဈေး တွက်',
    steps: ['<code>amount = int(input("ဝယ်ငွေ: "))</code>', '<code>if amount &gt;= 1000000:</code> → <code>    rate = 0.05</code>', '<code>elif amount &gt;= 500000:</code> → <code>    rate = 0.02</code> · <code>else:</code> → <code>    rate = 0</code>', '<code>print("ပေးရမည်", amount - amount * rate)</code>'],
    table: [['ဝယ်ငွေ', 'rate', 'ပေးရမည်'], ['1,200,000', '5%', '1,140,000'], ['600,000', '2%', '588,000'], ['300,000', '0%', '300,000']],
    check: '500,000 ကို အရင်စစ်ရင် 1,200,000 ကလည်း 2% ပဲ ရသွားမယ် — ကြီးတာ အရင်',
    gl: [['Condition', 'အခြေအနေ'], ['if / elif / else', 'ဆုံးဖြတ်ချက်'], ['Indentation', 'အတွင်းဝင် Space'], ['==', 'ညီလား'], ['and / or', 'နှင့် / သို့မဟုတ်'], ['Boolean', 'True / False']],
    quiz: [
      ['ညီမညီ စစ်ရာမှာ ဘာသုံးလဲ?', ['=', '==', '==='], 1, '== နှိုင်းယှဉ်၊ = က တန်ဖိုးထည့်။', 'Python မှာ = နှစ်ခု။'],
      ['amount = 800000 ဆိုရင် rate?', ['0.05', '0.02', '0'], 1, '800,000 က 1,000,000 မပြည့်၊ 500,000 ကျော် — 2%။', 'အပေါ်ကနေ တစ်ခုချင်း စစ်ကြည့်ပါ။'],
      ['if အောက်က Code ကို Indent မလုပ်ရင်?', ['ပုံမှန် Run', 'IndentationError', 'ကျော်သွား'], 1, 'Python က Indent နဲ့ Code အုပ်စုကို သိတာမို့ Error။', 'Python မှာ Space က အရေးကြီးတယ်။']
    ],
    take: ['if : + Indent 4', '== နှိုင်း၊ = ထည့်', 'ကြီးတာ အရင် စစ်']
  }),

  'code-05': L({
    wh: 'Loop — အလုပ်တူကို အကြိမ်ကြိမ် အလိုလို',
    w: '<b>for</b> loop — အရေအတွက် သိရင် (<code>for i in range(5):</code> → ၅ ကြိမ်)၊ စာရင်းထဲက တစ်ခုချင်း။ <b>while</b> loop — အခြေအနေ True ဖြစ်နေသရွေ့ ဆက်လုပ်။ <code>break</code> — ချက်ချင်း ထွက်။ while မှာ အဆုံးမသတ်ရင် <b>Infinite loop</b> ဖြစ်တယ်။',
    wx: 'ကျောင်းသား ၃၀ ယောက်ကို "မင်္ဂလာပါ [နာမည်]" Message ပို့ — print ၃၀ ကြောင်း ရေးစရာ မလို၊ Loop ၂ ကြောင်း။',
    yh: 'ကွန်ပျူတာရဲ့ အားသာချက် — ထပ်ခါထပ်ခါ မပျင်း',
    y: 'လူက ၁,၀၀၀ ကြိမ် လုပ်ရင် ပင်ပန်းပြီး မှားတယ်။ Loop က တစ်သန်း ကြိမ်ကိုလည်း စက္ကန့်ပိုင်းအတွင်း မမှားဘဲ လုပ်တယ်။',
    hh: 'Loop ၂ မျိုး',
    rules: [
      ['for', ['<code>for i in range(1, 6):</code> → 1, 2, 3, 4, 5', '<code>for name in names:</code> — စာရင်းထဲ တစ်ခုချင်း', 'အရေအတွက် သိရင်']],
      ['while', ['<code>while stock &gt; 0:</code>', 'Loop ထဲမှာ Variable ပြောင်းရမယ် (stock = stock − 1)', 'အရေအတွက် မသိရင်၊ <code>break</code> နဲ့ ထွက်']]
    ],
    et: 'ဥပမာ — အမြှောက်ဇယား နဲ့ စုစုပေါင်း',
    steps: ['<code>for i in range(1, 11):</code>', '<code>    print("7 x", i, "=", 7 * i)</code> → 7 x 1 = 7 … 7 x 10 = 70', '<code>total = 0</code> · <code>for p in [8000, 15000, 6000]:</code> → <code>    total = total + p</code>', '<code>print(total)</code> → 29000'],
    check: 'range(1, 11) က 1 ကနေ 10 ထိ — နောက်ဆုံး ဂဏန်း မပါ',
    gl: [['Loop', 'ပတ်လည်လုပ်'], ['for', 'အကြိမ်ရေသတ်မှတ် loop'], ['while', 'အခြေအနေ loop'], ['range()', 'ဂဏန်းစဉ်'], ['break', 'ထွက်'], ['Infinite loop', 'အဆုံးမရှိ loop']],
    quiz: [
      ['<code>range(3)</code> က ဘာဂဏန်းတွေ ထုတ်လဲ?', ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3'], 1, '0 က စပြီး 3 မပါ — 0, 1, 2။', 'Python က 0 က စရေတွက်တယ်။'],
      ['<code>while x &gt; 0:</code> ထဲမှာ x မပြောင်းရင်?', ['တစ်ကြိမ်ပဲ Run', 'Infinite loop', 'Error'], 1, 'အခြေအနေ အမြဲ True ဖြစ်နေလို့ မရပ်ဘူး။', 'ဘယ်တော့ x > 0 မှားလာမလဲ။'],
      ['[8000, 15000, 6000] ပေါင်းရင်?', ['29000', '23000', '21000'], 0, '8,000 + 15,000 + 6,000 = 29,000။', 'Loop က တစ်ခုချင်း total ထဲ ပေါင်းတယ်။']
    ],
    take: ['for — အရေ သိ၊ while — အခြေအနေ', 'range(a, b) — b မပါ', 'while ထဲမှာ Variable ပြောင်း']
  }),

  'code-06': L({
    wh: 'Function — Code အပိုင်းကို နာမည်ပေးပြီး ပြန်ခေါ်သုံး',
    w: '<code>def</code> နဲ့ Function ဖန်တီးတယ်။ <b>Parameter</b> — အထဲ ထည့်ပေးတဲ့ တန်ဖိုး၊ <b>return</b> — ပြန်ထုတ်ပေးတဲ့ ရလဒ်။ <code>print()</code>၊ <code>input()</code>၊ <code>len()</code> တွေလည်း Python က ကြိုရေးထားတဲ့ Function တွေပါ။',
    wx: 'ဆိုင်မှာ "Invoice တွက်" ဆိုတဲ့ နည်းလမ်းကို ဝန်ထမ်းတိုင်း သင်ပေးထား — ဈေး၊ အရေ ပေးရင် စုစုပေါင်း ပြန်ပေး။ Function လည်း အဲဒီလိုပဲ။',
    yh: 'Don\'t Repeat Yourself (DRY)',
    y: 'Code တူတူ ၅ နေရာ ကူးထားရင် ပြင်တဲ့အခါ ၅ နေရာ ပြင်ရပြီး တစ်နေရာ မေ့ရင် Bug။ Function တစ်ခုထဲ ထားရင် တစ်နေရာ ပြင်ရုံ။',
    hh: 'Function ရေးပုံ',
    rules: [
      ['ဖန်တီး', ['<code>def total(price, qty):</code>', '<code>    return price * qty</code>', 'Indent 4 · : မမေ့']],
      ['ခေါ်သုံး', ['<code>t = total(8000, 3)</code> → 24000', 'Parameter အစဉ် မှန်ရမယ်', 'return မပါရင် None ပြန်ရ']]
    ],
    et: 'ဥပမာ — လျှော့ဈေး Function',
    steps: ['<code>def discount(amount):</code>', '<code>    if amount &gt;= 1000000: return amount * 0.95</code>', '<code>    elif amount &gt;= 500000: return amount * 0.98</code> · <code>    return amount</code>', '<code>print(discount(1200000))</code> → 1140000.0 · <code>print(discount(300000))</code> → 300000'],
    check: 'Function ကို ဘယ်နှခါ ခေါ်ခေါ် Code က တစ်နေရာတည်း',
    gl: [['Function', 'လုပ်ဆောင်ချက်'], ['def', 'Function ဖန်တီး'], ['Parameter', 'ထည့်တန်ဖိုး'], ['Argument', 'ခေါ်ရာတွင် ပေးတန်ဖိုး'], ['return', 'ပြန်ပေး'], ['DRY', 'ထပ်မရေးနဲ့']],
    quiz: [
      ['<code>def add(a, b): return a + b</code> · <code>add(4, 6)</code>?', ['46', '10', 'None'], 1, '4 + 6 = 10။', 'ဂဏန်း ၂ ခု ပေါင်းတယ်။'],
      ['Function ဖန်တီးရန် keyword?', ['function', 'def', 'func'], 1, 'Python မှာ def (define)။', 'Define ရဲ့ အတိုကောက်။'],
      ['return မပါတဲ့ Function ကို print လုပ်ရင်?', ['0', 'None', 'Error'], 1, 'ဘာမှ မပြန်ပေးရင် None။', 'ပြန်ပေးတာ မရှိ = ဘာမှမရှိ (None)။']
    ],
    take: ['def name(params): … return', 'ထပ်သုံး Code = Function', 'Parameter အစဉ် မှန်']
  }),

  'code-07': L({
    wh: 'HTML က ဖွဲ့စည်းပုံ၊ CSS က အလှဆင်',
    w: 'ဝဘ်စာမျက်နှာတိုင်း <b>HTML</b> (ဘာရှိလဲ — ခေါင်းစဉ်၊ စာ၊ ပုံ၊ Link) နဲ့ <b>CSS</b> (ဘယ်လိုပုံစံ — အရောင်၊ Font၊ နေရာ) နဲ့ ဖွဲ့ထားတယ်။ HTML က <b>Tag</b> တွေနဲ့ — <code>&lt;h1&gt;</code> ခေါင်းစဉ်၊ <code>&lt;p&gt;</code> စာပိုဒ်၊ <code>&lt;img&gt;</code> ပုံ၊ <code>&lt;a&gt;</code> Link။ အဖွင့် Tag နဲ့ အပိတ် Tag (<code>&lt;/h1&gt;</code>) ရှိတယ်။',
    wx: 'အိမ်ဆောက်တာနဲ့ တူတယ် — HTML က အုတ်၊ နံရံ၊ တံခါး (ဖွဲ့စည်းပုံ)၊ CSS က ဆေးသုတ်၊ ပရိဘောဂ (အလှ)။',
    yh: 'ကိုယ်ပိုင် Website ကို ကိုယ်တိုင်',
    y: 'ဆိုင်ရဲ့ Landing page၊ Portfolio — HTML/CSS အခြေခံ သိရင် ကိုယ်တိုင် လုပ်နိုင်တယ်။ ဒီ PM Training Center Website ကိုယ်တိုင်လည်း HTML/CSS နဲ့ ဆောက်ထားတာပါ။',
    hh: 'အခြေခံ Tag နဲ့ CSS',
    rules: [
      ['HTML Tag', ['<code>&lt;h1&gt;…&lt;/h1&gt;</code> ခေါင်းစဉ်ကြီး', '<code>&lt;p&gt;…&lt;/p&gt;</code> စာပိုဒ်', '<code>&lt;img src="logo.png"&gt;</code> ပုံ', '<code>&lt;a href="https://…"&gt;Link&lt;/a&gt;</code>']],
      ['CSS', ['<code>h1 { color: navy; }</code>', '<code>p { font-size: 18px; }</code>', '<code>.btn { background: gold; padding: 12px; }</code>', 'Selector { property: value; }']]
    ],
    et: 'ဥပမာ — ဆိုင် Landing page အသေး (index.html)',
    steps: ['<code>&lt;h1&gt;PM Computer&lt;/h1&gt;</code>', '<code>&lt;p&gt;Laptop အသစ်/အဟောင်း · ပြင်ဆင်ရေး&lt;/p&gt;</code>', '<code>&lt;a class="btn" href="tel:0925555xxxx"&gt;ဖုန်းဆက်ရန်&lt;/a&gt;</code>', '<code>&lt;style&gt; h1{color:#0E2340} .btn{background:#F2B705;padding:12px;border-radius:8px} &lt;/style&gt;</code>'],
    check: 'ဖိုင်ကို index.html လို့ သိမ်းပြီး Browser နဲ့ ဖွင့် — ချက်ချင်း မြင်ရ',
    gl: [['HTML', 'ဝဘ် ဖွဲ့စည်းပုံ ဘာသာ'], ['CSS', 'ဝဘ် ပုံစံ ဘာသာ'], ['Tag', 'အမှတ်အသား'], ['Attribute', 'Tag ရဲ့ ဂုဏ်သတ္တိ (href, src)'], ['Selector', 'ရွေးချယ်သူ'], ['Browser', 'ဝဘ်ဖွင့်ဆော့ဖ်ဝဲ']],
    quiz: [
      ['စာမျက်နှာ ခေါင်းစဉ်အကြီးဆုံး Tag?', ['&lt;p&gt;', '&lt;h1&gt;', '&lt;a&gt;'], 1, 'h1 = Heading 1။', 'Heading ရဲ့ အတိုကောက်။'],
      ['ခေါင်းစဉ် အရောင်ပြောင်းချင်ရင် ဘာနဲ့?', ['HTML', 'CSS', 'Python'], 1, 'ပုံစံ / အလှ = CSS။', 'အိမ်ဆေးသုတ်တာ ဘယ်ဟာလဲ။'],
      ['Link ဖန်တီးရန် Attribute?', ['src', 'href', 'class'], 1, '&lt;a href="..."&gt; — href က သွားမယ့် လိပ်စာ။', 'src က ပုံ အတွက်ပါ။']
    ],
    take: ['HTML = ဖွဲ့စည်းပုံ၊ CSS = အလှ', 'h1, p, img, a', 'selector { property: value; }']
  }),

  'code-08': L({
    wh: 'Mini Project — သင်ခဲ့သမျှ ပေါင်းပြီး Program တစ်ခု',
    w: 'Project — <b>"ဆိုင် ဈေးတွက်စက်"</b>။ ပစ္စည်းတွေကို တစ်ခုချင်း ထည့် (Loop + input)၊ ဈေး × အရေ (Variable + Function)၊ လျှော့ဈေး (if/elif)၊ "done" ရိုက်ရင် ရပ် (while + break)၊ နောက်ဆုံး Invoice ပြ (print)။ ပြီးရင် ကိုယ်ပိုင် Idea နဲ့ ချဲ့ထွင်။',
    wx: 'ဆိုင်မှာ ဂဏန်းပေါင်းစက်နဲ့ တွက်နေတာကို ကိုယ်ရေးထားတဲ့ Program လေးနဲ့ အစားထိုးလိုက်တာ — ပထမဆုံး အသုံးဝင်တဲ့ Program!',
    yh: 'Project ပြီးမှ တကယ် တတ်',
    y: 'သီးခြား သင်ခန်းစာတွေ နားလည်တာနဲ့ အပိုင်းတွေ ပေါင်းပြီး Program အပြည့် ရေးနိုင်တာ ကွာတယ်။ Project က Portfolio အဖြစ် အလုပ်လျှောက်ရာမှာလည်း ပြလို့ရတယ်။',
    hh: 'Project အဆင့်',
    rules: [
      ['အစီအစဉ်', ['Algorithm / Flowchart အရင်ဆွဲ', 'အပိုင်းငယ် တစ်ခုချင်း ရေး → Run → စမ်း', 'ပြီးမှ နောက်တစ်ပိုင်း ဆက်']],
      ['ချဲ့ထွင်ရန် Idea', ['ပစ္စည်းစာရင်း (list) နဲ့ အမည်ပါ Invoice', 'ငွေလက်ခံ → ပြန်အမ်းငွေ တွက်', 'Invoice ကို ဖိုင် (.txt) ထဲ သိမ်း', 'HTML page နဲ့ ပြ']]
    ],
    et: 'Code (အကျဉ်း)',
    steps: ['<code>def line_total(p, q): return p * q</code>', '<code>total = 0</code> · <code>while True:</code> → <code>    p = input("ဈေး (done = ပြီး): ")</code> → <code>    if p == "done": break</code>', '<code>    q = int(input("အရေ: "))</code> → <code>    total = total + line_total(int(p), q)</code>', '<code>if total &gt;= 1000000: total = total * 0.95</code> → <code>print("ပေးရမည်:", total)</code>'],
    table: [['ထည့်', 'ရလဒ်'], ['ဈေး 450000 · အရေ 2', 'total 900,000'], ['ဈေး 150000 · အရေ 1', 'total 1,050,000'], ['done', '≥ 1,000,000 → 5% လျှော့ → 997,500']],
    check: '1,050,000 × 0.95 = 997,500 — Program ရလဒ်နဲ့ လက်တွက် တိုက်စစ်',
    gl: [['Project', 'လုပ်ငန်းစီမံကိန်း'], ['Requirement', 'လိုအပ်ချက်'], ['Test', 'စမ်းသပ်'], ['Refactor', 'Code ပြန်သပ်ရပ်အောင်'], ['Portfolio', 'လက်ရာစုစည်းမှု'], ['Feature', 'လုပ်ဆောင်ချက်']],
    quiz: [
      ['"done" ရိုက်ရင် Loop ထဲက ထွက်ဖို့?', ['continue', 'break', 'return'], 1, 'break က Loop ကို ချက်ချင်း ရပ်တယ်။', 'ချိုး (break) ထွက်တာ။'],
      ['Project ကို ဘယ်လို ရေးသင့်လဲ?', ['တစ်ခါတည်း အကုန်ရေးပြီးမှ Run', 'အပိုင်းငယ် ရေး → Run → စမ်း', 'Run မလုပ်ဘဲ ပို့'], 1, 'အပိုင်းလိုက် စမ်းရင် Bug ကို ချက်ချင်း ရှာတွေ့။', 'Error ၂၀ တစ်ခါတည်း ပေါ်ရင် ရှာရ ခက်တယ်။'],
      ['input() ကနေ ရတဲ့ ဈေးကို တွက်ဖို့?', ['int() ပြောင်း', 'str() ပြောင်း', 'ဘာမှ မလို'], 0, 'input() က str — ဂဏန်းအဖြစ် တွက်ရင် int() လို။', 'သင်ခန်းစာ ၃ ကို သတိရပါ။']
    ],
    take: ['Algorithm → အပိုင်းလိုက် ရေး → စမ်း', 'Variable + if + Loop + Function ပေါင်း', 'ကိုယ်ပိုင် Idea နဲ့ ချဲ့']
  })
};
