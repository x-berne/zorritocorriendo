# 🦊 Fox Runner

> A lightweight JavaScript sprite animation engine focused on high-quality frame-by-frame rendering.

## Overview

**Fox Runner** is a small experimental project whose goal is to build a robust **frame-by-frame animation system** using a sequence of **11 SVG frames** representing a running fox.

The first milestone (MVP) focuses exclusively on solving the rendering pipeline:
- displaying the sprite sequence correctly;
- maintaining consistent timing;
- achieving smooth motion;
- creating a reusable architecture for future animations.

This project is intentionally simple. Instead of relying on skeletal animation or morphing, every frame is a handcrafted illustration. The objective is to preserve that handcrafted aesthetic while ensuring the playback feels fluid and precise.

Although this project begins with a single fox animation, the architecture is designed to become a generic sprite animation engine capable of rendering any sequence of SVG or raster images.

---

# MVP Goals

Version **1.0** focuses on one thing only:

> Build a high-quality frame-by-frame renderer.

The MVP includes:

- SVG sprite loading
- 11-frame animation playback
- Configurable FPS
- Animation loop
- Correct frame timing
- Horizontal movement
- Position interpolation
- Speed interpolation
- Acceleration interpolation
- Modular and reusable architecture

Everything unrelated to sprite rendering is intentionally postponed.

---

# Future Vision

Once the rendering engine is stable, the project will evolve into a more expressive animation framework.

Future versions may include:

- Frame replacement at runtime
- Multiple animation states
- Background animation
- Layered sprites
- Character switching
- Sprite atlases
- Camera system
- Lighting
- Particle effects
- Procedural animation
- Export utilities

The rendering engine developed in the MVP will become the foundation for all future experiments.

---

# Interpolation

The sprite animation itself will **not** use interpolation.

Each frame represents a unique drawing and should remain visible exactly as it was created.

Instead, interpolation will initially be applied only to:

- Character position
- Character speed
- Character acceleration

This preserves the handcrafted look of the animation while making movement across the screen appear smooth.

---

## Experimental Feature

A future experimental mode may introduce **frame interpolation**.

Instead of instantly switching between two frames:

```
Frame A → Frame B
```

the renderer could briefly blend them together:

```
Frame A
      ↓
  25% blend
      ↓
  50% blend
      ↓
  75% blend
      ↓
Frame B
```

The intended effect is similar to footage recorded with a **low shutter speed**, producing a subtle motion trail instead of an abrupt frame transition.

This feature is purely experimental and is **not part of the MVP**.

---

# Rendering Strategy

The primary objective is achieving rendering quality comparable to modern 2D game engines.

The renderer should provide:

- deterministic timing
- stable frame pacing
- smooth movement
- high rendering performance
- resolution independence
- clean scaling
- predictable behavior

Although the project begins as an animation experiment, the rendering architecture should be suitable for:

- motion design
- music visuals
- live performances
- installations
- digital art
- interactive experiences

---

# Technology Stack

Version 1 intentionally uses a minimal stack.

```
HTML
CSS
JavaScript (ES6)
SVG
```

No external libraries.

No frameworks.

No build tools.

The goal is to fully understand and control the rendering pipeline before introducing additional technologies.

---

# Architecture

```
fox-runner/

│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   │
│   ├── engine/
│   │   ├── Renderer.js
│   │   ├── AnimationPlayer.js
│   │   ├── Timer.js
│   │   └── Interpolator.js
│   │
│   ├── entities/
│   │   └── Fox.js
│   │
│   └── utils/
│       └── Loader.js
│
├── assets/
│   └── fox/
│       ├── frame01.svg
│       ├── frame02.svg
│       ├── frame03.svg
│       ├── ...
│       └── frame11.svg
│
├── README.md
│
└── LICENSE
```

---

# Architecture Overview

## Renderer

Responsible for drawing each frame onto the screen.

Responsibilities:

- render sprites
- clear screen
- scaling
- resolution management

---

## AnimationPlayer

Controls animation playback.

Responsibilities:

- current frame
- FPS
- play
- pause
- stop
- loop

---

## Timer

Keeps animation timing independent from rendering.

Responsibilities:

- delta time
- elapsed time
- fixed frame duration

---

## Interpolator

Handles continuous movement.

Initial responsibilities:

- position
- velocity
- acceleration

Future versions may include:

- opacity
- scale
- rotation
- frame blending

---

## Fox

Represents the animated entity.

Contains:

- current position
- speed
- acceleration
- active animation
- direction

---

## Loader

Loads SVG assets before the animation starts.

Future versions may support:

- sprite atlases
- PNG sequences
- WebP
- AVIF

---

# Development Roadmap

## Version 1

- SVG loading
- Frame playback
- Configurable FPS
- Loop
- Position interpolation
- Speed interpolation
- Acceleration interpolation

---

## Version 2

- Multiple animations
- Idle
- Run
- Jump
- Frame swapping
- Background layers

---

## Version 3

- Camera
- Particles
- Lighting
- Procedural effects
- Export system

---

# Design Principles

- Simplicity over complexity
- Modular architecture
- Deterministic animation
- High rendering quality
- Reusable components
- Framework-independent
- Easy to extend
- Suitable for creative coding and live visuals

---

# License

MIT