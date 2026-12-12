// 07 Coding — detailed sections (Python + HTML/CSS)
const D = require('./_D');

module.exports = {
  'code-01': D({
    deep: [
      ['Programming language ဆိုတာ', 'ကွန်ပျူတာက 0 နဲ့ 1 ပဲ နားလည်တယ်။ <b>Python</b>, JavaScript, Java လို ဘာသာစကားတွေက လူဖတ်လို့ရတဲ့ ညွှန်ကြားချက်ကို ကွန်ပျူတာ နားလည်အောင် ပြန်ဆိုပေးတယ်။ Python — စာကြောင်း ရိုးရှင်း၊ Data/AI/Automation မှာ အသုံးများ၊ စတင်သူ အတွက် အကောင်းဆုံး။ JavaScript — Website, HTML/CSS — Web page ဖွဲ့စည်းပုံ/အလှ။'],
      ['ဘယ်မှာ Code ရေး/Run မလဲ', '(၁) Online — <b>Google Colab</b>, Replit, Programiz (Install မလို) (၂) Computer — python.org ကနေ Python Install + <b>VS Code</b> (Python Extension) — <b>python hello.py</b> နဲ့ Run (၃) ဖုန်း — Pydroid 3 (Android)။ ဖိုင် Extension — <b>.py</b>။'],
      ['Error ဖတ်နည်း', 'Error message ရဲ့ <b>နောက်ဆုံးကြောင်း</b>ကို အရင်ဖတ် — <b>SyntaxError</b> (စာလုံး/ကွင်း/: မှား) · <b>NameError</b> (Variable နာမည် မရှိ/စာလုံးပေါင်း) · <b>TypeError</b> (စာနဲ့ ဂဏန်း ပေါင်း) · <b>IndentationError</b> (Space မညီ)။ "line 3" ဆိုတဲ့ နံပါတ်ကို ကြည့်ပြီး အဲဒီ (သို့) အပေါ်တစ်ကြောင်း စစ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — print နဲ့ f-string', steps: ['name = "Aung"', 'age = 17', 'print(f"မင်္ဂလာပါ {name}၊ အသက် {age} နှစ်")', 'Output: မင်္ဂလာပါ Aung၊ အသက် 17 နှစ်'],
        check: 'f"…{variable}…" — စာထဲ တန်ဖိုး ထည့်တဲ့ အလွယ်ဆုံးနည်း' },
      { t: 'ဥပမာ ၃ — Error ၃ မျိုး ပြင်', steps: ['print("Hello) → SyntaxError → print("Hello")', 'pritn("Hi") → NameError → print("Hi")', 'print("Age: " + 17) → TypeError → print("Age: " + str(17))'],
        table: [['Error', 'အကြောင်း', 'ပြင်'], ['SyntaxError', '" မပိတ်', '"…" ပိတ်'], ['NameError', 'pritn', 'print'], ['TypeError', 'str + int', 'str(17)']],
        check: 'Error က ရန်သူ မဟုတ် — ပြင်ရမယ့်နေရာ ပြတဲ့ ညွှန်ပြ' }
    ],
    err: [
      ['Print("Hi") — P အကြီး', 'Python က <b>စာလုံးအကြီး/အသေး ခွဲ</b> — print'],
      ['မြန်မာ ‘ ’ “ ” Quote (Word က ကူး)', 'Keyboard ရဲ့ <b>" "</b> ရိုးရိုး'],
      ['Error ပေါ်တာနဲ့ Code အကုန်ဖျက်', 'Error <b>နောက်ဆုံးကြောင်း + line နံပါတ်</b> ဖတ်']
    ],
    prac: [
      ['print("2" + "3") ရလဒ်?', '<b>23</b> (စာ ဆက်)'],
      ['print(2 + 3) ရလဒ်?', '<b>5</b>'],
      ['ကိုယ့်နာမည်၊ မြို့၊ ကြိုက်တဲ့ အစား ၃ ကြောင်း f-string နဲ့ print ပါ', 'name/city/food Variable ၃ ခု + <b>print(f"…")</b>']
    ],
    quiz: [
      ['Python ဖိုင် Extension?', ['.py', '.pt', '.python'], 0, '.py။', 'p y။'],
      ['pritn("Hi") က ဘာ Error?', ['NameError', 'TypeError', 'ZeroDivisionError'], 0, 'မရှိတဲ့ နာမည်။', 'နာမည်။'],
      ['f"{x}" ရဲ့ f?', ['format — Variable ထည့်', 'file', 'float'], 0, 'Formatted string။', 'Format။']
    ]
  }),

  'code-02': D({
    deep: [
      ['Computational thinking ၄ ချက်', '<b>Decomposition</b> — ပြဿနာကြီးကို အပိုင်းငယ်ခွဲ · <b>Pattern recognition</b> — ထပ်တူ အပိုင်း ရှာ · <b>Abstraction</b> — အရေးကြီးတာပဲ ယူ (မလိုတာ ဖယ်) · <b>Algorithm</b> — အဆင့်လိုက် ဖြေရှင်းချက် ရေး။ Code မရေးခင် စာရွက်ပေါ်မှာ ဒီ ၄ ချက်နဲ့ စဉ်းစား။'],
      ['Pseudocode', 'ဘာသာစကား မဟုတ်ဘဲ "Code လို" ရေးတဲ့ အကြမ်း — <b>INPUT score / IF score >= 50 THEN print "Pass" ELSE print "Fail" / END IF</b>။ Flowchart ထက် မြန်၊ Python ပြောင်းရလွယ်။ စာကြောင်းတစ်ကြောင်း = အဆင့်တစ်ဆင့်။'],
      ['Test case ရေးနည်း', 'Program မှန်လား စမ်းဖို့ — <b>ပုံမှန်</b> (75), <b>နယ်စပ်</b> (49, 50, 100), <b>မှားတဲ့ Input</b> (-5, "abc", ဗလာ)။ ရလဒ် မျှော်မှန်းချက်ကို <b>အရင်</b> ရေးထားပြီးမှ Run။ နယ်စပ်တန်ဖိုးမှာ အမှား အများဆုံး ပေါ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Decomposition — ဆိုင် Bill', steps: ['1. ပစ္စည်း + အရေ + ဈေး ထည့်', '2. ပစ္စည်းတစ်ခုချင်း ငွေ = အရေ × ဈေး', '3. စုစုပေါင်း ပေါင်း', '4. 100,000 ကျော်ရင် 5% လျှော့', '5. Bill print'],
        check: 'အပိုင်းတစ်ခုချင်း သီးခြား ရေး/စမ်း' },
      { t: 'ဥပမာ ၃ — Test table', steps: ['Rule: score ≥ 50 → Pass'],
        table: [['Input', 'မျှော်', 'အမျိုးအစား'], ['75', 'Pass', 'ပုံမှန်'], ['50', 'Pass', 'နယ်စပ်'], ['49', 'Fail', 'နယ်စပ်'], ['-5', 'Error/Invalid', 'မှား']],
        check: '50 မှာ > သုံးမိရင် Fail ထွက် — နယ်စပ်က ဖမ်း' }
    ],
    err: [
      ['စဉ်းစားမှုမရှိဘဲ Code တန်းရေး', '<b>Pseudocode/Flowchart</b> အရင်'],
      ['ပုံမှန် Input တစ်ခုပဲ စမ်း', '<b>နယ်စပ်</b> + မှား Input'],
      ['Program အကြီးကြီး တစ်ခါတည်း ရေးပြီးမှ Run', '<b>အပိုင်းလိုက်</b> ရေး → Run → ဆက်']
    ],
    prac: [
      ['"ကြီးတဲ့ ဂဏန်း ၂ ခုထဲက ရှာ" Pseudocode?', 'INPUT a, b / IF a > b THEN print a ELSE print b'],
      ['Rule "age ≥ 18 → Adult" — နယ်စပ် Test value ၂ ခု?', '<b>17, 18</b>'],
      ['"ကျောင်းသား အမှတ် ၅ ဘာသာ ပျမ်းမျှ + အဆင့်" ကို Decomposition ၄–၅ ဆင့် ခွဲရေးပါ', 'Input ၅ · ပေါင်း · ÷5 · <b>IF အဆင့်</b> · Print']
    ],
    quiz: [
      ['ပြဿနာကြီး အပိုင်းခွဲ?', ['Decomposition', 'Abstraction', 'Syntax'], 0, 'ခွဲခြမ်း။', 'De-compose။'],
      ['score >= 50 — ဘယ် Test value အရေးကြီး?', ['49 နဲ့ 50', '75', '1000'], 0, 'နယ်စပ်။', 'အစွန်း။'],
      ['Code မဟုတ်တဲ့ Code-လို အကြမ်း?', ['Pseudocode', 'Bytecode', 'Barcode'], 0, 'Pseudo = အတု။', 'အတု Code။']
    ]
  }),

  'code-03': D({
    deep: [
      ['Operator များ', '<b>+ − * /</b> — / က အမြဲ float (7/2 = 3.5) · <b>//</b> — စားလဒ် ကိန်းပြည့် (7//2 = 3) · <b>%</b> — အကြွင်း (7%2 = 1 — စုံ/မ စစ်) · <b>**</b> — ထပ်ကိန်း (2**3 = 8)။ += (x += 1 → x = x + 1)။'],
      ['List — တန်ဖိုး အများ', '<b>prices = [15900, 390, 590]</b> · prices[0] → 15900 (Index 0 က စ) · prices[-1] → နောက်ဆုံး · <b>len(prices)</b> → 3 · <b>sum(prices)</b> · <b>prices.append(450)</b> — ထပ်ထည့်။ Dictionary — <b>{"name": "Aung", "score": 85}</b> — နာမည်နဲ့ တန်ဖိုး တွဲ။'],
      ['Type ပြောင်းခြင်း', '<b>input()</b> က အမြဲ str ပြန်ပေးတယ် — ဂဏန်းလိုရင် <b>int(input())</b> / float()။ <b>str(85)</b> — စာ ပြောင်း · <b>type(x)</b> — အမျိုးအစား စစ် · <b>round(3.14159, 2)</b> → 3.14 · ငွေ ပုံစံ — f"{12500:,}" → 12,500။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Bill (List)', steps: ['items = ["Mouse", "Bag"]', 'prices = [390, 590]', 'total = sum(prices)', 'print(f"ပစ္စည်း {len(items)} ခု — စုစုပေါင်း ฿{total:,}")'],
        check: 'Output: ပစ္စည်း 2 ခု — စုစုပေါင်း ฿980' },
      { t: 'ဥပမာ ၃ — မိနစ် → နာရီ:မိနစ်', steps: ['mins = 135', 'h = mins // 60 → 2', 'm = mins % 60 → 15', 'print(f"{h} နာရီ {m} မိနစ်")'],
        table: [['Expression', 'ရလဒ်'], ['135 // 60', '2'], ['135 % 60', '15'], ['135 / 60', '2.25']],
        check: '2 × 60 + 15 = 135' }
    ],
    err: [
      ['age = input() ပြီး age + 1', '<b>int(input())</b>'],
      ['list[1] က ပထမ ထင်', 'Index <b>0</b> က စ'],
      ['Variable နာမည် Space ပါ (my price)', '<b>my_price</b> (snake_case)']
    ],
    prac: [
      ['17 % 5 ?', '<b>2</b>'],
      ['nums = [4, 8, 15] — nums[-1] ?', '<b>15</b>'],
      ['ဈေး ၃ ခု input ယူပြီး List ထဲထည့်၊ စုစုပေါင်း နဲ့ ပျမ်းမျှ print ပါ', 'append ×3 · sum() · <b>sum()/len()</b>']
    ],
    quiz: [
      ['7 // 2 ?', ['3', '3.5', '1'], 0, 'ကိန်းပြည့် စားလဒ်။', 'နှစ်ချောင်း။'],
      ['input() ပြန်ပေးတဲ့ Type?', ['str', 'int', 'float'], 0, 'အမြဲ စာ။', 'String။'],
      ['ဂဏန်း စုံ/မ စစ်?', ['x % 2', 'x // 2', 'x ** 2'], 0, 'အကြွင်း 0 = စုံ။', 'အကြွင်း။']
    ]
  }),

  'code-04': D({
    deep: [
      ['if / elif / else', 'အခြေအနေ အများကို <b>elif</b> နဲ့ ဆက် — ပထမ မှန်တာ တစ်ခုပဲ Run ပြီး ကျန် ကျော်။ <b>else</b> — ဘာမှ မမှန်ရင်။ Comparison — <b>== != > < >= <=</b>။ Logical — <b>and</b> (နှစ်ခုလုံး), <b>or</b> (တစ်ခု), <b>not</b> (ပြောင်းပြန်)။'],
      ['Membership နဲ့ Truthiness', '<b>if shop in ["TCL", "KT"]:</b> — List ထဲ ပါလား · <b>if "@" in email:</b> — စာထဲ ပါလား။ Python မှာ 0, "" (ဗလာ), [] (List ဗလာ), None က <b>False</b> လို့ ယူ — <b>if name:</b> = name ဗလာ မဟုတ်ရင်။'],
      ['Input စစ်ဆေးခြင်း', 'ဂဏန်းမဟုတ်တဲ့ Input ကို — <b>if text.isdigit():</b> (သို့) <b>try: … except ValueError:</b>။ အမှတ် 0–100 ပြင်ပ — "Invalid" ပြ။ User က ဘာမဆို ရိုက်နိုင်လို့ Program က ပျက်မသွားအောင် အရင်စစ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Grade', steps: ['score = int(input("Score: "))', 'if score < 0 or score > 100: print("Invalid")', 'elif score >= 80: print("Distinction")', 'elif score >= 50: print("Pass")', 'else: print("Fail")'],
        table: [['Input', 'Output'], ['85', 'Distinction'], ['50', 'Pass'], ['30', 'Fail'], ['120', 'Invalid']],
        check: 'Invalid စစ်ချက် ရှေ့ဆုံး' },
      { t: 'ဥပမာ ၃ — try/except', steps: ['text = input("Price: ")', 'try: price = int(text)', 'except ValueError: print("ဂဏန်းပဲ ရိုက်ပါ")'],
        check: '"abc" ရိုက်လည်း Program မပျက်' }
    ],
    err: [
      ['if score = 50:', 'နှိုင်း <b>==</b>'],
      ['if score > 50 or < 100:', '<b>score > 50 and score < 100</b> (သို့) 50 < score < 100'],
      ['if တိုင်း သီးခြား (elif မသုံး) — ၂ ခု Print', '<b>elif</b> — တစ်ခုပဲ']
    ],
    prac: [
      ['x = 0 · if x: print("A") else: print("B")', '<b>B</b> (0 = False)'],
      ['age 13–19 ဆိုရင် "Teen" Condition?', '<b>if 13 <= age <= 19:</b>'],
      ['Login — username "admin" နဲ့ password "1234" နှစ်ခုလုံး မှန်မှ "Welcome" Program ရေးပါ', '<b>if user == "admin" and pw == "1234":</b>']
    ],
    quiz: [
      ['"KT" in ["TCL","KT"]?', ['True', 'False', 'Error'], 0, 'List ထဲ ပါ။', 'in။'],
      ['Error ဖမ်း?', ['try / except', 'if / else', 'for'], 0, 'Exception handling။', 'ကြိုးစား/ဖမ်း။'],
      ['not True ?', ['False', 'True', 'None'], 0, 'ပြောင်းပြန်။', 'မဟုတ်။']
    ]
  }),

  'code-05': D({
    deep: [
      ['List ကို Loop', '<b>for p in prices:</b> — တန်ဖိုးတစ်ခုချင်း · <b>for i, p in enumerate(prices):</b> — နံပါတ် + တန်ဖိုး · <b>for i in range(len(prices)):</b> — Index။ စုစုပေါင်း Pattern — <b>total = 0</b> → Loop ထဲ <b>total += p</b>။ ရေတွက် Pattern — count = 0 → if … count += 1။'],
      ['break နဲ့ continue', '<b>break</b> — Loop ချက်ချင်း ရပ် (ရှာတွေ့ပြီ) · <b>continue</b> — ဒီတစ်ကြိမ် ကျော်ပြီး နောက်တစ်ကြိမ် ဆက် (ဥပမာ အနုတ်ဂဏန်း ကျော်)။ <b>while True:</b> + break — User က "q" မရိုက်မချင်း ဆက် Menu Program။'],
      ['Nested loop နဲ့ Infinite loop', 'Loop ထဲ Loop — အတန်း × ကော်လံ (အမြှောက်ဇယား)။ <b>while</b> မှာ Condition ကို False ဖြစ်စေမယ့် Variable မပြောင်းရင် အဆုံးမရှိ (Infinite) — <b>Ctrl + C</b> နဲ့ ရပ်။ Loop ထဲ print ထည့်ပြီး Variable ပြောင်းလား ကြည့်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — အမြင့်ဆုံး ရှာ (max မသုံးဘဲ)', steps: ['scores = [65, 82, 47, 91, 70]', 'best = scores[0]', 'for s in scores: if s > best: best = s', 'print(best) → 91'],
        check: 'Loop တစ်ကြိမ်ချင်း best ကို နှိုင်းပြီး update' },
      { t: 'ဥပမာ ၃ — Menu (while + break)', steps: ['while True:', '  cmd = input("1=Add 2=Total q=Quit: ")', '  if cmd == "q": break', '  elif cmd == "1": items.append(int(input("Price: ")))', '  elif cmd == "2": print(sum(items))'],
        check: '"q" ရိုက်မှ ထွက်' }
    ],
    err: [
      ['while x < 10: print(x) (x မတိုး)', 'Loop ထဲ <b>x += 1</b>'],
      ['range(1, 10) က 10 ပါ ထင်', 'range(1, <b>11</b>) — 10 ပါချင်ရင်'],
      ['total = 0 ကို Loop ထဲ ထား (အမြဲ 0 ပြန်)', 'Loop <b>အပြင်</b>မှာ total = 0']
    ],
    prac: [
      ['range(0, 10, 2) ထုတ်ပေးတာ?', '<b>0, 2, 4, 6, 8</b>'],
      ['1 ကနေ 100 အထိ စုံကိန်းတွေ ပေါင်းလဒ်?', 'for i in range(2, 101, 2): total += i → <b>2550</b>'],
      ['ဈေး List ထဲက 1,000 ကျော်တာ ဘယ်နှခု ရှိလဲ ရေတွက်ပါ', 'count = 0 · for p in prices: <b>if p > 1000: count += 1</b>']
    ],
    quiz: [
      ['Loop ချက်ချင်း ရပ်?', ['break', 'continue', 'pass'], 0, 'ထွက်။', 'ချိုး။'],
      ['ဒီတစ်ကြိမ် ကျော်?', ['continue', 'break', 'return'], 0, 'နောက်တစ်ကြိမ် ဆက်။', 'ဆက်။'],
      ['Infinite loop ရပ်?', ['Ctrl + C', 'Ctrl + Z', 'Esc'], 0, 'KeyboardInterrupt။', 'C။']
    ]
  }),

  'code-06': D({
    deep: [
      ['return vs print', '<b>print</b> — Screen ပေါ် ပြရုံ · <b>return</b> — တန်ဖိုးကို ခေါ်တဲ့နေရာ ပြန်ပို့ (Variable ထဲ ထည့်/ထပ်တွက်လို့ရ)။ return ပြီးတာနဲ့ Function ချက်ချင်း ပြီး။ return မပါရင် <b>None</b> ပြန်။ Function ကောင်း — တွက်ပြီး return၊ print ကို ပြင်ပကနေ။'],
      ['Default parameter နဲ့ Keyword argument', '<b>def price_after(price, discount=0.1):</b> — discount မပေးရင် 10%။ ခေါ်ပုံ — price_after(1000), price_after(1000, 0.2), <b>price_after(discount=0.2, price=1000)</b> (နာမည်နဲ့ ဆို အစဉ်မလို)။'],
      ['Scope နဲ့ Docstring', 'Function ထဲ ကြေညာတဲ့ Variable က <b>Function ထဲမှာပဲ</b> ရှိ (Local) — အပြင်က မမြင်။ အပြင် Variable ပြင်ချင်ရင် Parameter နဲ့ ပို့ပြီး return ပြန်ယူ (global ရှောင်)။ Docstring — <b>"""ဈေးလျှော့ တွက်တယ်"""</b> ကို def အောက် ပထမကြောင်း — help(price_after) နဲ့ ဖတ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — VAT Function', steps: ['def with_vat(amount, rate=0.07):', '    """VAT ပေါင်းပြီး ပြန်ပေး"""', '    return round(amount * (1 + rate), 2)', 'total = with_vat(1000) → 1070.0', 'print(with_vat(1000, 0.1)) → 1100.0'],
        check: '1000 × 1.07 = 1070' },
      { t: 'ဥပမာ ၃ — Function တွေ ပေါင်းသုံး', steps: ['def subtotal(prices): return sum(prices)', 'def discount(total): return total * 0.05 if total > 100000 else 0', 'def bill(prices): s = subtotal(prices); return s - discount(s)', 'bill([90000, 20000]) → 104500.0'],
        table: [['အဆင့်', 'တန်ဖိုး'], ['subtotal', '110,000'], ['discount 5%', '5,500'], ['bill', '104,500']],
        check: 'Function သေးသေး — စမ်းရလွယ်' }
    ],
    err: [
      ['Function ထဲ print ပဲ ပြီး total = func() → None', '<b>return</b> ထည့်'],
      ['def ကို ခေါ်ချိန်ထက် နောက်မှ ရေး', 'def ကို <b>အရင်</b> ရေး'],
      ['Function တစ်ခုထဲ အလုပ် ၁၀ ခု', 'Function တစ်ခု = <b>အလုပ်တစ်ခု</b>']
    ],
    prac: [
      ['def f(x): x * 2 — print(f(3)) ရလဒ်?', '<b>None</b> (return မပါ)'],
      ['ဂဏန်း List ရဲ့ ပျမ်းမျှ return လုပ်တဲ့ Function?', 'def avg(nums): <b>return sum(nums) / len(nums)</b>'],
      ['bmi(weight, height) Function ရေးပြီး 18.5 အောက်/18.5–24.9/25+ အလိုက် စာ return ပါ', 'bmi = w / (h ** 2) · <b>if/elif/else return</b>']
    ],
    quiz: [
      ['return မပါတဲ့ Function ပြန်ပေး?', ['None', '0', 'Error'], 0, 'ဘာမှ မဟုတ်။', 'None။'],
      ['discount=0.1 ကို ဘာခေါ်လဲ?', ['Default parameter', 'Global', 'Loop'], 0, 'မပေးရင် သုံးမယ့် တန်ဖိုး။', 'ပုံသေ။'],
      ['Function ထဲ Variable?', ['Local — အပြင်က မမြင်', 'Global', 'အမြဲ None'], 0, 'Local scope။', 'ဒေသတွင်း။']
    ]
  }),

  'code-07': D({
    deep: [
      ['HTML ဖွဲ့စည်းပုံ', '<b>&lt;!DOCTYPE html&gt;</b> → &lt;html lang="my"&gt; → <b>&lt;head&gt;</b> (meta charset="UTF-8", viewport, title, CSS link — မမြင်ရ) → <b>&lt;body&gt;</b> (မြင်ရတာ)။ Semantic tag — &lt;header&gt; &lt;nav&gt; &lt;main&gt; &lt;section&gt; &lt;footer&gt; — Google နဲ့ Screen reader နားလည်။ မြန်မာစာ မှန်ဖို့ <b>UTF-8</b> မဖြစ်မနေ။'],
      ['CSS Box model', 'Element တိုင်း — <b>content → padding</b> (အတွင်း နေရာ) <b>→ border → margin</b> (အပြင် နေရာ)။ <b>box-sizing: border-box</b> ထည့်ရင် width ထဲ padding/border ပါ — တွက်ရလွယ်။ အရောင် — color (စာ), background (နောက်ခံ)၊ Font — font-family, font-size, line-height (မြန်မာ 1.7)။'],
      ['Flexbox နဲ့ Responsive', '<b>display: flex; gap: 16px;</b> — အထဲက Box တွေ ဘေးချင်းကပ် · justify-content (အလျား) · align-items (ဒေါင်) · flex-wrap: wrap။ ဖုန်းအတွက် — <b>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</b> + <b>@media (max-width: 600px) { … }</b>။ img — max-width: 100%။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Product card (Flex)', steps: ['&lt;div class="cards"&gt; ထဲ &lt;div class="card"&gt; ×3', '.cards { display: flex; gap: 16px; flex-wrap: wrap; }', '.card { flex: 1 1 200px; padding: 16px; border: 1px solid #ddd; border-radius: 12px; }', 'ဖုန်းမှာ အလိုလို တစ်တန်း တစ်ခု'],
        check: 'flex: 1 1 200px — အနည်းဆုံး 200px၊ နေရာရှိရင် ချဲ့' },
      { t: 'ဥပမာ ၃ — Box model တွက်', steps: ['width: 300px; padding: 20px; border: 5px;', 'content-box — စုစုပေါင်း 300 + 40 + 10 = 350px', 'border-box — စုစုပေါင်း 300px (content 250px)'],
        check: '* { box-sizing: border-box; } ကို CSS ထိပ်ဆုံး' }
    ],
    err: [
      ['&lt;meta charset&gt; မပါ — မြန်မာစာ ကွဲ', '<b>&lt;meta charset="UTF-8"&gt;</b>'],
      ['Tag မပိတ် (&lt;p&gt; … )', '<b>&lt;/p&gt;</b> — ဖွင့်တိုင်း ပိတ်'],
      ['ပုံ ကြီး — ဖုန်းမှာ ဘေးကျော်', '<b>img { max-width: 100%; }</b>']
    ],
    prac: [
      ['Link tag — PM Website ကို Tab အသစ်မှာ ဖွင့်?', '<b>&lt;a href="https://learn.pmbusiness.cloud" target="_blank"&gt;PM&lt;/a&gt;</b>'],
      ['width 200, padding 10, border 2 (content-box) — စုစုပေါင်း အကျယ်?', '200 + 20 + 4 = <b>224px</b>'],
      ['ကိုယ့် Profile page (ပုံ၊ နာမည်၊ ကျွမ်းကျင်မှု List၊ Contact link) ကို Flex နဲ့ ဖုန်းမှာ ကြည့်ကောင်းအောင် ရေးပါ', 'viewport meta · <b>@media</b> · max-width ပုံ']
    ],
    quiz: [
      ['မြန်မာစာ မှန်ဖို့?', ['meta charset="UTF-8"', 'font-size', 'h1'], 0, 'UTF-8 encoding။', 'Charset။'],
      ['Element ကြား အပြင် နေရာ?', ['margin', 'padding', 'border'], 0, 'Margin = အပြင်။', 'အနား။'],
      ['ဘေးချင်းကပ် Layout?', ['display: flex', 'display: none', 'float: center'], 0, 'Flexbox။', 'Flex။']
    ]
  }),

  'code-08': D({
    deep: [
      ['Project အဆင့် ၅ ဆင့်', '(၁) <b>Idea</b> — ကိုယ် (သို့) ဆိုင် တကယ်လိုတဲ့ ပြဿနာ (၂) <b>Feature list</b> — Must have ၃ ခု + Nice to have (၃) <b>Pseudocode/Sketch</b> (၄) <b>MVP</b> — အနည်းဆုံး အလုပ်လုပ်တဲ့ ဗားရှင်း (၅) <b>Test → ချဲ့</b>။ "အကုန်ပါတဲ့ App" မဟုတ်ဘဲ ၁ ပတ်နဲ့ ပြီးနိုင်တာ ရွေး။'],
      ['Project Idea များ', '<b>Python</b> — ဆိုင် Bill တွက်စက်၊ ကျောင်းသား အမှတ် စာရင်း (CSV ဖတ်)၊ Quiz game (Dictionary + random)၊ စတော့ Reorder သတိပေး၊ ငွေလဲနှုန်း Converter · <b>HTML/CSS/JS</b> — ကိုယ့် Portfolio၊ ဆိုင် Landing page၊ To-do list။'],
      ['Code ကောင်း အလေ့အထ', 'Variable/Function နာမည် အဓိပ္ပာယ်ရှိ (<b>total_price</b>, မဟုတ် x)၊ Comment (<b>#</b>) — "ဘာကြောင့်" ကို ရေး၊ Magic number (0.07) ကို ထိပ်မှာ <b>VAT_RATE = 0.07</b>၊ Function တိုတို။ GitHub မှာ တင်ပြီး README (ဘာလုပ်လဲ၊ ဘယ်လို Run) ရေး — အလုပ်လျှောက်ရင် Portfolio။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Quiz Game Plan', steps: ['Must — မေးခွန်း ၅ ခု (Dictionary), အဖြေစစ်, အမှတ်', 'Nice — random အစဉ်, အချိန်ကန့်သတ်, High score', 'Data — quiz = {"2+2?": "4", "Capital of Myanmar?": "Naypyitaw"}', 'Loop — for q, a in quiz.items(): …'],
        check: 'Must ၃ ခု ပြီးမှ Nice ထည့်' },
      { t: 'ဥပမာ ၃ — Reorder သတိပေး', steps: ['stock = {"Mouse": 12, "Bag": 3, "SSD": 0}', 'REORDER = 5', 'for item, qty in stock.items():', '    if qty <= REORDER: print(f"⚠ {item} — {qty} ခုပဲ ကျန်")'],
        table: [['ပစ္စည်း', 'Qty', 'Output'], ['Mouse', '12', '—'], ['Bag', '3', '⚠ Bag — 3 ခုပဲ ကျန်'], ['SSD', '0', '⚠ SSD — 0 ခုပဲ ကျန်']],
        check: '3 ≤ 5 နဲ့ 0 ≤ 5 → ၂ ခု သတိပေး' }
    ],
    err: [
      ['Project ကြီးလွန် — မပြီး', '<b>MVP</b> — ၁ ပတ်နဲ့ ပြီးတာ'],
      ['Code ၂၀၀ ကြောင်း ရေးပြီးမှ Run', '<b>၁၀–၂၀ ကြောင်း</b>တိုင်း Run'],
      ['နာမည် a, b, x1', '<b>total_price, student_name</b>']
    ],
    prac: [
      ['Magic number 0.07 ကို ဘယ်လို ပြင်?', 'ထိပ်မှာ <b>VAT_RATE = 0.07</b>'],
      ['ကိုယ့် Project Idea + Must have ၃ + Nice to have ၂ ရေးပါ', 'ဥပမာ — "ငွေလဲ Converter" Must: MMK→THB, THB→MMK, <b>Rate ပြင်</b>'],
      ['ရွေးထားတဲ့ Project ကို MVP ရေးပြီး Test value ၅ ခု (နယ်စပ် ပါ) နဲ့ စမ်းပါ', 'ပြီးရင် ဆရာ/သူငယ်ချင်းကို <b>Demo</b> ပြ']
    ],
    quiz: [
      ['MVP?', ['အနည်းဆုံး အလုပ်လုပ်တဲ့ ဗားရှင်း', 'အကောင်းဆုံး Player', 'Most Valuable Python'], 0, 'Minimum Viable Product။', 'အနည်းဆုံး။'],
      ['Python Comment?', ['#', '//', '<!-- -->'], 0, '# နောက် Python မဖတ်။', 'Hash။'],
      ['Dictionary ကို Key, Value Loop?', ['.items()', '.keys() only', 'range()'], 0, 'items() က အတွဲ ပြန်ပေး။', 'အတွဲ။']
    ]
  })
};
