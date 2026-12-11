#!/usr/bin/env bash
# LCCI Online — one-step install on the VPS (Ubuntu/Debian)
# Usage (as root, inside the project folder):   bash deploy.sh
set -euo pipefail

DOMAIN="${DOMAIN:-learn.pmbusiness.cloud}"
cd "$(dirname "$0")"
say() { printf '\n\033[1;33m==> %s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31m[ERROR] %s\033[0m\n' "$*"; exit 1; }

[ "$(id -u)" = 0 ] || die "root နဲ့ run ပါ (sudo bash deploy.sh)"

# 1. Tools ------------------------------------------------------------
say "1/6 လိုအပ်တဲ့ program များ စစ်ဆေးနေသည်"
if ! command -v docker >/dev/null; then
  curl -fsSL https://get.docker.com | sh
fi
docker compose version >/dev/null 2>&1 || die "docker compose plugin မရှိပါ — apt install docker-compose-plugin"

PROXY=nginx
P80=$(ss -ltnp 2>/dev/null | grep ':80 ' || true)
if echo "$P80" | grep -q caddy; then
  PROXY=caddy; echo "Caddy တွေ့ပါတယ် — Caddy ကနေ ချိတ်ပါမယ် (HTTPS ကို Caddy က အလိုအလျောက် လုပ်ပေးပါတယ်)"
elif [ -n "$P80" ] && ! echo "$P80" | grep -q nginx; then
  echo "Port 80 ကို အခြား program သုံးနေပါတယ်:"; echo "$P80"
  die "ဒီ output ကို Claude ကို ပြပါ"
fi
if [ "$PROXY" = nginx ]; then
  command -v nginx >/dev/null || { apt-get update -y && apt-get install -y nginx; }
  command -v certbot >/dev/null || { apt-get update -y && apt-get install -y certbot python3-certbot-nginx; }
fi

# 2. Free port ---------------------------------------------------------
say "2/6 အသုံးမပြုသေးတဲ့ port ရှာနေသည်"
PORT=3010
CUR=$(grep -o '127.0.0.1:[0-9]*:3000' docker-compose.yml | cut -d: -f2)
if [ "$CUR" != "" ] && docker compose ps -q app 2>/dev/null | grep -q .; then
  PORT=$CUR   # already running from an earlier install
else
  while ss -ltn | grep -q ":$PORT "; do PORT=$((PORT+1)); done
fi
sed -i "s/127.0.0.1:[0-9]*:3000/127.0.0.1:$PORT:3000/" docker-compose.yml
echo "port = $PORT"

# 3. .env ---------------------------------------------------------------
say "3/6 .env ပြင်ဆင်နေသည်"
if [ ! -f .env ]; then
  cp .env.example .env
  sed -i "s/^SESSION_SECRET=.*/SESSION_SECRET=$(openssl rand -hex 32)/" .env
  sed -i "s/^DB_PASSWORD=.*/DB_PASSWORD=$(openssl rand -hex 16)/" .env
  chmod 600 .env
  echo ".env အသစ် ဖန်တီးပြီး (secret များ အလိုအလျောက် ထည့်ပြီး)"
else
  echo ".env ရှိပြီးသား — မပြောင်းပါ"
fi

# 4. Start app ---------------------------------------------------------
say "4/6 Website ကို စတင်နေသည် (ပထမအကြိမ် ၁–၃ မိနစ်ခန့်)"
docker compose up -d --build
for i in $(seq 1 30); do
  curl -fs -o /dev/null "http://127.0.0.1:$PORT/login" && break
  sleep 2
done
curl -fs -o /dev/null "http://127.0.0.1:$PORT/login" || { docker compose logs --tail 50 app; die "App မစနိုင်ပါ — အပေါ်က log ကို Claude ကို ပြပါ"; }
echo "App OK"

# 5. Reverse proxy + HTTPS --------------------------------------------
say "5/6 $DOMAIN ကို ချိတ်ဆက်နေသည် ($PROXY)"
MYIP=$(curl -fs4 https://api.ipify.org || hostname -I | awk '{print $1}')
DNSIP=$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}' || true)

if [ "$PROXY" = caddy ]; then
  UPSTREAM="127.0.0.1:$PORT"
  if systemctl is-active --quiet caddy 2>/dev/null; then
    CF=/etc/caddy/Caddyfile
    RELOAD() { caddy validate --config "$CF" --adapter caddyfile >/dev/null && systemctl reload caddy; }
  else
    CID=$(docker ps --format '{{.ID}} {{.Image}} {{.Names}}' | awk 'tolower($0) ~ /caddy/ {print $1; exit}')
    [ -n "$CID" ] || die "Caddy ကို systemd မှာလည်း Docker မှာလည်း မတွေ့ပါ — 'ps aux | grep caddy' output ကို Claude ကို ပြပါ"
    CF=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/etc/caddy/Caddyfile"}}{{.Source}}{{end}}{{end}}' "$CID")
    if [ -z "$CF" ]; then
      D=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/etc/caddy"}}{{.Source}}{{end}}{{end}}' "$CID")
      [ -n "$D" ] && CF="$D/Caddyfile"
    fi
    [ -n "$CF" ] && [ -f "$CF" ] || die "Caddy container ($CID) ရဲ့ Caddyfile ကို မတွေ့ပါ — 'docker inspect $CID' ကို Claude ကို ပြပါ"
    NET=$(docker inspect -f '{{.HostConfig.NetworkMode}}' "$CID")
    if [ "$NET" != host ]; then
      NET=$(docker inspect -f '{{range $k,$v := .NetworkSettings.Networks}}{{$k}} {{end}}' "$CID" | awk '{print $1}')
      cat > docker-compose.override.yml <<YAML
services:
  app:
    networks: [default, proxy]
networks:
  proxy:
    external: true
    name: $NET
YAML
      docker compose up -d
      UPSTREAM="lcci-app:3000"
    fi
    RELOAD() { docker exec "$CID" caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile; }
  fi
  echo "Caddyfile: $CF"
  if grep -q "^$DOMAIN" "$CF"; then
    echo "$DOMAIN ရှိပြီးသား — Caddyfile ကို မပြောင်းပါ"
  else
    cp "$CF" "$CF.bak-$(date +%Y%m%d%H%M%S)"
    printf '\n%s {\n\treverse_proxy %s\n}\n' "$DOMAIN" "$UPSTREAM" >> "$CF"
    if ! RELOAD; then
      cp "$(ls -t "$CF".bak-* | head -1)" "$CF"; RELOAD || true
      die "Caddy reload မအောင်မြင်ပါ — Caddyfile ကို မူလအတိုင်း ပြန်ထားပြီးပါပြီ။ output ကို Claude ကို ပြပါ"
    fi
    echo "Caddy ထဲ $DOMAIN → $UPSTREAM ထည့်ပြီး"
  fi
  [ "$DNSIP" = "$MYIP" ] || echo "သတိ — DNS မရောက်သေးပါ ($DOMAIN → ${DNSIP:-မရှိ}). Hostinger DNS မှာ A record  learn → $MYIP ထည့်ပါ။ DNS ရောက်တာနဲ့ Caddy က HTTPS ကို အလိုအလျောက် ယူပါလိမ့်မယ်။"
else
  CONF=/etc/nginx/sites-available/$DOMAIN.conf
  sed "s/127.0.0.1:3010/127.0.0.1:$PORT/; s/learn.pmbusiness.cloud/$DOMAIN/g" nginx/learn.pmbusiness.cloud.conf > "$CONF"
  ln -sf "$CONF" /etc/nginx/sites-enabled/
  nginx -t && systemctl reload nginx
  if [ "$DNSIP" = "$MYIP" ]; then
    certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email --redirect || echo "certbot မအောင်မြင်ပါ — နောက်မှ: certbot --nginx -d $DOMAIN"
  else
    echo "DNS မရောက်သေးပါ — A record  learn → $MYIP  ထည့်ပြီး  certbot --nginx -d $DOMAIN --redirect  ကို run ပါ"
  fi
fi

# 6. Admin account ------------------------------------------------------
say "6/6 Admin (ဆရာ/ဆရာမ) အကောင့်"
if docker compose exec -T db psql -U lcci -d lcci -tAc "select 1 from users where role='admin' limit 1" 2>/dev/null | grep -q 1; then
  echo "Admin ရှိပြီးသား"
else
  read -rp "Admin login ID (ဥပမာ admin): " AID
  read -rp "Admin အမည်: " ANAME
  read -rsp "Admin password (စာလုံး ၈ လုံးအထက်): " APW; echo
  docker compose exec -T app node scripts/create-admin.js "$AID" "$ANAME" "$APW"
fi

say "ပြီးပါပြီ!  https://$DOMAIN  (HTTPS မရသေးရင် http://)"
