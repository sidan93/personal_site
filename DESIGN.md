---
version: alpha
name: absidorov.ru
description: An engineering portfolio illustrated with original exploded assemblies.
colors:
  primary: "#076C55"
  background: "#E8EDEA"
  text: "#192823"
  primary-dark: "#A5EBCE"
  background-dark: "#101515"
  text-dark: "#F1F7F3"
typography:
  sans:
    fontFamily: "Inter, sans-serif"
  heading:
    fontFamily: "Onest, sans-serif"
  mono:
    fontFamily: "JetBrains Mono, monospace"
rounded:
  card: "1.35rem"
spacing:
  page-max: "79rem"
  card-gap: "clamp(.9rem, 1.6vw, 1.45rem)"
components:
  card:
    rounded: "1.35rem"
---

# Portfolio design

## Overview

An engineering portfolio for readers evaluating Andrei Sidorov’s work.
Open with his name and role, next to a quiet typographic index with English
discipline tags. Two physical models introduce his projects: a milled schedule for Capacity Framework and
a riverside settlement with timber houses and the city Heart for Industrian. Each is an illustration, with no
implied product metrics. The reference informed the scale of independent
cards and their response to a pointer.

## Colors

The palette lives in `:root` and `.dark` in `src/app/globals.css`.
The default is charcoal with a petrol-green profile. The pale companion
theme uses sage and dark ink. Lavender identifies the planning tool and
copper identifies the game. Both projects carry a visible category and title.

## Typography

Onest sets the large two-line name and section titles. Inter carries the
Russian body copy. JetBrains Mono is reserved for short categories, project
tags and dates.

## Layout

The profile is the first full-width card, with the theme switch inside its\nupper-right corner and no separate navigation bar. The first project card, AI Knowledge OS,
has a full-width slot and shares anatomy with the other project cards.
Two additional large project covers each have their own
model, description and actions. A narrower biography accompanies the career
history. At 660px and below, the panels stack in reading order. Keep every
project title and action visible without hovering.

## Elevation & Depth

Each project illustration in `public/models` has two transparent, aligned
layers; the knowledge base uses an original layered SVG illustration and the
other models use rendered WebP layers. Directional light, bevels and fixed shadows
establish volume at rest. Pointer hover lifts tasks off the planning board and raises the riverside settlement above its terrain. The typographic profile does not animate. Keyboard focus inside each panel also highlights it.
Reduced motion keeps both layers in their assembled position.

## Shapes

Rounded outer plates, smaller action corners, a fine surface edge and a
subtle drafting grid give the project cards visual continuity. Use quieter reading
surfaces for the résumé, articles and longer career history.

## Components

`AssemblyArt` owns the decorative layers and hides them from assistive
technology. Project detail buttons switch the description in a reserved
space and expose their state through `aria-expanded`. Only the current
description is announced. Capacity links to its planner. Industrian links to its site and opens its details in place. Unfinished writing
uses a compact full-width card with a visible «Черновик» label. The portfolio article section
features only Andrei’s own materials. The résumé and homepage share career data. Preserve
theme persistence and opt-in analytics.
