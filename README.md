# Kasee

> Personal collection and lifecycle tracker — humidor, assets, and cycles in one UX family.

| | |
|---|---|
| **Status** | WIP — unifying three collection/lifecycle apps under shared patterns |
| **Stack** | SwiftUI, Next.js, TypeScript |

## Purpose

Kasee tracks the things you collect and the rhythms you live by:

- **Humidor** — cigar companion (scan, journal, pairings, encyclopedia)
- **Assets** — personal asset and inventory tracking
- **Cycles** — menstrual/lunar cycle tracker with insights

TheHumidor provides the UX north star; asset-tracker and cycle-tracker share the collection + timeline mental model.

## Packages

| Package | Former repo | Role |
|---------|-------------|------|
| `packages/the-humidor` | TheHumidor | SwiftUI cigar companion app |
| `packages/asset-tracker` | asset-tracker-next | Next.js personal asset tracker |
| `packages/cycle-tracker` | cycle-tracker | Next.js cycle/lunar tracker |

## Work in progress

- [ ] Shared design tokens and navigation patterns (Humidor → web apps)
- [ ] Unified data export format across trackers
- [ ] Cross-app insights (e.g. cycle ↔ lifestyle journal)
- [ ] Deploy asset-tracker and cycle-tracker to production

## Quick start

```bash
# The Humidor — open in Xcode
open packages/the-humidor/TheHumidor.xcodeproj

# Asset tracker
cd packages/asset-tracker && npm install && npm run dev

# Cycle tracker
cd packages/cycle-tracker && npm install && npm run dev
```

## Merge map

```
TheHumidor ────────┐
asset-tracker-next ├──► Kasee
cycle-tracker ─────┘
```