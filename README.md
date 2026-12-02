# AnexGATE Platform Monorepo

Unified workspace housing both flagship AnexGATE web applications:

1. **`Landing page/`** — Official AnexGATE corporate platform & interactive Learning Lab built with Next.js 13 App Router, TypeScript, Tailwind CSS, Three.js / React Three Fiber, GSAP, and Lenis (default port `3000`).
2. **`AnexDraw/`** — Standalone NestJS + TypeScript network diagramming studio with Cyber Dark themes, 35+ network/department samples, CIDR/Topology tools, Swagger docs (`/docs`), and server diagram storage (`/api/diagrams`) (default port `4000`).

---

## Repository Structure

```text
AnexGATE/
├── Landing page/           # Next.js corporate platform + Learning Lab (port 3000)
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   └── ...
├── AnexDraw/               # NestJS + webapp diagramming studio (port 4000)
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   └── ...
├── docker-compose.yml      # Multi-service orchestrator for both apps
├── .env.example            # Host port overrides for Compose
├── .gitignore              # Monorepo ignore rules (node_modules, .next, dist, .env, data)
└── README.md
```

---

## Quick Start With Docker Compose

Run both services in production containers with persistent storage for saved AnexDRAW diagrams:

```bash
cp .env.example .env
docker compose up --build -d
```

- **AnexGATE Website & Learning Lab:** `http://localhost:3000`
- **AnexDRAW Studio:** `http://localhost:4000`
- **AnexDRAW Swagger API Docs:** `http://localhost:4000/docs`

> Note: Direct Windows OS printer spooling (`/api/printers/print`) requires a Windows host running `AnexDraw` natively; inside Linux containers, `AnexDRAW` returns an empty system printer list cleanly and uses Browser / PDF print.

To stop containers:

```bash
docker compose down
```

---

## Local Development (Without Docker)

### 1. AnexGATE Landing Page (`http://localhost:3000`)

```bash
cd "Landing page"
npm install
npm run dev
```

Production verification:

```bash
npx tsc --noEmit
npm run build
npm run start
```

### 2. AnexDRAW Studio (`http://localhost:4000`)

```bash
cd AnexDraw
cp .env.example .env
npm install
npm run build
npm start
```

Run tests:

```bash
npm test
```

---

## Branching & Deployment Workflow

- **`main`** — Production deployment branch
- **`test`** — Local & staging deployment verification branch
- **`dev`** — Active feature development branch (`git checkout dev` for new work)

---

## Pushing & Working Across Branches

From `AnexGATE/`:

```bash
git checkout dev
# develop features -> commit -> merge into test for local deployment -> merge into main for production
```
