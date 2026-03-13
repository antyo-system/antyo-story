/**
 * ANTYO Story — Core Types
 *
 * Defines all shared types and interfaces used throughout the framework.
 */

// ─── Perspective ─────────────────────────────────────────────────────────────

/** The three perspectives available in ANTYO Story. */
export type PerspectiveType = "character" | "audience" | "director";

// ─── Story Arc ───────────────────────────────────────────────────────────────

/** The three acts of a story arc. */
export type ActType = "setup" | "conflict" | "transformation";

/** A single act within a story arc. */
export interface Act {
  type: ActType;
  title: string;
  description: string;
  events: StoryEvent[];
}

// ─── Events ──────────────────────────────────────────────────────────────────

/** A recorded life event interpreted from one or more perspectives. */
export interface StoryEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  characterInterpretation: string;
  audienceInterpretation: string;
  directorInterpretation: string;
}

// ─── Game System ─────────────────────────────────────────────────────────────

/** The type of a quest — main storyline or optional side engagement. */
export type QuestType = "main" | "side";

/** The status of a quest. */
export type QuestStatus = "active" | "completed" | "abandoned";

/** A quest within the life-as-game system. */
export interface Quest {
  id: string;
  type: QuestType;
  title: string;
  description: string;
  status: QuestStatus;
  milestones: Milestone[];
}

/** A milestone within a quest. */
export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
}

/** A resource the character possesses. */
export interface Resource {
  name: string;
  /** Numeric value representing the current level (0–100 unless otherwise specified). */
  value: number;
}

/** A boss battle — a major challenge in the character's life. */
export interface BossBattle {
  id: string;
  title: string;
  description: string;
  defeated: boolean;
  lessons: string[];
}

// ─── ANTYO System Integration ────────────────────────────────────────────────

/** The other ANTYO systems that connect to ANTYO Story. */
export type AntYOSystem =
  | "ANTYO Focus"
  | "ANTYO Finance"
  | "ANTYO Health"
  | "ANTYO Relationship";

/** The role that another ANTYO system plays within the narrative. */
export interface SystemRole {
  system: AntYOSystem;
  role: string;
}
