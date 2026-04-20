# Periodic Trends Explorer

An interactive educational web app for exploring periodic table trends through dynamic visualizations.

## Features

- **Interactive Periodic Table** — elements sized by atomic or ionic radius, with color overlays for ionization energy, electron affinity, and electronegativity
- **Expanded Atom Viewer** — Bohr-model diagrams showing electron shells, Zeff (Slater's rules), and neutron count
- **Ionic Radius Mode** — shows the ionic form of each element with removed/added electrons, ghost shell rings, and ion naming (e.g. Sodium ion / Fluoride)
- **Trend Animations**
  - *Ionization Energy* — electron pulses and flies away from the atom
  - *Electron Affinity* — incoming electron lands on an empty slot and triggers an energy-release flash
  - *Electronegativity* — nucleus attraction glow pulses while a passing electron arcs around the atom
- **Compare Mode** — select two elements and view their atoms side-by-side at proportional scale
- **Data Boxes** — actual values (radius in pm, IE/EA in kJ/mol, EN on Pauling scale) shown in the corner of each atom view

## Tech Stack

React + Vite, pure SVG animations (SMIL), no external charting libraries.

## Live Demo

[https://rmerkle1.github.io/PTrends/](https://rmerkle1.github.io/PTrends/)
