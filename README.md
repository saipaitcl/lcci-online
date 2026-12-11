# PM Training Center — Online (LCCI, Computer, Excel, Laptop Repair …)

ကျောင်းသား login ဝင်ပြီး LCCI Level 1–3 သင်ခန်းစာများ လေ့လာနိုင်တဲ့ website။

- **Node.js + Express + PostgreSQL** (Docker နဲ့ run)
- ကျောင်းသား Login (ID သို့မဟုတ် ဖုန်းနံပါတ် + Password)
- Dashboard — ဆက်လေ့လာရန်၊ Level progress၊ တစ်ပတ်အတွင်း လေ့လာမှု
- သင်ရိုးညွှန်းတမ်း — Level 1 / 2 / 3
- သင်ခန်းစာ — ဘာလဲ → ဘာကြောင့်လဲ → ဘယ်လိုလုပ်လဲ → စမ်းကြည့် (quiz ကို server မှာ စစ်)
- Admin (ဆရာ/ဆရာမ) — ကျောင်းသားအကောင့် ဖွင့်ခြင်း၊ Password အသစ်ပေးခြင်း၊ ပိတ်/ဖွင့်ခြင်း၊ progress ကြည့်ခြင်း

---

## အမြန်တင်နည်း (command ၃ ကြောင်း)

၁။ Hostinger DNS → A record: **learn** → VPS IP
၂။ Mac Terminal ကနေ zip ကို VPS ပေါ် တင်:
```bash
scp ~/Downloads/lcci-online.zip root@<VPS-IP>:/opt/
```
၃။ VPS ထဲ ဝင်ပြီး run:
```bash
ssh root@<VPS-IP>
cd /opt && apt-get install -y unzip >/dev/null; unzip -o lcci-online.zip && bash lcci-online/deploy.sh
```
Script က Docker၊ database၊ secret များ၊ Nginx၊ HTTPS နဲ့ admin အကောင့်ကို အကုန် အလိုအလျောက် လုပ်ပေးပါတယ်။
Code ပြင်ပြီး update တင်ချင်ရင်လည်း အဆင့် ၂–၃ ကို ပြန်လုပ်ရုံပါပဲ (.env နဲ့ data မပျက်ပါ)။

---

## VPS ပေါ် တင်နည်း (Hostinger, Docker ရှိပြီးသား)

### ၁။ DNS
Hostinger DNS မှာ `A` record တစ်ခု ထည့်ပါ — Name: `learn` → VPS IP။

### ၂။ Code ကို VPS ပေါ် တင်
```bash
# VPS ပေါ်မှာ
mkdir -p /opt && cd /opt
# zip ကို scp နဲ့ တင်ပြီး ဖြေ (သို့) GitHub repo ကနေ git clone
unzip lcci-online.zip -d lcci-online && cd lcci-online
```

### ၃။ .env ပြင်ဆင်
```bash
cp .env.example .env
openssl rand -hex 32        # ထွက်လာတဲ့ စာကို SESSION_SECRET မှာ ထည့်
nano .env                   # SESSION_SECRET, DB_PASSWORD ကို ပြောင်း
```

### ၄။ Run
```bash
docker compose up -d --build
docker compose logs -f app  # "LCCI Online running" ပေါ်ရင် အဆင်ပြေပြီ
```
App က VPS ရဲ့ `127.0.0.1:3010` မှာ run နေပါမယ် (အပြင်ကနေ တိုက်ရိုက် မရောက်နိုင်)။

### ၅။ Admin (ဆရာ/ဆရာမ) အကောင့် ဖွင့်
```bash
docker compose exec app node scripts/create-admin.js admin "Sai Pai" 'Password-အရှည်-တစ်ခု'
```

### ၆။ Nginx + HTTPS
```bash
sudo cp nginx/learn.pmbusiness.cloud.conf /etc/nginx/sites-available/
sudo ln -s /etc/nginx/sites-available/learn.pmbusiness.cloud.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d learn.pmbusiness.cloud
```
ပြီးရင် `https://learn.pmbusiness.cloud` ကို ဖွင့်ပြီး admin နဲ့ ဝင်ပါ။

> VPS ပေါ်မှာ port 3010 ကို တခြား app သုံးနေရင် `docker-compose.yml` နဲ့ nginx conf နှစ်ခုလုံးမှာ နံပါတ်ပြောင်းပါ။

---

## နေ့စဉ်အသုံးပြုနည်း

**ကျောင်းသား ကိုယ်တိုင် စာရင်းသွင်းခြင်း** — ကျောင်းသားက `https://learn.pmbusiness.cloud/register` မှာ အမည်၊ ဖုန်း၊ Password ဖြည့်ပါ။
admin စာမျက်နှာ အပေါ်ဆုံးမှာ «အတည်ပြုရန် စောင့်နေသူ» စာရင်း ပေါ်လာပါမယ် → «အတည်ပြုမည်» နှိပ်မှ ကျောင်းသား login ဝင်လို့ရပါမယ်။ မသိတဲ့သူဆိုရင် «ပယ်မည်»။

**ကျောင်းသား ထည့်ရန် (admin ကိုယ်တိုင်)** — admin နဲ့ ဝင် → «ကျောင်းသားများ» → အမည်/ဖုန်း ထည့် → «အကောင့်ဖွင့်မည်»။
ID နဲ့ Password ကို စာမျက်နှာ အပေါ်မှာ **တစ်ခါပဲ** ပြမှာမို့ ကျောင်းသားကို ချက်ချင်း ပေးပါ (Viber/Telegram)။

**Password မေ့ရင်** — «Password အသစ်» ကို နှိပ်ပြီး ထွက်လာတဲ့ password ကို ပေးပါ။

**သင်တန်းပြီးသွားရင်** — «ပိတ်မည်» နှိပ်ရင် အဲဒီကျောင်းသား login မဝင်နိုင်တော့ပါ (progress မပျက်ပါ)။

---

## သင်ခန်းစာ အသစ် ထည့်နည်း

သင်ခန်းစာ အားလုံးက `content/lessons.js` ဖိုင်ထဲမှာ ရှိပါတယ်။

- `content: null` ဖြစ်နေတဲ့ သင်ခန်းစာက website မှာ «မကြာမီ» လို့ ပြပါတယ်။
- `l1-01` (Accounting Equation) နဲ့ `l1-04` (Debit/Credit) က ရေးပြီးသား နမူနာ ၂ ခု — အဲဒီ ပုံစံအတိုင်း ကူးပြီး ဖြည့်ပါ။
- ဥပမာ ပြရန် `tAccounts` (T-account ပုံ) သို့မဟုတ် `table` (ဇယား) ကို သုံးနိုင်ပါတယ်။
- ပြင်ပြီးရင် — `docker compose up -d --build`

သင်ခန်းစာ အားလုံး ရေးပြီးရင် `.env` မှာ `LOCK_LEVELS=true` လုပ်ပါ — Level 1 ပြီးမှ Level 2 ဖွင့်ပေးပါမယ်။

---

## Backup
```bash
docker compose exec db pg_dump -U lcci lcci > backup-$(date +%F).sql
```

## Mac ပေါ်မှာ စမ်းရန် (Docker မပါဘဲ)
```bash
npm install
cp .env.example .env    # DATABASE_URL ကို ကိုယ့် PostgreSQL နဲ့ ပြင်
node scripts/create-admin.js admin "Sai Pai" 'TestPass123'
npm start               # http://localhost:3000
```

## လုံခြုံရေး
Password များကို bcrypt နဲ့ hash လုပ်ထားခြင်း · login ကို ၁၅ မိနစ်မှာ ၁၀ ကြိမ်သာ ခွင့်ပြုခြင်း · form တိုင်းမှာ CSRF token ·
session ကို PostgreSQL မှာ သိမ်းခြင်း · quiz အဖြေကို browser ထဲ မထည့်ဘဲ server မှာ စစ်ခြင်း။


---

## Training Center စနစ်

**ရာထူးများ** — MD (Admin) → Training Center Manager → Academic Lead · Front Desk · ဆရာ/ဆရာမ · ကျောင်းသား
(«ဝန်ထမ်းများ» စာမျက်နှာမှာ အကောင့်ဖွင့်/ရာထူးပြောင်း — MD နဲ့ Manager သာ)

**အတန်း (Batch)** — «အတန်းများ» → အတန်းအသစ် (ဆရာ၊ လစဉ်ကြေး ฿၊ ဆရာခ/အတန်း ฿) → ကျောင်းသားထည့် → အပတ်စဉ် အချိန်ဇယား ထည့်

**QR Check-in** — အတန်းချိန်ရောက်ရင် ဆရာက «အတန်းစမည်» နှိပ် (ဆရာ ရောက်ချိန် မှတ်) → screen/projector မှာ QR ပြ (စက္ကန့် ၃၀ တိုင်း ပြောင်း) →
ကျောင်းသားက ဖုန်း camera နဲ့ scan → တက်ရောက်မှု မှတ်။ ဖုန်းမပါရင် «စာရင်း» မှာ လက်ဖြင့် မှတ်ပေးနိုင်။

**KPI (လစဉ်)** — ① ဆရာ အချိန်မှန် (စချိန်ထက် ၅ မိနစ်အတွင်း) ② ကျောင်းသား တက်ရောက်နှုန်း ③ ကျောင်းသား quiz ပျမ်းမျှ ④ ကျောင်းသား အမှတ်ပေး (၁–၅) → ပျမ်းမျှ = စုစုပေါင်း KPI

**ငွေကြေး (฿)** — ကျောင်းလခ (Front Desk လက်ခံ)၊ အသုံးစရိတ်၊ ဆရာခ (သင်ခဲ့သော အတန်း × ဆရာခ)၊ လစဉ် အမြတ်/အရှုံး (MD/Manager)

## Update တင်နည်း (Claude)
Code ကို GitHub `saipaitcl/lcci-online` (main) ကို push → Hostinger မှာ `lcci-online` project ကို restart → app က GitHub ကနေ နောက်ဆုံး code ကို ဆွဲပြီး စတင်။


## သင်တန်းအုပ်စုများ (content/catalog.js)
Brochure အတိုင်း သင်တန်း ၈ ခု — 01 ကွန်ပျူတာ အခြေခံ · 02 LCCI · 03 Business Software & Solution · 04 Advanced Office · 05 Graphic Design · 06 AutoCAD 2D & 3D · 07 Coding · 08 Kids Computer Class
သင်တန်းအသစ်/အခြေအနေ ပြောင်းရန် `content/catalog.js` ကို ပြင်ပါ (status: open / soon / later)။ Home page (`/`) မှာ အလိုအလျောက် ပေါ်ပါမယ်။
