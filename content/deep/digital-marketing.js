// 09 Digital Marketing & Content Creation — detailed sections
const D = require('./_D');

module.exports = {
  'mk-01': D({
    deep: [
      ['Marketing Funnel — TOFU / MOFU / BOFU', '<b>TOFU</b> (Awareness) — မသိသေးသူကို သိအောင် (Tips video, Trend) · <b>MOFU</b> (Consideration) — နှိုင်းယှဉ်နေသူ (Review, Compare, ဆိုင်ပြ) · <b>BOFU</b> (Decision) — ဝယ်တော့မယ့်သူ (ဈေး၊ Promotion၊ အာမခံ၊ ပို့ဆောင်)။ Content အားလုံး Promotion ဖြစ်နေရင် Follower မတိုး၊ Tips ချည်းပဲ ဆိုရင် အရောင်း မတက်။'],
      ['Owned / Paid / Earned', '<b>Owned</b> — ကိုယ်ပိုင် (Page, TikTok, Website, Telegram channel) · <b>Paid</b> — Boost, Ads · <b>Earned</b> — Share, Review, Influencer က ပြောပေး။ Paid ရပ်ရင် ပျောက်၊ Owned/Earned က ရေရှည်။ ဝယ်သူ စာရင်း (ဖုန်း/Telegram) က Algorithm ပြောင်းလည်း မပျောက်တဲ့ အရင်းအနှီး။'],
      ['KPI — ဘာ တိုင်းမလဲ', 'Awareness — Reach, Views · Engagement — Like/Comment/Share/Save ÷ Reach · Lead — <b>Messages</b>, ဖုန်းခေါ်ဆို · Sales — ဝယ်သူ အရေ၊ ရောင်းရငွေ · <b>CPL</b> (Cost per lead) = ကြော်ငြာ ငွေ ÷ Messages။ "Views 10K" ထက် "Messages 40, ရောင်း 6" က လုပ်ငန်းအတွက် ပိုအဓိပ္ပာယ်ရှိ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Funnel အလိုက် Content', steps: ['TOFU — "Laptop Battery သက်တမ်း ရှည်အောင် ၃ နည်း"', 'MOFU — "฿15,000 အောက် Laptop ၃ လုံး နှိုင်းယှဉ်"', 'BOFU — "ဒီအပတ် ကျောင်းသားလျှော့ဈေး + အခမဲ့ Bag"'],
        check: 'တစ်ပတ် — TOFU 2 · MOFU 1 · BOFU 1' },
      { t: 'ဥပမာ ၃ — CPL တွက်', steps: ['Boost ฿1,500 · Messages 30', 'CPL = 1,500 ÷ 30 = ฿50', 'Messages 30 → ရောင်း 5 · Conversion 16.7%', 'Customer တစ်ယောက် ကြော်ငြာစရိတ် = 1,500 ÷ 5 = ฿300'],
        check: 'Laptop အမြတ် ฿1,500 ဆို ฿300 ကုန်ကျ — တန်' }
    ],
    err: [
      ['Post တိုင်း "ဝယ်ပါ ဝယ်ပါ"', 'Funnel <b>၃ ဆင့်</b> ရော'],
      ['Like အရေကိုပဲ ကြည့်', '<b>Messages / အရောင်း</b> တိုင်း'],
      ['လူတိုင်းကို ရည်ရွယ်', 'Persona <b>တစ်မျိုး</b> ရွေး']
    ],
    prac: [
      ['Ads ฿2,000 · Messages 40 — CPL?', '2,000 ÷ 40 = <b>฿50</b>'],
      ['"ဘယ် Laptop ဝယ်ရမလဲ — ဈေး ၃ မျိုး နှိုင်း" — Funnel ဘယ်ဆင့်?', '<b>MOFU</b>'],
      ['ကိုယ့်လုပ်ငန်း Persona တစ်ယောက် (အသက်၊ အလုပ်၊ ပြဿနာ၊ သုံးတဲ့ App) ရေးပါ', 'ဥပမာ — "Mg Mg, 19, တက္ကသိုလ်, Laptop ဘတ်ဂျက် ฿12,000, <b>TikTok + FB</b>"']
    ],
    quiz: [
      ['BOFU Content?', ['Promotion + ဈေး', 'Trend dance', 'Tips'], 0, 'ဝယ်တော့မယ့်သူ။', 'အောက်ခြေ။'],
      ['Earned media?', ['ဖောက်သည် Review/Share', 'Boost', 'ကိုယ့် Page'], 0, 'ရယူထားတာ — ငွေမပေး။', 'ရရှိ။'],
      ['CPL = ?', ['ကြော်ငြာငွေ ÷ Leads', 'Leads ÷ Reach', 'Likes × 2'], 0, 'Lead တစ်ခု ကုန်ကျ။', 'Cost per lead။']
    ]
  }),

  'mk-02': D({
    deep: [
      ['Exposure triangle', '<b>Aperture</b> (f/1.8 – f/16) — f နံပါတ် <b>သေး</b>လေ အလင်းများ၊ နောက်ခံ ဝါးလေ · <b>Shutter speed</b> (1/50 – 1/4000) — မြန်လေ လှုပ်ရှားမှု ရပ်၊ အမှောင် · <b>ISO</b> (100 – 6400) — မြင့်လေ လင်း၊ Noise (အစက်) များ။ တစ်ခု ပြောင်းရင် ကျန် ၂ ခုနဲ့ ချိန်ရ။'],
      ['Video settings', '<b>180° rule</b> — Shutter = 1 ÷ (fps × 2) → 25 fps = 1/50, 30 fps = 1/60 (သဘာဝ ရွေ့လျား)။ 24/25 fps — Cinema · 30 — Social · <b>60 fps</b> — Slow motion 50% · 120 — 25%။ Resolution — 4K ရိုက်ပြီး 1080p ထုတ်ရင် Crop/Zoom လုပ်ခွင့်။'],
      ['White balance နဲ့ Focus', 'WB — နေ့အလင်း <b>5600K</b>၊ မီးလုံးဝါ 3200K — Auto WB က ရိုက်နေရင်း ပြောင်းလို့ Video မှာ <b>Manual</b>။ Focus — AF-C (ရွေ့တာ လိုက်) / AF-S (တစ်ခါ) / Manual + Focus peaking။ Face/Eye detect ဖွင့်ရင် Talking video အတွက် အကောင်းဆုံး။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ဆိုင်ထဲ Talking video Settings', steps: ['30 fps → Shutter 1/60', 'f/2.8 (နောက်ခံ နည်းနည်း ဝါး)', 'ISO 400 (ပြတင်းပေါက်အလင်း)', 'WB 5600K Manual · AF-C Face detect'],
        table: [['Setting', 'တန်ဖိုး', 'အကြောင်း'], ['fps', '30', 'Social'], ['Shutter', '1/60', '180° rule'], ['Aperture', 'f/2.8', 'Background blur'], ['ISO', '400', 'Noise နည်း']],
        check: 'ပုံ မှောင်ရင် ISO မတိုးခင် အလင်း အရင်ထည့်' },
      { t: 'ဥပမာ ၃ — Product B-roll Slow motion', steps: ['60 fps → Shutter 1/125', 'Laptop ဖွင့်တာ ရိုက်', 'Edit မှာ 50% Speed → 30 fps Smooth'],
        check: '30 fps ကို 50% လုပ်ရင် တုန်' }
    ],
    err: [
      ['Video မှာ Shutter 1/1000 (Choppy)', '<b>1/(fps×2)</b>'],
      ['အမှောင်မှာ ISO 6400', '<b>အလင်း</b> အရင် · ISO 800 ထက် မကျော်ရင် ကောင်း'],
      ['Auto WB — အရောင် ပြောင်းနေ', '<b>Manual WB</b> (5600K)']
    ],
    prac: [
      ['25 fps — Shutter?', '<b>1/50</b>'],
      ['နောက်ခံ အများဆုံး ဝါးချင် — f/1.8 လား f/11 လား?', '<b>f/1.8</b>'],
      ['ISO 100, 800, 3200 နဲ့ ပုံ ၃ ပုံ ရိုက်ပြီး Noise နှိုင်းယှဉ်ပါ', 'ISO မြင့်လေ <b>အစက်များ</b> — အမှောင်နေရာ Zoom ကြည့်']
    ],
    quiz: [
      ['f/2 vs f/8 — ဘယ်ဟာ ပိုလင်း?', ['f/2', 'f/8', 'တူ'], 0, 'f နံပါတ်သေး = အပေါက်ကျယ်။', 'ပြောင်းပြန်။'],
      ['60 fps ရိုက်တာ ဘာအတွက်?', ['Slow motion', 'Photo', 'Audio'], 0, 'Frame များလို့ နှေးလည်း ချော။', 'နှေး။'],
      ['နေ့အလင်း WB?', ['5600K', '3200K', '10000K'], 0, 'Daylight ≈ 5600K။', 'ငါးထောင်။']
    ]
  }),

  'mk-03': D({
    deep: [
      ['ဖုန်း Camera Setting', 'Settings → Camera → <b>Grid</b> ✓ · Video — <b>4K 30</b> (သို့) 1080p 30 · <b>Lock camera / Enhanced stabilization</b> ✓ · HDR video — Social မှာ အရောင် ပြဿနာ ဖြစ်တတ်လို့ ပိတ်ထားနိုင်။ Pro/Manual mode (Android) — Shutter, ISO, WB, Focus ကိုယ်တိုင်။'],
      ['AE/AF Lock နဲ့ Exposure', 'Screen ကို ဖိထား → <b>AE/AF LOCK</b> — ရိုက်နေရင်း အလင်း/Focus မပြောင်း။ ☀ ကို အောက်ဆွဲ (-0.3 / -0.7) — အဖြူ (Laptop screen, အဖြူ ဝတ်စုံ) မပေါက်။ Zoom — <b>1x / 0.5x / 2x/3x (optical)</b> ပဲ — Pinch digital zoom က ဝါး။'],
      ['Shot အမျိုးအစား', '<b>Wide</b> (တည်နေရာ ပြ) · <b>Medium</b> (ခါးအထိ — ပြောသူ) · <b>Close-up</b> (မျက်နှာ / ပစ္စည်း) · <b>Detail/Macro</b> (Keyboard, Port) · <b>POV</b> (ကိုင်သူ မျက်လုံး)။ ရွေ့လျားမှု — Push in, Pull out, Pan, Tilt, Orbit — တစ်ကြိမ် တစ်မျိုး၊ နှေးနှေး ငြိမ်ငြိမ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Product video Shot list (15 စက္ကန့်)', steps: ['1. Close-up — Laptop Logo Push in (2s)', '2. Detail — Keyboard light (2s)', '3. Medium — လက်နဲ့ ဖွင့် (3s)', '4. POV — Screen ပေါ်လာ (3s)', '5. Wide — ဆိုင် + ဈေး စာ (5s)'],
        check: 'Shot တိုင်း ရှေ့/နောက် ၂ စက္ကန့် ပို ရိုက်' },
      { t: 'ဥပမာ ၃ — ဖုန်း Stabilize နည်း', steps: ['တံတောင် ကိုယ်နဲ့ ကပ်', 'ခြေဖျားနဲ့ "Ninja walk"', 'Gimbal/Tripod (฿500–1,500)', 'Stabilization ✓'],
        check: 'လက်ကိုင် Shot ကို 0.5x Wide မှာ ပို ငြိမ်' }
    ],
    err: [
      ['ဖုန်းကို ဒေါင်/အလျား မစဉ်းစားဘဲ', 'TikTok/Reels = <b>9:16 ဒေါင်</b> · YouTube = 16:9'],
      ['Pinch zoom 5x — ဝါး', '<b>Optical</b> lens (1x/2x/3x) · ကိုယ်တိုင် နီးနီး ကပ်'],
      ['အဖြူ Screen ပေါက် (Overexposed)', '<b>AE/AF Lock + ☀ -0.7</b>']
    ],
    prac: [
      ['Exposure/Focus မပြောင်းအောင်?', 'Screen ဖိ → <b>AE/AF Lock</b>'],
      ['ပစ္စည်း Detail Shot ကို ဘယ် Lens?', '<b>2x/3x Telephoto</b> (သို့) Macro'],
      ['ကိုယ့်ဖုန်းနဲ့ Shot ၅ မျိုး (Wide, Medium, Close, Detail, POV) ရိုက်ပြီး ၁၅ စက္ကန့် Clip တွဲပါ', 'Shot တိုင်း <b>3 စက္ကန့်</b> · ငြိမ်']
    ],
    quiz: [
      ['TikTok Aspect ratio?', ['9:16', '16:9', '4:3'], 0, 'ဖုန်း ဒေါင်။', 'ဒေါင်လိုက်။'],
      ['ပုံ ကြည်အောင် Zoom?', ['Optical lens ပြောင်း', 'Pinch digital', 'Screenshot'], 0, 'Optical — Quality မကျ။', 'မှန်ဘီလူး။'],
      ['ကိုင်သူမျက်လုံး ရှုထောင့်?', ['POV', 'Wide', 'Tilt'], 0, 'Point of view။', 'ကိုယ့်အမြင်။']
    ]
  }),

  'mk-04': D({
    deep: [
      ['Three-point lighting', '<b>Key light</b> — အဓိက (မျက်နှာ ၄၅° ဘေး၊ နည်းနည်း အပေါ်) · <b>Fill light</b> — ဆန့်ကျင်ဘက် (အရိပ် ပျော့၊ Key ရဲ့ 50%) — Reflector/အဖြူကတ်လည်း ရ · <b>Back/Rim light</b> — နောက်ကနေ ဆံပင်/ပခုံး အနားသတ် (နောက်ခံနဲ့ ခွဲ)။ ပြတင်းပေါက် = အကောင်းဆုံး Key light (အခမဲ့)။'],
      ['အလင်း အရည်အသွေး', '<b>Soft light</b> — အလင်းရင်းမြစ် ကြီး/နီး (Softbox, ပြတင်း+ခန်းဆီးပါး) — အရိပ် ပျော့ — လူ/Beauty · <b>Hard light</b> — သေး/ဝေး (နေရောင်တိုက်ရိုက်) — အရိပ်ပြတ် — Drama။ အရောင်အပူချိန် မရောနဲ့ — နေ့အလင်း + မီးလုံးဝါ ရောရင် မျက်နှာ နှစ်ရောင်။'],
      ['Composition စည်းမျဉ်း', '<b>Rule of thirds</b> — မျက်လုံး အပေါ်ဆုံး ၃ ပုံ ၁ မျဉ်းပေါ် · <b>Headroom</b> — ခေါင်းပေါ် နည်းနည်း (များလွန်ရင် ကျ) · <b>Lead room</b> — ကြည့်တဲ့ ဘက်မှာ နေရာ ချန် · <b>Leading lines</b> — လမ်း/စင်မျဉ်း နဲ့ မျက်လုံး ဦးတည် · <b>Depth</b> — ရှေ့/အလယ်/နောက် Layer ၃ ထပ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — ဈေးပေါ ဆိုင်ထဲ Talking setup', steps: ['Key — ပြတင်းပေါက် (ညာဘက် 45°)', 'Fill — ဘယ်ဘက်မှာ အဖြူ Foam board', 'Back — စင်ပေါ် LED strip (နောက်ခံ အလှ)', 'ခေါင်းပေါ် Fluorescent ပိတ်'],
        table: [['မီး', 'နေရာ', 'ကုန်ကျ'], ['Key', 'ပြတင်း 45°', '฿0'], ['Fill', 'Foam board', '฿100'], ['Back', 'LED strip', '฿300']],
        check: '฿400 နဲ့ Studio ပုံ' },
      { t: 'ဥပမာ ၃ — Product flat lay', steps: ['ပစ္စည်းကို စားပွဲပေါ် ချ — အပေါ်စီးက ရိုက်', 'နောက်ခံ — အဖြူ/သစ်သား ရိုးရိုး', 'ဆက်စပ်ပစ္စည်း ၂–၃ ခု (Mouse, ကော်ဖီ) ဘေး', 'Grid နဲ့ ညီညီ · အရိပ် ပျော့'],
        check: 'အဓိကပစ္စည်း Rule of thirds ပေါ်' }
    ],
    err: [
      ['နောက်ကျောမှာ ပြတင်းပေါက် (Silhouette)', 'အလင်းကို <b>မျက်နှာဘက်</b>'],
      ['ခေါင်းပေါ် တိုက်ရိုက်မီး (မျက်တွင်း အမှောင်)', '<b>45°</b> ဘေး + အနည်းငယ် အပေါ်'],
      ['လူကို Frame အလယ်တည့်တည့် အမြဲ', '<b>Rule of thirds</b> + Lead room']
    ],
    prac: [
      ['Fill light ရဲ့ တာဝန်?', 'အရိပ် <b>ပျော့</b>အောင်'],
      ['နောက်ခံနဲ့ လူ ခွဲထွက်အောင်?', '<b>Back/Rim light</b>'],
      ['ပြတင်းပေါက်အလင်းနဲ့ ပစ္စည်း ၁ ခုကို ထောင့် ၃ မျိုး (45°, ဘေး, အပေါ်စီး) ရိုက်ပြီး နှိုင်းပါ', 'Reflector ပါ/မပါ <b>အရိပ်</b> ကွာခြားချက် ကြည့်']
    ],
    quiz: [
      ['အရိပ် ပျော့ အလင်း?', ['ကြီး + နီး', 'သေး + ဝေး', 'နေရောင် တိုက်ရိုက်'], 0, 'အလင်းရင်းမြစ် ကြီးလေ ပျော့လေ။', 'Softbox။'],
      ['မျက်လုံး ဘယ်မျဉ်းပေါ်?', ['အပေါ် ၃ ပုံ ၁', 'အလယ်', 'အောက်ဆုံး'], 0, 'Rule of thirds။', 'သုံးပုံ။'],
      ['ကြည့်တဲ့ဘက် နေရာချန်?', ['Lead room', 'Headroom', 'Bleed'], 0, 'Looking/Lead room။', 'ဦးတည်။']
    ]
  }),

  'mk-05': D({
    deep: [
      ['Mic အမျိုးအစား', '<b>Lavalier (ကော်လာ)</b> — Talking/Interview, Wireless (฿800–3,000) · <b>Shotgun</b> — Camera ပေါ်၊ ရှေ့တည့်တည့် · <b>USB/Condenser</b> — Voice-over အခန်းထဲ · <b>ဖုန်း Built-in</b> — ၁ မီတာ ကျော်ရင် ပဲ့တင်/ဆူညံ။ Mic ကောင်း ฿1,000 က Camera ฿10,000 တိုးတာထက် ပိုထိရောက်။'],
      ['Audio level', 'စကားပြော Peak <b>-12 dB မှ -6 dB</b> — 0 dB ကျော်ရင် <b>Clipping</b> (ကွဲ၊ ပြန်ပြင်မရ)။ ရိုက်ခင် "တစ် နှစ် သုံး" ပြောပြီး Headphone နဲ့ နားထောင်။ Room tone — စကားမပြောဘဲ ၅ စက္ကန့် ရိုက်ထား (Edit မှာ ကွက်လပ် ဖြည့်)။'],
      ['ပဲ့တင်နဲ့ ဆူညံ လျှော့', 'ပဲ့တင် — နံရံ ဗလာ၊ ကြွေပြား အခန်း → ခန်းဆီး၊ ကော်ဇော၊ စောင် ထည့် · လေ — Windscreen (Deadcat) · ပန်ကာ/AC ပိတ် · CapCut — <b>Reduce noise</b>၊ <b>Enhance voice</b>။ Music — စကားကြားရင် 10–20%၊ စကားမရှိရင် တက်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Lav mic တပ်ပုံ', steps: ['ရင်ဘတ် (ကော်လာ) — ပါးစပ်က 15–20 cm', 'ကြိုး/Mic ကို ရှပ်အောက် ဝှက်', 'အထည် ပွတ်သံ မဖြစ်အောင် Tape', 'Test — Peak -10 dB'],
        check: 'ခေါင်းလှည့်ရင် ပြောမယ့် ဘက်မှာ တပ်' },
      { t: 'ဥပမာ ၃ — Mix level', steps: ['Voice 100% (Peak -6 dB)', 'Background music 15%', 'Sound effect (Whoosh) 40%', 'Export ပြီး ဖုန်း Speaker နဲ့ စစ်'],
        table: [['Track', 'Level'], ['Voice', '100%'], ['Music (ပြောနေ)', '10–20%'], ['Music (မပြော)', '60–80%'], ['SFX', '30–50%']],
        check: 'အသံ ကောင်းရင် ပုံ မကောင်းလည်း ကြည့်တယ် — ပြောင်းပြန် မဖြစ်' }
    ],
    err: [
      ['ဖုန်းကို ၂ မီတာ ဝေးက အသံ ဖမ်း', 'Mic <b>15–20 cm</b>'],
      ['Clipping (0 dB ကျော်) — နောက်မှ ပြင်မယ်', 'ရိုက်ချိန် <b>-12 ~ -6 dB</b>'],
      ['သီချင်း ကျယ်လို့ စကား မကြား', 'Music <b>10–20%</b> + Caption']
    ],
    prac: [
      ['စကားပြော Peak level?', '<b>-12 မှ -6 dB</b>'],
      ['ကြွေပြား အခန်း ပဲ့တင် လျှော့နည်း ၂ ခု?', '<b>ခန်းဆီး/စောင်</b> · ကော်ဇော'],
      ['ဖုန်း Built-in vs Lav mic နဲ့ စာကြောင်း တစ်ကြောင်း ရိုက်ပြီး နှိုင်းယှဉ်ပါ', 'Headphone နဲ့ နားထောင် — <b>ပဲ့တင်/ဆူညံ</b> ကွာ']
    ],
    quiz: [
      ['Clipping?', ['0 dB ကျော် အသံကွဲ', 'အသံ တိုး', 'Music'], 0, 'Digital ကွဲ — ပြင်မရ။', 'ကြမ်း။'],
      ['Interview အတွက် Mic?', ['Lavalier', 'ဖုန်း Built-in 2m', 'Speaker'], 0, 'ပါးစပ်နား ကပ်။', 'ကော်လာ။'],
      ['Room tone?', ['မပြောဘဲ အခန်းသံ ၅ စက္ကန့်', 'သီချင်း', 'Echo'], 0, 'ကွက်လပ် ဖြည့်ဖို့။', 'အခန်းသံ။']
    ]
  }),

  'mk-06': D({
    deep: [
      ['Hook အမျိုးအစား ၆ မျိုး', '<b>မေးခွန်း</b> — "Laptop နှေးနေလား?" · <b>ဂဏန်း</b> — "฿10,000 နဲ့ Laptop ရနိုင်သေးလား" · <b>အမှား</b> — "Laptop ဝယ်ရင် ဒီအမှား မလုပ်နဲ့" · <b>ရလဒ် အရင်</b> — Before/After · <b>ဆန့်ကျင်</b> — "i7 မလိုဘူး" · <b>Story</b> — "ဖောက်သည် တစ်ယောက် ငိုပြီးဝင်လာ…"။ ပထမ ၁ စက္ကန့်မှာ Visual + စာတန်း + အသံ ၃ ခုလုံး Hook။'],
      ['Script framework', '<b>PAS</b> — Problem (ပြဿနာ) → Agitate (ဆိုးကျိုး) → Solution · <b>AIDA</b> — Attention → Interest → Desire → Action · <b>List</b> — "၃ ချက်" (ကြည့်ချိန် ကြာ — နောက်တစ်ချက် စောင့်)။ ၃၀ စက္ကန့် ≈ စကားလုံး ၇၅–၉၀ (မြန်မာ စာကြောင်း ၈–၁၀)။'],
      ['Retention — ဆက်ကြည့်အောင်', '၃–၅ စက္ကန့်တိုင်း <b>ပုံပြောင်း</b> (Shot, Zoom, Text, B-roll) · Open loop — "နောက်ဆုံးတစ်ချက်က အရေးကြီးဆုံး" · အဆုံးကို အစနဲ့ ပြန်ဆက် (Loop) · CTA တစ်ခုတည်း — "Comment မှာ ‘Laptop’ ရေးခဲ့ပါ" (Comment က Algorithm ကို ကူ)။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — PAS Script (30s)', steps: ['P — "Zoom class တက်ရင်း Laptop ရပ်သွားလား?" (0–3s)', 'A — "RAM 4GB နဲ့ဆို Chrome tab ၅ ခုနဲ့ပဲ နှေးပြီ" (3–10s)', 'S — "RAM 8GB ထည့်ရင် ฿1,200 · ၁၅ မိနစ်ပဲ · ဆိုင်မှာ စောင့်ယူ" (10–25s)', 'CTA — "Model နံပါတ် Comment မှာ ပို့ — ရ/မရ ပြောပေးမယ်" (25–30s)'],
        check: 'ပြဿနာက ကြည့်သူရဲ့ ဘဝ — ပစ္စည်းက ဖြေရှင်းချက်' },
      { t: 'ဥပမာ ၃ — Hook A/B Test', steps: ['A — "Laptop ဝယ်နည်း"', 'B — "Laptop ဝယ်ရင် ฿3,000 အလဟဿ ဖြစ်စေတဲ့ အမှား"', 'Content တူ၊ Hook ပဲ မတူ — ၂ ရက်ခြား တင်', '3s retention နှိုင်း'],
        check: 'ပိုကောင်းတဲ့ Hook ပုံစံကို နောက် Video တွေမှာ ထပ်သုံး' }
    ],
    err: [
      ['"မင်္ဂလာပါ PM Computer က ကြိုဆိုပါတယ်…" နဲ့ စ', '<b>Hook</b> နဲ့ တန်းစ — နှုတ်ဆက် ဖယ်'],
      ['Video တစ်ခုထဲ အကြောင်းအရာ ၅ ခု', '<b>တစ်ခုတည်း</b>'],
      ['CTA ၃ ခု (Follow, Share, ဖုန်းဆက်)', 'CTA <b>တစ်ခု</b>']
    ],
    prac: [
      ['"Laptop Battery" အကြောင်း Hook ၃ မျိုး (မေးခွန်း/ဂဏန်း/အမှား) ရေးပါ', '"Battery ၂ နာရီပဲ ခံလား?" · "Charge ကို <b>80%</b> မှာ ကန့်သတ်ရင် Battery သက်တမ်း ပိုရှည်" · "ညတိုင်း Charge ထိုး ထားတာ အမှား"'],
      ['30s Video — စကားလုံး ခန့်မှန်း?', '<b>၇၅–၉၀</b>'],
      ['ကိုယ့်ပစ္စည်း/ဝန်ဆောင်မှု PAS Script ၃၀ စက္ကန့် ရေးပြီး အချိန် မှတ်ဖတ်ပါ', 'P 3s · A 7s · S 15s · <b>CTA 5s</b>']
    ],
    quiz: [
      ['PAS ရဲ့ A?', ['Agitate — ဆိုးကျိုး ချဲ့', 'Action', 'Attention'], 0, 'Problem-Agitate-Solution။', 'ပြဿနာ ဆက်။'],
      ['Retention မြှင့်?', ['၃–၅ စက္ကန့်တိုင်း ပုံပြောင်း', 'Shot တစ်ခုတည်း ၁ မိနစ်', 'နှုတ်ဆက် ရှည်'], 0, 'အပြောင်းအလဲ မျက်လုံး ဖမ်း။', 'လှုပ်ရှား။'],
      ['Hook ဘယ်အချိန်?', ['ပထမ ၁–၃ စက္ကန့်', 'အဆုံး', 'အလယ်'], 0, 'Scroll မတိုင်ခင်။', 'အစ။']
    ]
  }),

  'mk-07': D({
    deep: [
      ['Timeline အခြေခံ', '<b>Split</b> — Playhead နေရာ ဖြတ် · <b>Delete</b> · ချိန် ဆွဲ (Trim) · <b>Main track</b> (Video) / <b>Overlay</b> (B-roll, Logo) / <b>Text</b> / <b>Audio</b>။ Jump cut — စကား အကြား "အာ… အင်း…" နဲ့ ငြိမ်နေတာ ဖြတ်ထုတ် — ပိုမြန်၊ ပိုအာရုံစိုက်။ CapCut Desktop — <b>Ctrl + B</b> Split, Q/W — ဘယ်/ညာ ဖြတ်ချ။'],
      ['Caption, Speed, Keyframe', '<b>Auto captions</b> (Text → Auto captions → ဘာသာ) ပြီး စာလုံး တစ်လုံးချင်း စစ်ပြင် (မြန်မာ အသံ Recognition အမှား ရှိ)။ <b>Speed</b> — Normal 1.1x (ပြောတာ မြန်မြန်)၊ Curve — Speed ramp။ <b>Keyframe</b> ◆ — အစ/အဆုံး ၂ ခု ထည့်ပြီး Scale ပြောင်း → Zoom in effect။'],
      ['အရောင်နဲ့ Export', 'Adjust — Exposure, Contrast, Saturation, <b>Temperature</b> (Clip အားလုံး အရောင်ညီ — Copy attributes) · Filter 30–50% ပဲ။ Export — <b>1080p · 30 fps · Bitrate Recommended/Higher</b> · Format MP4။ 4K Export က TikTok မှာ ပြန်ချုံ့လို့ အကျိုးနည်း။ မူလ Project ဖျက်မပစ်နဲ့ — ပြင်ရ။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Edit Workflow ၇ ဆင့်', steps: ['1. 9:16 Project · Clip အားလုံး ထည့်', '2. Rough cut — မလိုတာ ဖြတ် (Hook ကို အစ)', '3. B-roll Overlay (ပြောတဲ့ အရာ ပြ)', '4. Auto captions → စစ်ပြင်', '5. Music 15% + SFX', '6. Color — Clip ညီ', '7. Export 1080p30 → ဖုန်းမှာ အစအဆုံး ကြည့်'],
        check: 'Export ပြီး အသံ/စာလုံး မှား ရှာ' },
      { t: 'ဥပမာ ၃ — Keyframe Zoom', steps: ['Clip ရွေး · Playhead 0s → ◆ (Scale 100%)', 'Playhead 2s → Scale 115% (◆ အလိုလို)', 'အရေးကြီး စကားလုံးမှာ Zoom in ခံစားမှု'],
        check: 'Zoom 105–120% ပဲ — များရင် ဝါး' }
    ],
    err: [
      ['Filter 100% (အရောင် အတု)', 'Filter <b>30–50%</b> + Adjust'],
      ['Auto caption မစစ်ဘဲ တင်', 'စာလုံးတစ်လုံးချင်း <b>စစ်ပြင်</b>'],
      ['Transition တိုင်း Spin/Glitch', '<b>Cut</b> ရိုးရိုး က အကောင်းဆုံး']
    ],
    prac: [
      ['CapCut Desktop Split?', '<b>Ctrl + B</b>'],
      ['TikTok Export Settings?', '<b>1080p · 30 fps · MP4</b>'],
      ['ကိုယ်ရိုက်ထားတဲ့ ၂ မိနစ် Clip ကို ၃၀ စက္ကန့် ဖြတ်ပြီး Caption + Music + Keyframe zoom ၁ ခု ထည့်ပါ', 'Edit Workflow <b>၇ ဆင့်</b> အတိုင်း']
    ],
    quiz: [
      ['Zoom in effect?', ['Keyframe ◆ ၂ ခု Scale ကွာ', 'Filter', 'Split'], 0, 'Keyframe ကြား ပြောင်းလဲ။', 'စိန်ပုံ။'],
      ['B-roll ဘယ် Track?', ['Overlay', 'Audio', 'Text'], 0, 'Main ပေါ် ထပ်။', 'အပေါ်ထပ်။'],
      ['Clip အရောင် ညီအောင်?', ['Copy attributes / Adjust တူ', 'Speed', 'Volume'], 0, 'Setting ကူးချ။', 'ကူး။']
    ]
  }),

  'mk-08': D({
    deep: [
      ['Algorithm က ဘာ ကြည့်လဲ', 'TikTok က Video ကို လူ အနည်းငယ်ကို အရင်ပြပြီး <b>Watch time / Completion rate</b>, Replays, Shares, Comments, Saves, Follows ကောင်းရင် ပိုကျယ်ကျယ် ပြတယ်။ Follower နည်းလည်း Video ကောင်းရင် Views များနိုင်။ <b>ပထမ ၃ စက္ကန့်</b> နဲ့ ဗီဒီယို အရှည် (15–45s စ) အရေးကြီး။'],
      ['Business account နဲ့ Music', 'Settings → Account → <b>Switch to Business account</b> — Analytics, Bio link, Contact ခလုတ်။ Business account မှာ <b>Commercial Music Library</b> ထဲကပဲ သုံးရ (မူပိုင် သီချင်းတွေ ကန့်သတ်)။ Profile — ဓာတ်ပုံ (Logo)၊ Bio "ဘာ + ဘယ်မှာ + CTA"၊ Link (Messenger/Telegram/Website)။'],
      ['Content format', '<b>Tips/How-to</b> · <b>Before/After</b> (Repair) · <b>Behind the scenes</b> (Laptop စစ်ဆေးပုံ) · <b>Customer story</b> · <b>Q&A — Comment ကို Video နဲ့ ပြန်ဖြေ</b> · <b>Trend</b> (Sound/Format ကို လုပ်ငန်းနဲ့ ချိတ်)။ Series ("Laptop Tip #1, #2…") က Follow ရလွယ်။ LIVE — Follower အရေ/အသက် ကန့်သတ်ချက် ရှိ — App ထဲ စစ်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Bio ပြင်ခြင်း', steps: ['မူလ — "PM Computer Official"', 'ပြင် — "💻 Laptop · Repair · သင်တန်း | တာချီလိတ် | 👇 Messenger နဲ့ ဈေးမေးပါ"', 'Link — Messenger m.me/… (သို့) Linktree'],
        check: 'Profile ကို ၃ စက္ကန့်ကြည့်ပြီး ဘာလုပ်ငန်း သိ' },
      { t: 'ဥပမာ ၃ — Analytics ဖတ်', steps: ['Video A — Views 5,000 · Avg watch 6s / 30s · Completion 8%', 'Video B — Views 1,200 · Avg watch 18s / 25s · Completion 40%', 'B ရဲ့ Hook/Format ကို ထပ်လုပ်'],
        check: 'Views ထက် Completion rate က နောက် Video ကို ဆုံးဖြတ်' }
    ],
    err: [
      ['Business account မှာ Popular သီချင်း သုံး (Mute)', '<b>Commercial Music Library</b>'],
      ['တစ်လ ၁ ခု တင်', 'တစ်ပတ် <b>၃–၅</b> ကြိမ် ပုံမှန်'],
      ['Facebook Video ကို Watermark ပါ ပြန်တင်', 'TikTok မှာ <b>သီးသန့်</b> Export/Edit']
    ],
    prac: [
      ['Algorithm ရဲ့ အရေးအကြီးဆုံး Signal တစ်ခု?', '<b>Watch time / Completion rate</b>'],
      ['ကိုယ့် Business Bio "ဘာ + ဘယ်မှာ + CTA" နဲ့ ရေးပါ', 'ဥပမာ — "🖨 3D Print · Tachileik · 👇 DM နဲ့ မှာပါ"'],
      ['Series ခေါင်းစဉ် တစ်ခု + Video ၅ ခု အကြောင်း စာရင်း လုပ်ပါ', '"Excel 1 မိနစ် Tip" <b>#1–#5</b>']
    ],
    quiz: [
      ['Business account Music?', ['Commercial Music Library', 'Popular ကြိုက်တာ', 'Music မရ'], 0, 'Commercial သုံးခွင့်ရှိတာ။', 'လုပ်ငန်းသုံး။'],
      ['Views များပေမဲ့ Completion 5% — ဘာ ပြင်?', ['Hook + ရှည်လွန်', 'Hashtag ၃၀', 'Bio'], 0, 'အစမှာ ထွက်သွား — Hook/အရှည်။', 'ဆက်မကြည့်။'],
      ['Comment ကို ဘယ်လို အသုံးချ?', ['Video နဲ့ ပြန်ဖြေ', 'ဖျက်', 'လျစ်လျူရှု'], 0, 'Reply with video — Content အသစ်။', 'ပြန်ဖြေ။']
    ]
  }),

  'mk-09': D({
    deep: [
      ['Boost vs Ads Manager', '<b>Boost</b> — Post တစ်ခုကို အမြန် ကြော်ငြာ (Setting နည်း) · <b>Ads Manager</b> (adsmanager.facebook.com) — Campaign → Ad set (Audience, Budget, Placement) → Ad (Creative) ၃ ဆင့်၊ A/B Test၊ Objective အမျိုးမျိုး၊ Report အသေးစိတ်။ ฿500–1,000 စမ်းရင် Boost၊ လစဉ် ฿5,000 ကျော်ဆို Ads Manager။'],
      ['Objective ရွေးနည်း', '<b>Awareness</b> — Reach များ (ဆိုင်ဖွင့်ပွဲ) · <b>Engagement → Messages</b> — Messenger စကားပြော (Laptop ဈေးမေး — ဒေသခံ လုပ်ငန်းအတွက် အသုံးများဆုံး) · <b>Traffic</b> — Website · <b>Leads</b> — Form ဖြည့် (သင်တန်း စာရင်းသွင်း) · <b>Sales</b> — Pixel/Website ဝယ်ယူ။ လိုချင်တဲ့ ရလဒ်နဲ့ Objective တူမှ Meta က အဲဒီလူကို ရှာ။'],
      ['Audience နဲ့ Creative test', 'Location — မြို့ + 10–25 km · Age — Persona · Detailed targeting နည်းနည်း (Broad က မကြာခဏ ပိုကောင်း)။ <b>Custom audience</b> — Page ကို Engage ဖူးသူ / Messenger ပို့ဖူးသူ · <b>Lookalike</b> — ဝယ်သူနဲ့ တူတဲ့လူ။ Creative ၂–၃ ခု တစ်ပြိုင်နက် — ၃–၅ ရက် Run ပြီး CPL အနည်းဆုံးကို Budget တိုး။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Messages Campaign', steps: ['Objective — Engagement → Messenger', 'Location — Tachileik +15 km · Age 18–35', 'Budget ฿300/ရက် × 5 ရက်', 'Creative A — Video (Laptop Review) · B — Carousel (Model 4 ခု ဈေး)', 'Welcome message — "ဘယ် Budget လဲ? ①฿10K ②฿15K ③฿20K+"'],
        check: 'Messenger မှာ ချက်ချင်း ပြန်ဖြေ — ၅ မိနစ်အတွင်း' },
      { t: 'ဥပမာ ၃ — Report ဖတ်', steps: ['A — ฿750 · Messages 15 · CPL ฿50', 'B — ฿750 · Messages 30 · CPL ฿25', 'B ကို ฿600/ရက် တိုး · A ရပ်'],
        table: [['Ad', 'Spend', 'Messages', 'CPL'], ['A Video', '฿750', '15', '฿50'], ['B Carousel', '฿750', '30', '฿25']],
        check: '750 ÷ 30 = 25' }
    ],
    err: [
      ['Messages လိုချင်ပြီး Objective "Awareness"', 'Objective = <b>Messages</b>'],
      ['Ad Run ပြီး Messenger ကို နာရီ ၅ ကြာမှ ပြန်ဖြေ', '<b>၅ မိနစ်</b>အတွင်း · Auto-reply + FAQ'],
      ['Ad တစ်ခုတည်း Budget အကုန်', 'Creative <b>၂–၃</b> ခု စမ်း']
    ],
    prac: [
      ['Spend ฿1,200 · Messages 48 — CPL?', '<b>฿25</b>'],
      ['သင်တန်း စာရင်းသွင်း Form — Objective?', '<b>Leads</b> (Instant form)'],
      ['ကိုယ့်လုပ်ငန်း Ad set (Location, Age, Budget, Objective, Creative ၂ ခု) ကို စာရွက်ပေါ် စီစဉ်ပါ', 'Run ပြီး <b>၃–၅ ရက်</b>နောက် CPL နှိုင်း']
    ],
    quiz: [
      ['Messenger စကားပြော လိုချင်?', ['Engagement → Messages', 'Awareness', 'App installs'], 0, 'ရလဒ်နဲ့ Objective တူ။', 'စကားပြော။'],
      ['Ads Manager ရဲ့ ၃ ဆင့်?', ['Campaign → Ad set → Ad', 'Post → Like → Share', 'Page → Group → Story'], 0, 'အဆင့် ၃ ဆင့်။', 'Campaign။'],
      ['ဝယ်သူနဲ့ ဆင်တူ လူသစ်?', ['Lookalike', 'Custom', 'Broad'], 0, 'ဆင်တူ ရှာ။', 'တူ။']
    ]
  }),

  'mk-10': D({
    deep: [
      ['Content pillars နဲ့ 70-20-10', 'Pillar ၄ ခု — <b>Educate</b> (Tips) · <b>Show</b> (ပစ္စည်း/ဝန်ဆောင်မှု) · <b>Trust</b> (Review, Behind the scenes) · <b>Sell</b> (Promotion)။ <b>70%</b> — ပုံမှန် အောင်မြင်တဲ့ Format · <b>20%</b> — နည်းနည်း ပြောင်း · <b>10%</b> — စမ်းသပ် အသစ်။'],
      ['Batch production', 'တစ်ပတ် တစ်ရက် (ဥပမာ အင်္ဂါ) — Script ၄ ခု ရေး → ၂ နာရီ ရိုက် → ကျန်ရက် Edit → Schedule (Meta Business Suite / TikTok Schedule)။ နေ့တိုင်း "ဒီနေ့ ဘာတင်မလဲ" စဉ်းစားတာထက် အရည်အသွေး ပိုတည်ငြိမ်။ <b>Idea bank</b> — ဖောက်သည် မေးတဲ့ မေးခွန်းတိုင်း Sheet ထဲ မှတ် = Content idea။'],
      ['Analytics ဖတ်နည်း', '<b>Reach</b> — တွေ့သူ · <b>Engagement rate</b> = (Likes + Comments + Shares + Saves) ÷ Reach × 100 · <b>Avg watch time / Completion</b> · <b>Messages / Leads</b> · <b>Sales</b>။ လကုန် — Top 3 (ဘာကြောင့် ကောင်း) + Bottom 3 (ဘာကြောင့် မကောင်း) → နောက်လ အစီအစဉ် ပြင်။']
    ],
    ex: [
      { t: 'ဥပမာ ၂ — Engagement rate', steps: ['Reach 4,000', 'Likes 180 · Comments 25 · Shares 15 · Saves 20 = 240', 'ER = 240 ÷ 4,000 × 100 = 6%'],
        check: '3% ကျော်ရင် ကောင်း၊ 1% အောက် ပြန်ကြည့်' },
      { t: 'ဥပမာ ၃ — တစ်လ Calendar (၁၆ Post)', steps: ['တစ်ပတ် ၄ ခု — တနင်္လာ Educate · ဗုဒ္ဓဟူး Show · သောကြာ Trust · စနေ Sell', 'အင်္ဂါ — Batch ရိုက်ချိန်', 'လကုန် — Report + နောက်လ Plan'],
        table: [['ရက်', 'Pillar', 'ဥပမာ'], ['Mon', 'Educate', 'Battery Tip'], ['Wed', 'Show', 'Model အသစ်'], ['Fri', 'Trust', 'Repair Before/After'], ['Sat', 'Sell', 'Weekend Promo']],
        check: 'Sell က 25% ပဲ' }
    ],
    err: [
      ['Analytics မကြည့်ဘဲ ခံစားချက်နဲ့ ဆုံးဖြတ်', 'လစဉ် <b>Top 3 / Bottom 3</b>'],
      ['Content ကို တင်ခါနီးမှ စဉ်းစား', '<b>Batch</b> + Calendar'],
      ['Promotion ချည်း', 'Pillar <b>၄ ခု</b> မျှ']
    ],
    prac: [
      ['Reach 2,500 · Engagements 100 — ER?', '100 ÷ 2,500 × 100 = <b>4%</b>'],
      ['ဖောက်သည် မေးခွန်း ၅ ခု ကို Content idea ၅ ခု ပြောင်းရေးပါ', '"<b>RAM ဘယ်လောက် လိုလဲ?</b>" → "Zoom/Excel/Design အတွက် RAM လိုအပ်ချက်" Video'],
      ['ကိုယ့်လုပ်ငန်း နောက်လ Calendar (တစ်ပတ် ၃–၄ Post, Pillar ၄) ကို Sheet နဲ့ လုပ်ပါ', 'ကော်လံ — ရက်, Pillar, ခေါင်းစဉ်, Format, <b>CTA</b>, Status']
    ],
    quiz: [
      ['Engagement rate = ?', ['Engagements ÷ Reach × 100', 'Likes ÷ Followers', 'Views × 2'], 0, 'Reach နဲ့ စား။', 'ရောက်သူ အချိုး။'],
      ['70-20-10 ရဲ့ 10%?', ['စမ်းသပ် အသစ်', 'Promotion', 'Tips'], 0, 'Experiment။', 'အသစ်။'],
      ['Batch production?', ['တစ်ရက်တည်း အများကြီး ရိုက်', 'နေ့တိုင်း Live', 'Ads'], 0, 'အစုလိုက် ထုတ်လုပ်။', 'အစု။']
    ]
  })
};
