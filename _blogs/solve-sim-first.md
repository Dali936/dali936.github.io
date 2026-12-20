---
title: "What If We Solved Simulation First?"
date: 2026-12-21 01:20:01+0800
description: "How large language models could turn centuries of scientific knowledge into training experience for robots."
---

_How large language models could turn centuries of scientific knowledge into training experience for robots._

{% assign media = '/assets/blogs/solve-sim-first/' | relative_url %}

<figure class="post-figure">
  <img src="{{ media }}simulation-cover.webp" width="1860" height="846" fetchpriority="high" alt="An illustration of an orange USB cable running from a simulated curve on a grid into a robot gripper.">
</figure>

Imagine a robot tucking a USB cable into a clip. In simulation, it stays put. On the workbench, the cable springs out the instant the gripper opens.

Before collecting another thousand demonstrations, I'd like to know **why the simulated cable stayed put.**

I suspect some of the training experience we're looking for is already buried in physics papers. What if we could turn those equations into a world where a robot can practice?

## How much training data is hidden in a paper?

In 2008, Bergou and colleagues published [Discrete Elastic Rods](https://www.cs.columbia.edu/cg/rods/index.html), a way to model how thin objects bend and twist.

Fifteen years later, [Tong and colleagues](https://arxiv.org/abs/2303.02574) used that approach to generate **6,358 training examples** in simulation. They trained a controller to guide a robot's movements, then gave it a real USB cable and a metal board with fixed guides.

The robot laid the cable into a U in **9 out of 10 trials**. It did just as well with an S.

<figure class="post-figure">
  <div class="experiment-pair">
    <img src="{{ media }}tong-robot.webp" width="1200" height="960" loading="lazy" alt="Two robot arms in the experiment, one holding a gripper and the other a camera.">
    <img src="{{ media }}tong-cable.png" width="400" height="280" loading="lazy" alt="Overhead views of the real USB cable following S and U paths. The optimized placements on the right follow the green arrows more closely.">
  </div>
  <figcaption>
    Green arrows mark the target paths. Compare the baseline (INT) with the optimized placement (OPT). Photos from <a href="https://arxiv.org/abs/2303.02574">Tong et al. (2023)</a>, figures 9 and 12, under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
  </figcaption>
</figure>

What fascinates me is that the 2008 paper contained no demonstrations of this robot. Yet its equations let us explore questions a single recording can't answer. What if the gripper moved two centimeters to the left? What if the cable were stiffer?

## What made the cable spring out?

Back at the clip, I'd try a simple test. Bend the real cable and the simulated one by the same amount. Let go. Watch how fast each one springs back.

<figure class="post-figure">
  <picture>
    <source id="recoil-motion" media="(prefers-reduced-motion: no-preference)" srcset="{{ media }}cable-recoil.gif">
    <img src="{{ media }}cable-recoil-still.webp" width="1140" height="459" loading="lazy" alt="Two cables start with the same bend. After release, the stiffer orange cable crosses its resting position before the flexible blue one.">
  </picture>
  <figcaption>
    In this slow-motion simulation, the orange cable has four times the bending stiffness of the blue one.
    <button type="button" id="recoil-toggle" hidden>Show still</button>
  </figcaption>
</figure>
<script>
  (() => {
    const source = document.getElementById('recoil-motion');
    const toggle = document.getElementById('recoil-toggle');
    function update() {
      toggle.textContent = window.matchMedia(source.media).matches ? 'Show still' : 'Play GIF';
    }
    toggle.addEventListener('click', () => {
      source.media = window.matchMedia(source.media).matches ? 'not all' : 'all';
      update();
    });
    update();
    toggle.hidden = false;
  })();
</script>

If the timing is off, we might need to adjust the cable's stiffness. But suppose the cable pops out only after the robot rotates its wrist. What if the simulator has no way to represent the twist stored in the cable?

That's where I'd put a large language model (LLM) to work. I'd ask it to find a paper on twist, turn the equations into code, and add that code to the simulator. Then I'd ask it to predict what happens if the robot turns its wrist the other way.

## The next real experiment

I'd test that prediction on the workbench. A camera pointed at the clip could tell us whether the new code actually explains the failure.

Parts of this loop already work. In [SimEX](https://arxiv.org/abs/2609.38982), a coding agent used a few real trials to improve both the simulator and the robot's control code. [Agentic Real2Sim2Real](https://agentic-real2sim2real.github.io/) started with one real demonstration per task. After training in simulation, the robot succeeded in **19 of 25** real cable-routing trials.

Getting the physics right is still hard. On [WorldSolver](https://arxiv.org/abs/2610.08720), the strongest model produced simulated motion for 82% of the 168 tasks. Only 41% met the researchers' passing threshold.

That's why I keep coming back to the instant the cable springs out. If that one failure reveals a missing force, adding it to the simulator could improve a million future training examples.

**Solve Sim First. Then Solve Real.**
