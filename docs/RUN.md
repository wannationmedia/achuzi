# Run ACHUZI#1: local, hybrid or web

Three modes, same app (mirrors WANBOT):

| Mode | Where the app runs | Where the AI runs | Internet needed |
|---|---|---|---|
| **Local** | Your PC | Ollama on your PC (Docker) | No (after first download) |
| **Hybrid** | Your PC or a server | Ollama already installed on your PC | Only to reach the app |
| **Web** | A server / cloud host | Whatever `OLLAMA_BASE_URL` points to | Yes |

Phones: open the app's address in Chrome (Android) or Safari (iPhone) and use
"Add to Home screen". It then opens full-screen like an app.

**Entitlement boundary:** local/on-device models, Ollama and LAN inference are Elite-only.
The local and hybrid Docker profiles below are development/self-hosting modes, not a way
to bypass the product's server-side entitlement checks. Never expose a local inference route
until the API enforces that check for every request.

> Real AI chat is not connected on this branch yet; chat uses sample replies in every mode.
> The separate Ollama integration PR remains blocked until its server-side Elite gate and
> negative tests are in place.

---

## Option A: Docker (easiest, all three modes)

Run these in **PowerShell** (Start menu > type "PowerShell" > Enter).

```powershell
# 1. One-time installs (skip what you already have)
winget install --id Git.Git -e
winget install --id Docker.DockerDesktop -e
# Restart the PC, then open Docker Desktop once and wait until it says "Engine running".

# 2. Get the code (into C:\Projects\achuzi)
cd C:\Projects
git clone https://github.com/wannationmedia/achuzi.git
cd C:\Projects\achuzi
git checkout claude/project-thread-wmp5fy   # until PR #3 is merged; then use main

# 3a. LOCAL mode: app + AI on this PC (first run downloads ~2 GB model)
docker compose --profile local up -d --build

# 3b. or HYBRID mode: you already run Ollama on Windows
#     winget install --id Ollama.Ollama -e ; ollama pull llama3.2
docker compose --profile hybrid up -d --build

# 3c. or WEB mode (for a server; set where the AI lives first)
$env:OLLAMA_BASE_URL = "http://YOUR-AI-SERVER:11434"
docker compose --profile web up -d --build
```

Open **http://localhost:3000** (Docker maps the app to 3000; change the left number in docker-compose.yml, e.g. "3100:3000", if WANNATION OS uses 3000). Stop with `docker compose --profile local down`
(use the profile you started).

## Option B: Without Docker (Node only) — ACHUZI always uses port 3100

ACHUZI runs on **port 3100** so it never clashes with WANNATION OS (3000/3001).

```powershell
cd C:\Projects\achuzi-app
git fetch origin claude/project-thread-wmp5fy
git checkout -B achuzi-latest FETCH_HEAD
Remove-Item -Recurse -Force node_modules, .next -ErrorAction SilentlyContinue
npm ci
npm run achuzi
```

Open **http://localhost:3100** (production build, fast). For live editing use `npm run dev`
(also port 3100). If the page is ever blank: press **Ctrl+Shift+R**, or open it in a
private/incognito window (an old service worker from another app on the same port can
hijack the page).

## See it on your phone (same Wi-Fi)

```powershell
# Find your PC's address (look for IPv4 Address, e.g. 192.168.1.20)
ipconfig | Select-String IPv4
# Allow the port through Windows Firewall (run PowerShell as Administrator)
New-NetFirewallRule -DisplayName "ACHUZI 3000" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
```

On the phone open `http://192.168.1.20:3000` (your number). Voice input and
"Add to Home screen" need HTTPS, so they work fully once the web version is live.

## Web (public) deploy

Not done yet: needs the owner's go-ahead and a host account. Options:
Cloudflare Pages/Workers or Vercel (fast, free tier), or your own server with
`docker compose --profile web`. Custom domain: `achuzi.wannation.africa` (placeholder).
