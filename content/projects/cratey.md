---
slug: cratey
name: Cratey
dir: cratey
section: "07"
domain: systems
kind: independent
status: active
chip: ok
title: "cratey(1)"
tagline: "A native AppImage manager for Linux — import, integrate, update."
purpose: "Native AppImage manager for Linux — import, update."
evidence: "17 commits"
scale: "GTK4"
synopsis: |
  Manage AppImages like native apps: import them into a storage directory, launch, rename,
  get .desktop menu integration, and update through GitHub Releases — without ever executing
  the AppImage or needing FUSE.
stack: "Rust 1.91+ · relm4 · GTK4 / libadwaita · CI + packaging"
license: "MIT"
commitStats: "17 commits · public · CI"
order: 7
links:
  repo: "https://github.com/diwakar-bhadriraju/cratey"
  docs: ""
description: |
  Cratey turns AppImage files into first-class Linux applications: drag-and-drop import
  with an editable display name, .desktop integration with menu-collision adoption, launch,
  rename, repair, uninstall, and GitHub Releases update checks — manual and on-demand.

  Two safety properties are structural: it never executes an AppImage, and it never
  overwrites .desktop files it does not manage (an entry pointing at the same binary is
  adopted; anything else is left untouched and a crate-<id> entry is written instead).
  Icons are synthesized with accent colors — no unsquashfs, no FUSE.

  A headless `--bin-import` command writes the same .desktop, icon and database entries as
  the GUI and exits 0 on success — usable as a file-manager handler.
marginalia:
  - ref: "[01]"
    text: "never executes an AppImage — import path is read-only by design"
  - ref: "[02]"
    text: "never overwrites foreign .desktop files — adoption, not collision"
  - ref: "[03]"
    text: "headless import: same DB entries as the GUI, exit 0"
  - ref: "[04]"
    text: "synthesized icons: no unsquashfs, no FUSE"
  - ref: "[05]"
    text: "public repo · 17 commits · CI + packaging"
architecture:
  - layer: import
    text: "drag-drop or --bin-import → storage dir · preview with editable name · copy/move"
  - layer: integrate
    text: ".desktop adoption-or-write · icon synthesis · update-desktop-database"
  - layer: lifecycle
    text: "launch · rename · repair integration · uninstall · GitHub Releases update checks"
  - layer: interface
    text: "GTK4/libadwaita UI · Rust 1.91+ · cargo install --locked"
measurements:
  - q: "commits"
    a: "17"
    src: "public repo history"
  - q: "language"
    a: "Rust"
    src: "relm4/GTK4"
  - q: "execution of AppImages"
    a: "0"
    src: "by design — importer never runs target"
statusText: "ACTIVE — phase 1 features shipping"
---

# Cratey

Sole author, public on GitHub. The rare fully-shipped desktop tool in the inventory —
included for the systems-comfort it demonstrates.