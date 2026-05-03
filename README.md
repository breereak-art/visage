# Visage

A dual-mode dashboard artifact with two complete visual systems:

- `Aura`: clean editorial analytics
- `Doodle`: hand-drawn expressive analytics

The project is meant to demonstrate how the same product can carry two distinct emotional modes without changing its information architecture.

## Setup

Create a local `.env` file using `.env.example` as a guide if you want Supabase-backed realtime events:

```sh
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Then run:

```sh
npm install
npm run dev
```

## Features

- **Dual-Mode Aesthetics**: Switch seamlessly between 'Aura' (clean, modern) and 'Doodle' (hand-drawn, playful) themes.
- **Realtime Activity**: Live event streaming backed by Supabase Realtime.
- **Responsive Design**: Beautifully crafted layouts using Tailwind CSS and Radix UI.
- **Interactive Charts**: Engaging data visualizations that adapt to the current theme.

## Architecture

This project is built with:
- **React + Vite**: Fast, modern frontend tooling.
- **Tailwind CSS**: Utility-first styling with custom theme variables.
- **Supabase**: Realtime backend integration.
- **Lucide Icons**: Expressive icons for both aesthetic modes.
