/**
 * ANTYO Story — Game System
 *
 * Models life through video-game metaphors:
 * quests (main & side), resources, and boss battles.
 */

import { randomUUID } from "crypto";
import type {
  BossBattle,
  Milestone,
  Quest,
  QuestStatus,
  QuestType,
  Resource,
} from "./types";

/** Manages all game-system elements: quests, resources, and boss battles. */
export class GameSystem {
  private _quests: Map<string, Quest> = new Map();
  private _resources: Map<string, Resource> = new Map();
  private _bossBattles: Map<string, BossBattle> = new Map();

  // ─── Quests ────────────────────────────────────────────────────────────────

  /** Add a new quest. Returns the created quest. */
  addQuest(
    type: QuestType,
    title: string,
    description: string
  ): Quest {
    const quest: Quest = {
      id: randomUUID(),
      type,
      title,
      description,
      status: "active",
      milestones: [],
    };
    this._quests.set(quest.id, quest);
    return quest;
  }

  /** Retrieve a quest by id. */
  getQuest(id: string): Quest | undefined {
    return this._quests.get(id);
  }

  /** All quests, optionally filtered by type or status. */
  getQuests(options?: {
    type?: QuestType;
    status?: QuestStatus;
  }): Quest[] {
    let quests = Array.from(this._quests.values());
    if (options?.type) {
      quests = quests.filter((q) => q.type === options.type);
    }
    if (options?.status) {
      quests = quests.filter((q) => q.status === options.status);
    }
    return quests;
  }

  /** Update the status of a quest. */
  updateQuestStatus(id: string, status: QuestStatus): void {
    const quest = this._quests.get(id);
    if (!quest) throw new Error(`Quest not found: ${id}`);
    quest.status = status;
  }

  /** Add a milestone to an existing quest. Returns the created milestone. */
  addMilestone(questId: string, title: string): Milestone {
    const quest = this._quests.get(questId);
    if (!quest) throw new Error(`Quest not found: ${questId}`);

    const milestone: Milestone = {
      id: randomUUID(),
      title,
      completed: false,
    };
    quest.milestones.push(milestone);
    return milestone;
  }

  /** Mark a milestone as completed. */
  completeMilestone(questId: string, milestoneId: string): void {
    const quest = this._quests.get(questId);
    if (!quest) throw new Error(`Quest not found: ${questId}`);

    const milestone = quest.milestones.find((m) => m.id === milestoneId);
    if (!milestone) throw new Error(`Milestone not found: ${milestoneId}`);

    milestone.completed = true;
  }

  // ─── Resources ─────────────────────────────────────────────────────────────

  /**
   * Set or update a resource value.
   * Standard resources: time, energy, money, health.
   */
  setResource(name: string, value: number): void {
    this._resources.set(name, { name, value });
  }

  /** Retrieve a resource by name. */
  getResource(name: string): Resource | undefined {
    return this._resources.get(name);
  }

  /** All current resources. */
  get resources(): Resource[] {
    return Array.from(this._resources.values());
  }

  /**
   * Adjust a resource value by a delta (positive or negative).
   * Throws if the resource does not exist.
   */
  adjustResource(name: string, delta: number): void {
    const resource = this._resources.get(name);
    if (!resource) throw new Error(`Resource not found: ${name}`);
    resource.value += delta;
  }

  // ─── Boss Battles ──────────────────────────────────────────────────────────

  /** Add a boss battle (a major life challenge). Returns the created battle. */
  addBossBattle(title: string, description: string): BossBattle {
    const battle: BossBattle = {
      id: randomUUID(),
      title,
      description,
      defeated: false,
      lessons: [],
    };
    this._bossBattles.set(battle.id, battle);
    return battle;
  }

  /** Retrieve a boss battle by id. */
  getBossBattle(id: string): BossBattle | undefined {
    return this._bossBattles.get(id);
  }

  /** All boss battles. */
  get bossBattles(): BossBattle[] {
    return Array.from(this._bossBattles.values());
  }

  /** Mark a boss battle as defeated and record lessons learned. */
  defeatBossBattle(id: string, lessons: string[]): void {
    const battle = this._bossBattles.get(id);
    if (!battle) throw new Error(`Boss battle not found: ${id}`);
    battle.defeated = true;
    battle.lessons.push(...lessons);
  }

  /** Returns a text summary of the game system state. */
  summarize(): string {
    const lines: string[] = ["=== Game System ===", ""];

    const mainQuests = this.getQuests({ type: "main" });
    const sideQuests = this.getQuests({ type: "side" });

    lines.push(`Main Quests (${mainQuests.length}):`);
    for (const q of mainQuests) {
      lines.push(`  [${q.status.toUpperCase()}] ${q.title}`);
      for (const m of q.milestones) {
        lines.push(`    ${m.completed ? "✓" : "○"} ${m.title}`);
      }
    }

    lines.push("");
    lines.push(`Side Quests (${sideQuests.length}):`);
    for (const q of sideQuests) {
      lines.push(`  [${q.status.toUpperCase()}] ${q.title}`);
    }

    lines.push("");
    lines.push("Resources:");
    for (const r of this.resources) {
      lines.push(`  ${r.name}: ${r.value}`);
    }

    lines.push("");
    lines.push(`Boss Battles (${this._bossBattles.size}):`);
    for (const b of this.bossBattles) {
      lines.push(`  ${b.defeated ? "✓ DEFEATED" : "⚔ ONGOING"} — ${b.title}`);
      if (b.lessons.length > 0) {
        lines.push(`    Lessons: ${b.lessons.join("; ")}`);
      }
    }

    return lines.join("\n");
  }
}
