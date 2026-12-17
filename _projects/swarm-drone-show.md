---
layout: page
title: Decentralized 50-Drone Show
description: "Fifty simulated drones fly eight 3D formations with no central controller: onboard 3D ORCA collision avoidance, plus decentralized auctions and CBBA to decide which drone takes which slot."
img: assets/projects/posters/swarm-drone-show.webp
importance: 2
category: Multi-Robot Systems
featured: true
github: https://github.com/Shakthi-Bala/Swarm_drone_math_model
skills: C++ · Buzz · ARGoS · Python · Blender · SLURM
highlight: CBBA filled 100% of slots while flying 1.06× the optimal distance; ORCA cut collisions from 370 to 1
media_alt: Fifty drones with colored LEDs forming a helix, rendered in Blender from a logged decentralized CBBA run
media_width: 1280
media_height: 720
portfolio: true
topics: [other-robotics]
featured_order: 2
featured_area: Multi-robot coordination
card_stack: "C++ · Buzz · ARGoS · Blender"
featured_summary: Onboard 3D ORCA collision avoidance plus five decentralized slot-assignment strategies, measured against the optimal assignment.
card_result: "CBBA filled every slot at 1.06× optimal distance; in a separate comparison, ORCA cut collisions from 370 to 1."
card_scope: ARGoS simulation, 50 drones, 8 formations; centralized Hungarian reference.
card_caveat: One seeded run per method in this comparison.
demo_anchor: project-demo
---

Fifty drones fly a sequence of 3D formations in a 20 × 20 × 8 m room, and no central controller decides anything. Every drone runs the same script and knows only its own position, the show file, and what neighbors tell it over a 5 m radio.

<link rel="stylesheet" href="{{ '/assets/css/research-content.css' | relative_url }}">

<section class="project-brief" aria-label="Project summary">
  <dl>
    <div><dt>Contribution &amp; credit</dt><dd>WPI swarm robotics course project, Fall 2026, built by a team of three. <strong>I built</strong> the ARGoS/Buzz simulation environment (a C++ plugin with show controller, loop functions and formation generator), Phase 1 3D ORCA with unit tests, the optimal-assignment baseline, the analysis tools and the Blender/SLURM renderer. Teammates built Phases 2 and 5 (J. Claybrook) and Phases 3 and 4 (H. Shah).</dd></div>
    <div><dt>Outcome &amp; conditions</dt><dd><strong>CBBA filled 100% of slots in every formation while flying 1.06× the optimal distance</strong>, against 1.80× for fixed preassigned slots. <strong>ORCA cut collisions from 370 to 1.</strong> Results come from ARGoS simulation, with one seeded run per method in the summary.</dd></div>
    <div><dt>Engineering decision</dt><dd>Drones broadcast the velocity they just commanded with a timestamp, and receivers extrapolate positions to the current tick. Without this, each drone in a pair computed its half of the avoidance from different numbers, and the 50-drone sphere swap had 29 collisions. With it, the swap had zero.</dd></div>
    <div><dt>Artifacts</dt><dd><a href="#project-demo">Blender render</a> · <a href="https://github.com/Shakthi-Bala/Swarm_drone_math_model">Code</a> · <a href="https://github.com/Shakthi-Bala/Swarm_drone_math_model#readme">Method, math &amp; full results</a></dd></div>
  </dl>
</section>

<span id="project-demo" class="research-anchor"></span>

<video autoplay muted loop playsinline preload="metadata" width="1280" height="720" poster="{{ '/assets/projects/posters/swarm-drone-show.webp' | relative_url }}" style="display: block; width: 100%; height: auto;" aria-label="Fifty drones flying heart, helix, box, wall and wave formations, rendered in Blender">
  <source src="{{ '/assets/video/swarm-drone-show.webm' | relative_url }}" type="video/webm">
  <source src="{{ '/assets/video/swarm-drone-show.mp4' | relative_url }}" type="video/mp4">
</video>

_The logged 50-drone CBBA run, rendered in Blender Cycles at 4× real time. Each LED is one drone, colored by its formation slot. This 26 s excerpt shows the heart, helix, box, wall and wave formations._

<figure class="system-diagram" aria-labelledby="system-diagram-title">
  <figcaption id="system-diagram-title"><span>System overview</span><strong>Same script on every drone: decide where, then fly there safely</strong></figcaption>
  <ol class="system-diagram-flow">
    <li><span class="system-stage-label">Local information</span><strong>Own position + show file</strong><p>Plus whatever radio neighbors within 5 m broadcast</p></li>
    <li><span class="system-stage-label">Assignment</span><strong>Which slot do I take?</strong><p>Greedy, probabilistic, auction, or CBBA bundles across all formations</p></li>
    <li><span class="system-stage-label">Navigation</span><strong>3D ORCA</strong><p>Fly toward the slot along the closest velocity that is safe with neighbors, walls and ceiling</p></li>
    <li><span class="system-stage-label">Evaluation</span><strong>Collisions, completion, distance</strong><p>Compared against the centralized Hungarian optimum</p></li>
  </ol>
  <p class="system-diagram-note">No phase uses a central planner. The optimum is computed offline only as a reference.</p>
</figure>

## Results at a glance

Default show: 50 drones, launch pad → ring → sphere → heart → helix → box → wall → wave → land, 25 s per formation.

| Method                                     | Collisions | Distance per drone | ÷ optimal | Formation completion |
| ------------------------------------------ | ---------: | -----------------: | --------: | -------------------: |
| Preassigned slots, no avoidance            |        370 |             54.0 m |      1.80 |                 100% |
| **Phase 1:** ORCA, preassigned slots       |      **1** |             58.2 m |      1.94 |                  92% |
| **Phase 2:** greedy + claims               |        205 |             36.1 m |      1.21 |                  96% |
| **Phase 3:** probabilistic + ORCA          |         13 |             41.5 m |         — |                  51% |
| **Phase 4:** auction + ORCA                |      **0** |             32.0 m |      1.07 |                  81% |
| **Phase 5:** CBBA bundles                  |         45 |             31.6 m |  **1.06** |             **100%** |
| Optimal assignment (centralized reference) |          — |             29.9 m |      1.00 |                 100% |

A collision means two drone centers came within 0.7 m of each other. Completion is the share of slots with a drone within 0.3 m at the end of each formation's 25 s window. The ÷ optimal ratio is shown only where completion is at least 80%. Each row is one run (seed 1); each phase's own write-up in the repository has multi-seed studies.

**Takeaways.**

- **Safety comes from navigation.** With ORCA running underneath, collisions drop to 0–13 whatever the assignment method.
- **Completion comes from coordination.** Uncoordinated choices leave slots empty; auctions and CBBA fill them.
- **Distance comes from planning ahead.** CBBA plans each drone's path through the whole show at once and lands within 6% of the optimum.

## Five phases, one question at a time

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; margin: 1.5rem 0;">
  <figure style="margin: 0;">
    <video autoplay muted loop playsinline preload="metadata" width="640" height="440" style="display: block; width: 100%; height: auto;" aria-label="Fifty drones swap to the opposite side of a sphere with ORCA">
      <source src="{{ '/assets/video/swarm-phase1-orca.mp4' | relative_url }}" type="video/mp4">
    </video>
    <figcaption><strong>Phase 1: ORCA.</strong> 50 drones swap across a sphere with 0 collisions, on paths 1.36× the straight line.</figcaption>
  </figure>
  <figure style="margin: 0;">
    <video autoplay muted loop playsinline preload="metadata" width="640" height="440" style="display: block; width: 100%; height: auto;" aria-label="Greedy assignment: drones pile onto the same slots">
      <source src="{{ '/assets/video/swarm-phase2-greedy.mp4' | relative_url }}" type="video/mp4">
    </video>
    <figcaption><strong>Phase 2: greedy.</strong> When every drone picks its nearest slot, many pick the same one and completion drops to 18%. A local claim rule raises it to 96%.</figcaption>
  </figure>
  <figure style="margin: 0;">
    <video autoplay muted loop playsinline preload="metadata" width="640" height="440" style="display: block; width: 100%; height: auto;" aria-label="Distributed auction with ORCA">
      <source src="{{ '/assets/video/swarm-phase4-auction.mp4' | relative_url }}" type="video/mp4">
    </video>
    <figcaption><strong>Phase 4: auction + ORCA.</strong> Drones decide first, then fly: 0 collisions at 1.07× the optimal distance.</figcaption>
  </figure>
  <figure style="margin: 0;">
    <video autoplay muted loop playsinline preload="metadata" width="640" height="440" style="display: block; width: 100%; height: auto;" aria-label="CBBA scaled to 150 drones">
      <source src="{{ '/assets/video/swarm-phase5-n150.mp4' | relative_url }}" type="video/mp4">
    </video>
    <figcaption><strong>Phase 5: CBBA at 150 drones.</strong> The same controller still reaches consensus on the pad and flies the full show.</figcaption>
  </figure>
</div>

## What I built

- **The simulation environment.** An ARGoS + Buzz setup for a 50-drone indoor show. It includes a C++ plugin (show controller, loop functions, formation generator), a scenario runner, and analysis tools that score collisions, completion and distance from logged trajectories.
- **Decentralized 3D ORCA.** Each drone solves a small 3D linear program onboard, as in RVO2-3D, against velocity-obstacle half-spaces from its 10 nearest neighbors plus the walls and ceiling. When the constraints are infeasible, it falls back to the velocity with the smallest worst-case violation. The implementation has unit tests in C++.
- **An exact optimal reference.** After every transition the drones occupy exactly the new formation's slots, so the shortest total distance splits into independent assignment problems, each solved by the Hungarian method. For this show the optimum is 29.9 m per drone.
- **A cinematic renderer.** Blender Cycles renders the logged flight paths with quadcopter models and LEDs, 17 camera shots and per-shot previews. It runs as a GPU SLURM job, and frame ranges can be split across GPUs. It also renders the 100- and 150-drone shows.

{% include figure.liquid path="assets/projects/swarm-orca-geometry.png" avoid_scaling=true loading="lazy" alt="ORCA geometry: the velocity obstacle cone toward a neighbor and the reciprocal half-plane of allowed velocities" class="img-fluid rounded" %}

## Where it breaks

I measured where ORCA stops working instead of reporting only the successes:

- Slots closer together than two drone radii (0.9 m) can't all be filled. The show's 0.75 m ring reaches only 48% completion.
- Dense crossings jam: 125 drones take 44.5 s to cross instead of 7.5 s.
- Position noise of σ = 0.1 m causes 11 collisions, and one non-cooperating drone breaks ORCA's shared-responsibility assumption.

CBBA's remaining 45 collisions come from straight-line navigation in that run. ORCA plugs in at the same velocity command.

[Explore the math, the per-phase studies and the reproduction commands →](https://github.com/Shakthi-Bala/Swarm_drone_math_model#readme)
