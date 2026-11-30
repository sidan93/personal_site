---
version: alpha
name: absidorov.ru
description: Russian engineering portfolio with an editorial studio Bento.
colors:
  primary: "#00657D"
  background: "#E8EFF5"
  text: "#142536"
  primary-dark: "#78E2F4"
  background-dark: "#080E1A"
  text-dark: "#EDF4FA"
typography:
  sans:
    fontFamily: "Inter, sans-serif"
  heading:
    fontFamily: "Onest, sans-serif"
  mono:
    fontFamily: "JetBrains Mono, monospace"
rounded:
  card: "1.4rem"
spacing:
  page-max: "72rem"
  card-gap: "1rem"
components:
  card:
    rounded: "1.4rem"
---

# Portfolio design

## Overview

A portfolio for readers evaluating Andrei Sidorov’s engineering work. The
[reference](https://bricohen.com/) informs the composition: tinted studio
surfaces, a two-panel introduction and full-width project stories with
monospace insets. Do not reproduce the reference’s assets, intro sequence,
audio or decorative console status. Charts and map lines are original
illustrations, not product screenshots or measured results.

## Colors

The canonical tokens are `:root` and `.dark` in `src/app/globals.css`.
Default dark is navy/cyan; the companion light theme is blue paper/ink.
Magenta marks Capacity Framework, amber marks Industrian; their header
labels and titles carry the same distinction for readers not using color.

## Typography

Onest for headings, Inter for reading, JetBrains Mono for small labels.
Keep the loaded Russian and Latin families and allow long titles to wrap.

## Layout

A 72rem page with 1rem gutters and gaps. Profile and introduction are
parallel on desktop; project showcases and career details take full width.
At 680px and below, the grid and showcases stack in source order.

## Elevation & Depth

Use colored radial ambience and restrained shadows; links do not move
on hover. Project details flip only on explicit button activation and
switch instantly with reduced motion.

## Shapes

Home panels use a 1.4rem radius; use smaller corners for nested figures,
tags and buttons.

## Components

Project titles, tags and links stay outside the flipping description.
The button has a project-specific accessible label and aria-expanded;
only the visible description is exposed to assistive technology.
Resume and project links stay reachable without opening a card.
The light/dark preference persists. The homepage and résumé share career
history; do not introduce an alternate design selector.
