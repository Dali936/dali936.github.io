---
title: "What If We Solved Simulation First?"
date: 2026-12-21 01:20:01+0800
description: "How large language models could turn centuries of scientific knowledge into training experience for robots."
---

_How large language models could turn centuries of scientific knowledge into training experience for robots._

## 1. Are We Really Short of Robotics Data?

There is a question I have been thinking about lately.

If large language models can read centuries of mathematical and physical research, understand the underlying principles, and translate them into executable code, how far are we from building a sufficiently accurate simulation of the physical world?

Today, teaching a robot to pick up a cup requires collecting a substantial amount of real-world interaction data. Teaching it to fold clothes requires another collection of data involving fabric manipulation.

But there is something fascinating about this problem.

Long before we started training robots, humans had already spent centuries studying how the world works.

We have studied how objects collide, how friction emerges, how fabrics deform, how fluids flow, and how soft materials respond to external forces.

Much of this knowledge is preserved in mathematical equations, scientific papers, and computer code.

**What if some of the training data we need for robotics already exists in another form, within the scientific knowledge we have accumulated over centuries?**

We need a way to turn this knowledge into a world that robots can experience.

I believe LLMs could play a central role in making that possible.

## 2. How Much Training Data Is Hidden in a Scientific Paper?

Imagine teaching a robot to organize a USB cable.

We could ask humans to demonstrate the task ten thousand times, recording the position, orientation, and velocity of the robotic hand, along with the shape of the cable at every moment.

Now imagine that we have an accurate mathematical model describing how the cable bends, twists, collides, and springs back.

What could we do with it?

We could let the robot experiment with countless variations of the task inside a computer.

What if it grasped the cable two centimeters further to the left? What if it rotated its wrist by another ten degrees? What if the cable were thicker, longer, or resting on a smoother surface?

Every one of these questions could generate new training data.

There is already a beautiful example of this in the research literature.

In 2008, Bergou et al. published a paper titled [Discrete Elastic Rods](https://www.cs.columbia.edu/cg/rods/index.html), introducing a mathematical framework for simulating the bending and twisting of slender elastic objects.

Fifteen years later, another group of researchers applied this framework to robotic manipulation. They generated 6,358 training samples through simulation and trained a neural controller. In real-world experiments with fixtures installed on a surface, the robot achieved a 90% success rate for both U-shaped and S-shaped USB cable placement, with ten trials per pattern. [Tong et al., 2023](https://arxiv.org/abs/2303.02574)

What fascinates me is that the original 2008 paper contained no demonstrations of this particular robot performing the task.

Yet the physical principles described in that paper helped a robot acquire a new skill fifteen years later.

A recorded demonstration tells us what happened during a particular interaction.

A validated physical model allows us to explore countless interactions that have never happened.

**A single mathematical paper could potentially provide the foundation for generating millions of training examples.**

## 3. Why Now?

Simulation has existed for decades. Sim-to-real transfer, the process of learning in a virtual environment and transferring those skills to the physical world, has also been studied extensively.

I believe LLMs are beginning to change one particularly important factor in this equation.

The cost of building simulation software.

Historically, accurately simulating fabrics, soft fingertips, complex contacts, and friction within a robotics simulator could require a research team with expertise spanning mathematics, physics, computer graphics, and high-performance computing.

Researchers need to navigate the literature, understand complicated mathematical derivations, implement numerical algorithms, resolve stability issues, and integrate their implementations into existing physics engines.

Even when the mathematics is already available, turning it into stable, efficient software suitable for large-scale robot learning can require enormous engineering effort.

Many of these activities happen to be areas where LLMs are improving rapidly.

Reading papers. Understanding mathematics. Writing code. Running experiments. Diagnosing errors. Iterating on implementations.

This makes me imagine a different workflow.

When we need to simulate a complex object, we could ask a coding agent to search the relevant literature, compare mathematical formulations, reproduce their algorithms, and integrate them into an existing simulator.

It could combine insights from a mechanics paper published in 1980, a computer graphics paper from 2005, and a modern GPU implementation.

It could then run experiments, examine the results, identify errors, and improve its implementation.

As more of this process becomes automated, simulation capabilities that once required specialized research teams could become widely accessible.

**As AI becomes better at writing software, the cost of building and improving virtual worlds could fall dramatically.**

## 4. A Simulator That Continuously Improves

Let's return to our USB cable.

Imagine a robot that has learned to organize cables perfectly in simulation. When we deploy it in the real world, however, the cable springs out of its fixture as soon as the robot releases its grip.

This failure contains valuable information.

Why didn't the simulated cable spring back?

Perhaps the real cable is stiffer. Perhaps the friction is different. Perhaps the simulator entirely overlooks the torsional forces stored inside the cable.

The first two problems might be addressed through parameter adjustment.

The third might require changing the simulator's underlying code.

This is where I see one of the most exciting opportunities for LLMs.

I imagine an AI system that observes discrepancies between simulation and reality, proposes possible explanations, searches the scientific literature, modifies the underlying physical model, and designs new experiments to test its hypotheses.

The process might look something like this.

<figure style="margin: 2rem 0; padding: 1.25rem 0; border-block: 1px solid var(--line); text-align: center;">
  Accumulated Scientific Knowledge<br>
  Papers, Mathematics, Code<br>
  ↓<br>
  LLM Implements Physical Models<br>
  ↓<br>
  Improved Simulation<br>
  ↓<br>
  Large-Scale Data Generation<br>
  ↓<br>
  Robot Policy Training<br>
  ↓<br>
  Real-World Evaluation<br>
  ↓<br>
  Analysis of the Reality Gap<br>
  ↓<br>
  Literature Search and Code Revision<br>
  ↺
</figure>

Throughout this process, the robot learns how to perform tasks, while the simulator becomes increasingly capable of describing the physical world.

Every real-world failure could contribute to a better virtual environment.

Every improvement to that environment could influence millions of future training examples.

We are already seeing early research in this direction.

[SimEX](https://arxiv.org/abs/2609.38982), for example, explores how coding agents can improve both their simulation environments and robotic manipulation methods through a small number of physical experiments.

Another project, [Agentic Real2Sim2Real](https://agentic-real2sim2real.github.io/), starts with a single real-world demonstration per task. A coding agent reconstructs the simulation, generates large-scale synthetic demonstrations, and trains a robot policy. In its real-world cable-routing experiments, the resulting policy succeeded in 19 out of 25 trials.

These projects demonstrate individual capabilities within this broader vision. Connecting them into a reliable, continuously improving system remains an open research problem.

## 5. How Real Does a Simulated World Need to Be?

This brings us to an important question.

Can we ever build a simulator that reproduces the physical world perfectly?

I'm not convinced that we need to.

Consider a robot learning to pick up a cup.

It needs an accurate understanding of the cup's geometry, mass, friction, contact dynamics, and the deformation of its fingertips under pressure.

The motion of every individual atom inside the cup is unlikely to matter much for this particular task.

Different robotic tasks require different levels of physical accuracy.

Dexterous manipulation may require sophisticated contact and friction models. Folding clothes requires accurate fabric simulation. Pouring water requires sufficiently accurate fluid dynamics.

I imagine future simulators being able to select appropriate mathematical formulations and levels of numerical accuracy for each task.

LLMs could help determine which physical details deserve additional computational resources and which can be simplified.

There are still profound scientific and engineering challenges here. A program can execute successfully while representing fundamentally incorrect physics.

The [WorldSolver](https://arxiv.org/abs/2610.08720) benchmark illustrates this challenge. Across 168 physical simulation tasks, the strongest evaluated model produced valid execution outputs on 82% of the tasks, while only 41% met the researchers' preliminary passing threshold.

Real-world experiments will remain essential.

We need them to measure unknown parameters, discover missing physical phenomena, and determine whether our simulations are genuinely improving.

But if ten carefully designed physical experiments could enable one million useful virtual experiments, the economics of robot learning would change dramatically.

## 6. Scaling Experience

The development of large language models benefited enormously from the abundance of text available on the internet.

Robotics faces a more difficult challenge.

The internet contains vast amounts of information describing the world, but comparatively little data documenting how robots physically interact with it.

Running one million physical robots simultaneously requires manufacturing one million robots, providing them with space, electricity, maintenance, and an enormous variety of physical objects.

Inside a simulation, we can duplicate robots, replicate environments, modify material properties, accelerate time, and even rewind it.

We can expose robots to situations that would be expensive, dangerous, or exceptionally rare in the physical world.

Of course, inaccurate simulation can also generate incorrect data at an enormous scale. Physical accuracy, computational efficiency, and real-world validation all need to advance together.

But if AI systems can continuously improve the software responsible for generating these experiences, the amount of useful training experience available to robots could grow rapidly with computational resources.

This is what excites me about this direction.

We have spent years thinking about how to help AI learn from the world.

We can now begin thinking about how AI might help us build worlds to learn from.

## 7. Solve Sim First

I have a somewhat radical hypothesis.

One of the most significant contributions of large language models to robotics may come from their ability to write and improve simulation software.

As AI becomes capable of navigating scientific literature, reproducing sophisticated mathematical methods, implementing high-performance physics engines, and continuously correcting its models through real-world feedback, we may be able to turn centuries of accumulated scientific knowledge into training experience for robots.

There is still a long way to go.

But I increasingly believe that one of the most promising paths toward general-purpose robotic intelligence may begin with solving simulation.

**Solve Sim First. Then Solve Real.**

_We have spent centuries understanding how the world works._

_Perhaps AI can finally turn that understanding into a world where robots can learn._
