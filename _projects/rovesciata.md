---
layout: page
title: "Rovesciata: A Humanoid Bicycle Kick"
description: A Unitree G1 learns Ronaldo’s 2018 overhead kick from a broadcast replay, then five simulated robot policies recreate the build-up to the goal.
img: assets/projects/covers/rovesciata.webp
importance: 1
category: Humanoid Robotics & Reinforcement Learning
featured: true
github: https://github.com/Shakthi-Bala/rovesciata
skills: Python · PyTorch · PPO · Unitree G1 · GVHMR · GMR · MuJoCo Warp · Blender
media_alt: A simulated Unitree G1 upside down in midair as it kicks a football in a Blender stadium replay
media_width: 960
media_height: 540
portfolio: true
topics: [learning, vision, other-robotics]
featured_order: 4
featured_area: Vision & humanoid learning
featured_summary: Reconstruct a bicycle kick from one broadcast camera, retarget it to Unitree G1, and train the motion with PPO.
card_stack: "GVHMR · GMR · PPO · MuJoCo Warp"
card_result: "87.1% goals on single kicks; 48% on recorded crosses in a separate test."
card_scope: 256 single-kick trials in MuJoCo; separate test on crosses from the preceding policy.
card_caveat: Simulation only; no hardware trials.
demo_anchor: project-demo
---

A simulated 29-DoF Unitree G1 recreates Cristiano Ronaldo’s 2018 bicycle kick against Juventus. The kick reference comes from a single broadcast camera, not motion capture. PPO learns how to execute it, land, and strike a moving ball in MuJoCo.

<link rel="stylesheet" href="{{ '/assets/css/research-content.css' | relative_url }}">

<section class="project-brief" aria-label="Project summary">
  <dl>
    <div><dt>Pipeline</dt><dd>Reconstruct 3D human motion with GVHMR, retarget it to the G1 with GMR, train policies with PPO in MuJoCo Warp, then render the simulated trajectories in Blender Cycles.</dd></div>
    <div><dt>Outcome &amp; conditions</dt><dd>The strongest single-kick policy scored in <strong>87.1% of 256 simulated episodes</strong>, with a reported shot speed of 14.65 m/s. The final kick scored on <strong>48% of recorded crosses</strong> from the preceding policy, a separate test.</dd></div>
    <div><dt>Engineering decision</dt><dd>Training the 0.8-second kick from scratch failed. Starting with a shorter jump and increasing airtime in stages raised the no-early-termination rate from 0% to 87.9%. That metric measures motion tracking, not goals.</dd></div>
    <div><dt>Artifacts</dt><dd><a href="#project-demo">Stadium replay</a> · <a href="https://github.com/Shakthi-Bala/rovesciata">Code, evaluation &amp; reproduction</a></dd></div>
  </dl>
</section>

## Stadium replay {#project-demo}

<video controls playsinline preload="none" width="960" height="540" poster="{{ '/assets/projects/covers/rovesciata.webp' | relative_url }}" style="display: block; width: 100%; height: auto;" aria-label="Simulated Unitree G1 football players recreate the build-up and bicycle kick" aria-describedby="rovesciata-caption">
  <source src="{{ '/assets/video/rovesciata.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/video/rovesciata.mp4' | relative_url }}">Download the stadium replay</a>
</video>

<p id="rovesciata-caption">A 56-second Blender replay of the cut-back, first-time shot, save, cross, and overhead kick. This is an assembled sequence of simulated rollouts, not physical robot footage. <a href="https://github.com/Shakthi-Bala/rovesciata/blob/d924063af0bad61db8d675048c0f4c77e711a29a/docs/media/full_move_1080p.mp4">1080p version on GitHub</a>.</p>

## What made the kick work

- **Train the jump before the shot.** Start with a 0.6-second reference airtime, then fine-tune at 0.7 and 0.8 seconds. A proximity reward gives the policy feedback before the foot can reliably reach the ball.
- **Measure goals in physics.** Training rewards aimed, powerful shots; evaluation only counts a goal when the simulated ball crosses the line between the posts and under the bar.
- **Hand off the ball between policies.** Each stage takes the preceding rollout’s ball state as input. The render aligns those separately simulated stages in a single stadium scene; it does not show five policies running together in one environment.

The kick reference is video-derived; the post-landing get-up uses a LAFAN1 motion reference. The results are simulation-only. The [repository](https://github.com/Shakthi-Bala/rovesciata#readme) documents the training stages, hand-offs, and evaluation conditions.
