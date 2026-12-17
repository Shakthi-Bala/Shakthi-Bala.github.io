---
layout: page
title: Deep Visual-Inertial Odometry
description: Learned 6-DoF odometry from a monocular camera and an IMU, trained on randomized synthetic flights and evaluated on an unseen motion type.
img: assets/projects/covers/deep-vio-flight.webp
importance: 7
category: Robot Perception & Sensor Fusion
featured: true
github: https://github.com/Shakthi-Bala/Deep_vio
skills: Python · PyTorch · ResNet-18 · LSTM · FiLM · Blender · Gaussian Splatting
highlight: Randomizing training trajectories improved generalization; one-shot FiLM outperformed both single-sensor baselines.
media_alt: Blender-rendered drone flight with ground-truth, camera-plus-IMU, and camera-only trajectory trails
media_width: 960
media_height: 540
portfolio: true
topics: [perception, learning]
featured_order: 5
featured_area: Learned state estimation
card_stack: "PyTorch · ResNet-18 · LSTM · FiLM"
featured_summary: An audit of repeated flight paths led to a new synthetic dataset and a fresh comparison of vision-only, inertial, and fused odometry.
card_result: "On unseen linear flights, camera + IMU averaged 6.8 m trajectory error vs. 14.7 m for camera only."
card_scope: Synthetic v3 benchmark; 8 held-out linear flights.
card_caveat: One training seed; no real-flight validation.
demo_anchor: project-demo
---

DeepVIO estimates 6-DoF motion from a monocular camera and an IMU. When we found that the original benchmark repeated training paths, we rebuilt the synthetic dataset and tested whether the models could generalize to new trajectories.

<link rel="stylesheet" href="{{ '/assets/css/research-content.css' | relative_url }}">

<section class="project-brief" aria-label="Project summary">
  <dl>
    <div><dt>Contribution &amp; credit</dt><dd>Team implementation of synthetic data generation, learned sensor fusion, and trajectory evaluation. WPI RBE 549, Spring 2026, with Aditya Patwardhan and Bradley Kohler.</dd></div>
    <div><dt>Outcome &amp; conditions</dt><dd>On the v3 synthetic benchmark, one-shot FiLM achieved <strong>9.6 m absolute trajectory error (ATE) on the test set and 6.8 m on held-out linear flights</strong>, compared with 13.9 m and 14.7 m for camera-only odometry.</dd></div>
    <div><dt>Engineering decision</dt><dd>Randomize flight paths, separate validation from the unseen motion split, and integrate relative poses from the true initial orientation.</dd></div>
    <div><dt>Artifacts</dt><dd><a href="#project-demo">Flight video</a> · <a href="https://github.com/Shakthi-Bala/Deep_vio">Code &amp; reproduction</a> · <a href="https://github.com/Shakthi-Bala/Deep_vio/blob/main/cv_p4ph2.pdf">Original course report (v2)</a></dd></div>
  </dl>
</section>

## Flight demo {#project-demo}

<video controls playsinline preload="none" width="1280" height="720" poster="{{ '/assets/projects/covers/deep-vio-flight.webp' | relative_url }}" style="display: block; width: 100%; height: auto;" aria-label="Simulated DeepVIO flight comparing ground truth, camera plus IMU, and camera-only trajectory estimates" aria-describedby="deep-vio-video-caption">
  <source src="{{ '/assets/video/deep-vio-flight.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/video/deep-vio-flight.mp4' | relative_url }}">Download the flight video</a>
</video>

<p id="deep-vio-video-caption">Blender render of the median-error v3 test flight, not the best run. White is ground truth, green is camera + IMU (DeepVIO), and blue is camera only (DeepVO). The inset shows the flat-shaded camera frames the models received. <a href="https://github.com/Shakthi-Bala/Deep_vio/blob/f7ea5d576f805e0163c33844788b1ae4fb044601/docs/assets/deepvio_flight_cinematic.mp4">Full-quality MP4 on GitHub</a>.</p>

<figure class="system-diagram" aria-labelledby="system-diagram-title">
  <figcaption id="system-diagram-title"><span>System overview</span><strong>Learned odometry · compare modalities and fusion</strong></figcaption>
  <ol class="system-diagram-flow">
    <li><span class="system-stage-label">Synthetic data</span><strong>Image pairs + IMU windows</strong><p>Rendered sequences with relative-pose targets</p></li>
    <li><span class="system-stage-label">Modality encoders</span><strong>Visual CNN / ResNet-18; inertial LSTM</strong><p>Separate vision-only and IMU-only baselines</p></li>
    <li><span class="system-stage-label">Fusion alternatives</span><strong>Concatenation / FiLM + soft gating</strong><p>Fused models combine visual and inertial features; vision-only bypasses fusion</p></li>
    <li><span class="system-stage-label">Evaluation</span><strong>Relative pose → integrated trajectory</strong><p>Compare prediction loss and absolute trajectory error</p></li>
  </ol>
  <p class="system-diagram-note">The v3 benchmark compares single-sensor and fused models on the same synthetic splits. Linear motion is held out from training and checkpoint selection.</p>
</figure>

## What changed in v3

The original dataset reused the same path within each motion family, so a model could score well by learning flight shapes. The v3 rebuild generated **188 Blender sequences (37,600 frames)**, including 80 fixed-path sequences for comparison. We retrained the same models on equally sized randomized and fixed-path datasets to test the effect of trajectory diversity.

The model pairs a ResNet-18 image encoder with a bidirectional LSTM for IMU measurements. FiLM lets the IMU features modulate the visual features, and a learned gate blends the two streams before the model predicts relative position and rotation.

## Results on randomized training trajectories

| Model                     | Test ATE (m) | Unseen linear ATE (m) | Unseen drift (% of path) |
| ------------------------- | -----------: | --------------------: | -----------------------: |
| DeepVO · ResNet-18        |         13.9 |                  14.7 |                      40% |
| DeepIO · Bi-LSTM          |         14.1 |                  36.1 |                      97% |
| DeepVIO · FiLM, one-shot  |      **9.6** |               **6.8** |                  **19%** |
| DeepVIO · FiLM, two-stage |         12.6 |                  12.2 |                      33% |

Compared with training on fixed paths, randomizing trajectories cut the best ATE from **24.5 m to 9.6 m** on the test split and from **33.0 m to 6.8 m** on unseen linear motion. Training in two stages helped balance the sensor branches in v2, but training them together from the start worked better on the more diverse v3 dataset.

ATE is position RMSE after integrating relative poses from the true initial pose, with no trajectory alignment. Results are based on one training seed, 12 test flights, and 8 unseen linear flights, all synthetic. The original report's **1.5 m** result used a test path that repeated the training path, so it is not directly comparable. Real-world performance remains untested.

[Explore the v3 evaluation and reproduction steps →](https://github.com/Shakthi-Bala/Deep_vio/tree/main/Code/Phase%202/v3) · [View the original v2 trajectory plots]({{ '/assets/projects/deep-vio-trajectories.gif' | relative_url }})
