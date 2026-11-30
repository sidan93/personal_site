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
Open with his name, role and an original machined Cyrillic С. Two physical
models introduce his projects: a milled schedule for Capacity Framework and
a small factory district for Industrian. Each is an illustration, with no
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

The profile spans the page. Two large project covers each have their own
model, description and actions. A narrower biography accompanies the career
history. At 660px and below, the panels stack in reading order. Keep every
project title and action visible without hovering.

## Elevation & Depth

Each illustration in `public/models` has two transparent, aligned WebP
layers from an original 3D scene. Directional light, bevels and fixed shadows
establish volume at rest. Pointer hover separates the profile along its
axis, lifts tasks off the planning board and raises the industrial district
above its streets. Keyboard focus inside each panel also highlights it.
Reduced motion keeps both layers in their assembled position.

## Shapes

Rounded outer plates, smaller action corners, a fine surface edge and a
subtle drafting grid connect the three subjects. Use quieter reading
surfaces for the résumé, articles and longer career history.

## Components

`AssemblyArt` owns the decorative layers and hides them from assistive
technology. Project detail buttons switch the description in a reserved
space and expose their state through `aria-expanded`. Only the current
description is announced. Capacity links to its planner. Industrian opens
its details in place. The résumé and homepage share career data. Preserve
theme persistence and opt-in analytics.
