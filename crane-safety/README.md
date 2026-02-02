## Crane Safety Playbook

A statically generated Next.js application that distills crane safety fundamentals into concise playbooks, hazard controls, competency matrices, and curated regulatory resources. Designed for lift directors, crane operators, and field supervisors who need a quick reference before every pick.

### Features

- Hero dashboard summarizing critical crane safety metrics.
- Four pillars section outlining planning, competency, communication, and monitoring requirements.
- Lifecycle hazard controls mapped to site preparation, rigging setup, and live operations.
- Operational checklists for pre-lift, active lift, and post-lift activities.
- Competency progression table to track training, verification, and refresher cadence.
- Curated links to OSHA, ASME, NCCCO, and CPWR resources.

### Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to view the SPA. All content lives in `src/app/page.tsx`; reusable UI primitives are in `src/components`.

### Production Build

```bash
npm run build
npm run start
```

The application is optimized for static export and deploys seamlessly to Vercel.
