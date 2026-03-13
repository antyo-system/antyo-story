# ANTYO Story

> **"You are not just living your life. You are writing the story of your character."**

ANTYO Story is one of the five core pillars of the **ANTYO System**.

| Pillar               | Purpose                                      |
|----------------------|----------------------------------------------|
| ANTYO Focus          | Manages the character's attention            |
| ANTYO Finance        | Manages economic resources                   |
| ANTYO Health         | Maintains the character's stamina            |
| ANTYO Relationship   | Manages dynamics between characters          |
| **ANTYO Story**      | **Understands the overall character journey**|

ANTYO Story is the **meta-framework** that connects all other systems — it is the layer through which you understand life as a **narrative that is actively developing**, not a random sequence of events.

---

## Core Idea

Humans understand the world through **stories**.

When someone experiences failure, heartbreak, financial pressure, or confusion about direction, the pain often comes from seeing that event as *the end of something* rather than *a part of the character's journey*.

ANTYO Story changes that perspective.

Instead of seeing life from the point of view of a victim of circumstances, you learn to see life from three perspectives simultaneously:

- **The Character** — the self living the story from the inside
- **The Audience** — the observer watching the story from the outside
- **The Director** — the one shaping the direction of the character

---

## The Three Perspectives

### 1. The Character

This is the self that lives daily life.

The character experiences:
- failure
- love
- conflict
- life pressure
- dreams and ambitions

The character feels emotions directly. This is the human default mode.

### 2. The Audience

ANTYO Story teaches how to occasionally step back from experience and observe life like an **audience watching a film**.

Questions that arise from this perspective:
- What is actually happening to this character?
- Which part of their life story are they in right now?
- What is the main conflict in this chapter?

This perspective makes emotions easier to process by creating **psychological distance (self-distancing)**.

### 3. The Director

This is the most powerful perspective.

If the character is the player and the audience is the observer, then **the director steers the story**.

As the director of our own life, we cannot control all events — but we can control:
- choices
- actions
- priorities
- the direction of the character's journey

The director determines:
- the main quest
- side quests
- the direction of character development

---

## Life as Story Structure

ANTYO Story views life as an **evolving narrative structure**.

### Act 1 – Setup
Introduction of the character and their world.

### Act 2 – Conflict
The character faces major challenges and life tests.

### Act 3 – Transformation
The character changes and finds meaning in the journey.

In real life, a person can experience many **mini story arcs** within their larger life journey.

---

## Life as Game System

ANTYO Story also uses the **video game** metaphor to understand life.

In a game, a character has:
- **main quests** — the primary storyline
- **side quests** — optional engagements
- **resources** — time, energy, money, health
- **boss battles** — major life challenges

ANTYO Story helps a person manage life quests with greater awareness.

---

## Installation

```bash
npm install antyo-story
```

---

## Usage

```typescript
import {
  Perspective,
  StoryArc,
  GameSystem,
  SystemIntegration,
} from "antyo-story";

// ── Perspectives ──────────────────────────────────────────────────────────────

const perspective = new Perspective("character");
console.log(perspective.description);
// → "The Character lives the story from the inside..."

perspective.shift("director");
console.log(perspective.current); // → "director"
console.log(perspective.guidingQuestions);

// Interpret an event from all three perspectives
const event = {
  id: "1",
  title: "Lost my job",
  description: "Laid off unexpectedly.",
  date: new Date(),
  characterInterpretation: "This feels like the end of everything.",
  audienceInterpretation: "The character has hit a turning point.",
  directorInterpretation: "This is the catalyst for the main quest.",
};
const interpretations = perspective.interpretEvent(event);

// ── Story Arc ─────────────────────────────────────────────────────────────────

const arc = new StoryArc("Career Pivot");
arc.addEvent("conflict", event);
console.log(arc.currentAct); // → "conflict"
console.log(arc.summarize());

// ── Game System ───────────────────────────────────────────────────────────────

const game = new GameSystem();

const quest = game.addQuest("main", "Build a startup", "Found a company.");
const milestone = game.addMilestone(quest.id, "Validate the idea");
game.completeMilestone(quest.id, milestone.id);
game.updateQuestStatus(quest.id, "completed");

game.setResource("energy", 80);
game.adjustResource("energy", -10);

const battle = game.addBossBattle("Imposter syndrome", "Felt unworthy.");
game.defeatBossBattle(battle.id, ["Confidence is built, not given."]);

console.log(game.summarize());

// ── System Integration ────────────────────────────────────────────────────────

const integration = new SystemIntegration();
console.log(integration.getRoleFor("ANTYO Focus"));
console.log(integration.summarize());
```

---

## API Reference

### `Perspective`

Manages switching between the three core life perspectives.

| Member | Description |
|--------|-------------|
| `new Perspective(initial?)` | Create with an optional starting perspective (`"character"` by default) |
| `.current` | The currently active perspective |
| `.description` | Human-readable description of the current perspective |
| `.guidingQuestions` | Guiding questions for the current perspective |
| `.shift(to)` | Switch to a different perspective |
| `.interpretEvent(event)` | Interpret an event from **all three** perspectives |
| `.interpretEventFromCurrentPerspective(event)` | Interpret an event from the **current** perspective only |

---

### `StoryArc`

Models the three-act narrative structure for a life journey.

| Member | Description |
|--------|-------------|
| `new StoryArc(title)` | Create a new story arc |
| `.title` | Arc title |
| `.acts` | All three acts in narrative order |
| `.getAct(type)` | Get a specific act (`"setup"`, `"conflict"`, `"transformation"`) |
| `.addEvent(actType, event)` | Add a story event to a specific act |
| `.setActDescription(actType, description)` | Override the description for an act |
| `.totalEvents` | Total number of events across all acts |
| `.currentAct` | The last act that has at least one event |
| `.summarize()` | Returns a narrative text summary of the arc |

---

### `GameSystem`

Models life through video-game metaphors: quests, resources, and boss battles.

**Quests**

| Member | Description |
|--------|-------------|
| `.addQuest(type, title, description)` | Add a new quest (`"main"` or `"side"`) |
| `.getQuest(id)` | Retrieve a quest by id |
| `.getQuests(options?)` | Get quests, optionally filtered by type/status |
| `.updateQuestStatus(id, status)` | Update a quest's status |
| `.addMilestone(questId, title)` | Add a milestone to a quest |
| `.completeMilestone(questId, milestoneId)` | Mark a milestone as completed |

**Resources**

| Member | Description |
|--------|-------------|
| `.setResource(name, value)` | Set or update a resource |
| `.getResource(name)` | Retrieve a resource by name |
| `.resources` | All current resources |
| `.adjustResource(name, delta)` | Adjust a resource value by a delta |

**Boss Battles**

| Member | Description |
|--------|-------------|
| `.addBossBattle(title, description)` | Add a boss battle (major challenge) |
| `.getBossBattle(id)` | Retrieve a boss battle by id |
| `.bossBattles` | All boss battles |
| `.defeatBossBattle(id, lessons)` | Mark a battle as defeated and record lessons |
| `.summarize()` | Returns a text summary of the game system state |

---

### `SystemIntegration`

Describes how ANTYO Story connects to the other four ANTYO pillars.

| Member | Description |
|--------|-------------|
| `.systemRoles` | All four ANTYO system roles |
| `.getRoleFor(system)` | Get the role description for a specific system |
| `.summarize()` | Formatted overview of all system roles |

---

## Development

```bash
# Install dependencies
npm install

# Run tests
npm test

# Type-check
npm run lint

# Build
npm run build
```

---

## Why This Matters

Without a story framework, humans often see life as **a collection of random failures**.

With a story framework, a person can see life as:
- a character journey
- a process of development
- part of a larger arc

This helps with:
- overcoming heartbreak
- processing failure
- understanding life conflict
- maintaining long-term direction

---

## Long-Term Vision

ANTYO Story can evolve into:
- a journaling framework
- a reflective thinking system
- a personal narrative engine
- a storytelling interface within the ANTYO App

The goal is to help people understand their lives not as a series of random failures or luck, but as **the developing journey of a character**.

---

## Motto

> **"You are simultaneously:**
> **the character living the story,**
> **the audience observing the story,**
> **the director shaping the story."**
