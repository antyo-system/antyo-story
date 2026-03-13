/**
 * ANTYO Story — Main Entry Point
 *
 * Exports the complete framework.
 *
 * You are simultaneously:
 *   • the character living the story
 *   • the audience observing the story
 *   • the director shaping the story
 */

export { Perspective } from "./perspective";
export type { PerspectiveInterpretation } from "./perspective";

export { StoryArc } from "./storyArc";

export { GameSystem } from "./gameSystem";

export { SystemIntegration } from "./systemIntegration";

export type {
  Act,
  ActType,
  AntYOSystem,
  BossBattle,
  Milestone,
  PerspectiveType,
  Quest,
  QuestStatus,
  QuestType,
  Resource,
  StoryEvent,
  SystemRole,
} from "./types";
