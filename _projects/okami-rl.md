---
layout: page
title: "Okami-RL: Learning Sekiro Boss Fights"
description: A PPO agent learns boss timing in offline Sekiro using game-state observations and a virtual controller instead of screen pixels.
img: assets/projects/okami-rl-training.png
importance: 4
category: Reinforcement Learning & Game AI
featured: false
github: https://github.com/Shakthi-Bala/Okami-RL
skills: Python · PyTorch · Stable-Baselines3 · PPO · Gymnasium
media_alt: Training curves showing the Yamauchi two-life win rate rising from 12% to 96%
media_width: 1181
media_height: 536
portfolio: true
topics: [learning]
demo_anchor: project-demo
---

Okami-RL (SekiroGym) uses PPO to learn combat timing in the offline, single-player game _Sekiro: Shadows Die Twice_. The agent observes game state rather than pixels and acts through a virtual controller. The first goal was to learn both phases of the Leader Yamauchi fight, then test how much of that policy transferred to Genichiro.

<link rel="stylesheet" href="{{ '/assets/css/research-content.css' | relative_url }}">

<section class="project-brief" aria-label="Project summary">
  <dl>
    <div><dt>Approach</dt><dd>Build a Gymnasium environment around live game-state observations and gamepad actions. The observations include health, posture, distance, and the opponent’s current attack; the policy chooses one of ten actions at 10 Hz.</dd></div>
    <div><dt>Outcome &amp; conditions</dt><dd>The frozen policy won <strong>30 of 30 Yamauchi trials</strong> in a deterministic evaluation with emulated lives. A separate recorded fight took both actual lives with no in-fight memory writes, but used a scripted finishing input.</dd></div>
    <div><dt>Transfer to Genichiro</dt><dd>The transferred policy took one actual life in <strong>1 of 3</strong> recorded attempts without a scripted finish. A later fine-tuned policy reproduced that milestone once in 11 attempts. Neither policy completed the full fight.</dd></div>
    <div><dt>Artifacts</dt><dd><a href="#project-demo">Recorded fights</a> · <a href="https://github.com/Shakthi-Bala/Okami-RL">Code &amp; evaluation</a> · <a href="https://github.com/Shakthi-Bala/Okami-RL/tree/main/docs/training_sessions">Training logs</a></dd></div>
  </dl>
</section>

## Recorded fights {#project-demo}

- [Leader Yamauchi: both lives on the first recorded attempt](https://github.com/Shakthi-Bala/Okami-RL/blob/4bc225fd8f20f70c2aef561a4a46048fad3f38d1/docs/media/yamauchi_defeat.mp4). The fight took 15.7 seconds and used a scripted attack input to finish each life once posture broke.
- [Genichiro: first deathblow](https://github.com/Shakthi-Bala/Okami-RL/blob/4bc225fd8f20f70c2aef561a4a46048fad3f38d1/docs/media/genichiro_first_deathblow.mp4). The agent took one life without scripted assistance and later lost the fight.

## What the evaluation showed

{% include figure.liquid path="assets/projects/okami-rl-training.png" avoid_scaling=true loading="lazy" alt="Yamauchi learning curves: rolling full-win rate rose from 12% to 96%, and average lives taken rose from 0.5 to 1.94" width="1181" height="536" class="img-fluid rounded" %}

Yamauchi’s rolling training win rate rose from **12% to 96%** over 751 episodes. Training and the 30-trial benchmark emulated the two-life fight, so the separate recorded win checks something the benchmark did not: finishing both phases in the game itself.

The Yamauchi benchmark used one training seed and a fixed starting position. Genichiro was evaluated in small samples, with no full wins. The attack-state signal also makes this a game-state control experiment, not a vision-based agent.
