# KoinX Tax Loss Harvesting Assignment

A responsive React + TypeScript implementation of the KoinX tax loss harvesting interface. It uses promise-based mock APIs for capital gains and holdings, updates the post-harvesting card in real time, and includes selectable holdings with select-all and view-all behavior.

## Tech Stack

- React 18
- TypeScript
- Vite
- Plain CSS
- lucide-react icons

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://127.0.0.1:5173`.

## Build

```bash
npm run build
```

## Features

- Mock Capital Gains API and Holdings API with loading/error states.
- Pre-harvesting and after-harvesting capital gains cards.
- Correct profit/loss handling for selected short-term and long-term gains.
- Savings message appears only when after-harvesting realised gains are lower.
- Responsive holdings table with checkbox selection, select all visible rows, selected-row feedback, amount-to-sell values, and view-all/view-less controls.

## Assumptions

- Loss values from selected holdings are added as positive amounts to the losses bucket using `Math.abs(gain)`.
- The select-all checkbox applies to currently visible rows, so it respects the collapsed table state.
- Assets are sorted by combined short-term and long-term gain in descending order.

## Screenshots

### Desktop

![Desktop screenshot](screenshots/desktop.png)

### Mobile

![Mobile screenshot](screenshots/mobile.png)