/**
 * ANTYO Story — Story Arc
 *
 * Models the three-act narrative structure used to understand life journeys.
 *
 * Act 1 – Setup        : Introduction of the character and their world.
 * Act 2 – Conflict     : The character faces major challenges.
 * Act 3 – Transformation : The character changes and finds meaning.
 */

import type { Act, ActType, StoryEvent } from "./types";

const ACT_TITLES: Record<ActType, string> = {
  setup: "Act 1 – Setup",
  conflict: "Act 2 – Conflict",
  transformation: "Act 3 – Transformation",
};

const ACT_DEFAULT_DESCRIPTIONS: Record<ActType, string> = {
  setup:
    "Introduction of the character and their world. The foundations of the story are established.",
  conflict:
    "The character faces major challenges and turning points that test who they are.",
  transformation:
    "The character changes through experience and discovers meaning in the journey.",
};

/** Represents a complete story arc composed of three acts. */
export class StoryArc {
  readonly title: string;
  private readonly _acts: Map<ActType, Act>;

  constructor(title: string) {
    this.title = title;
    this._acts = new Map([
      [
        "setup",
        {
          type: "setup",
          title: ACT_TITLES.setup,
          description: ACT_DEFAULT_DESCRIPTIONS.setup,
          events: [],
        },
      ],
      [
        "conflict",
        {
          type: "conflict",
          title: ACT_TITLES.conflict,
          description: ACT_DEFAULT_DESCRIPTIONS.conflict,
          events: [],
        },
      ],
      [
        "transformation",
        {
          type: "transformation",
          title: ACT_TITLES.transformation,
          description: ACT_DEFAULT_DESCRIPTIONS.transformation,
          events: [],
        },
      ],
    ]);
  }

  /** Retrieve a specific act. */
  getAct(type: ActType): Act {
    return this._acts.get(type) as Act;
  }

  /** All three acts in narrative order. */
  get acts(): Act[] {
    return ["setup", "conflict", "transformation"].map(
      (t) => this._acts.get(t as ActType) as Act
    );
  }

  /** Add a story event to a specific act. */
  addEvent(actType: ActType, event: StoryEvent): void {
    const act = this._acts.get(actType) as Act;
    act.events.push(event);
  }

  /** Override the description for a specific act. */
  setActDescription(actType: ActType, description: string): void {
    const act = this._acts.get(actType) as Act;
    act.description = description;
  }

  /** Total number of events across all acts. */
  get totalEvents(): number {
    return this.acts.reduce((sum, act) => sum + act.events.length, 0);
  }

  /**
   * Determine which act the arc is currently in based on where events exist.
   * Returns the last act that has at least one event, or "setup" if empty.
   */
  get currentAct(): ActType {
    const order: ActType[] = ["setup", "conflict", "transformation"];
    let current: ActType = "setup";
    for (const type of order) {
      const act = this._acts.get(type) as Act;
      if (act.events.length > 0) {
        current = type;
      }
    }
    return current;
  }

  /** Returns a narrative summary of the arc. */
  summarize(): string {
    const lines: string[] = [`Story Arc: ${this.title}`, ""];
    for (const act of this.acts) {
      lines.push(`${act.title}`);
      lines.push(`  ${act.description}`);
      lines.push(`  Events: ${act.events.length}`);
      for (const event of act.events) {
        lines.push(`    – ${event.title}`);
      }
      lines.push("");
    }
    lines.push(`Current act: ${ACT_TITLES[this.currentAct]}`);
    return lines.join("\n");
  }
}
