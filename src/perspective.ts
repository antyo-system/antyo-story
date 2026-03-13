/**
 * ANTYO Story — Perspective
 *
 * Manages switching between the three core perspectives:
 * The Character, The Audience, and The Director.
 */

import type { PerspectiveType, StoryEvent } from "./types";

/** Descriptions for each perspective. */
const PERSPECTIVE_DESCRIPTIONS: Record<PerspectiveType, string> = {
  character:
    "The Character lives the story from the inside, experiencing emotions and events directly.",
  audience:
    "The Audience observes the story from the outside, creating psychological distance to process events more clearly.",
  director:
    "The Director shapes the story's direction, consciously choosing actions, priorities, and the character's arc.",
};

/** Guiding questions for each perspective. */
const PERSPECTIVE_QUESTIONS: Record<PerspectiveType, string[]> = {
  character: [
    "What am I feeling right now?",
    "What do I want in this moment?",
    "What is the most pressing challenge I am facing?",
  ],
  audience: [
    "What is actually happening to this character?",
    "Which part of the story is this character in right now?",
    "What is the main conflict of this chapter?",
  ],
  director: [
    "What choice should the character make to move the story forward?",
    "What is the character's main quest, and are their actions aligned with it?",
    "What would the best version of this character do next?",
  ],
};

/** Holds the interpretation of a single event from one perspective. */
export interface PerspectiveInterpretation {
  perspective: PerspectiveType;
  description: string;
  interpretation: string;
  guidingQuestions: string[];
}

/** Core class for managing perspective shifts in ANTYO Story. */
export class Perspective {
  private _current: PerspectiveType;

  constructor(initial: PerspectiveType = "character") {
    this._current = initial;
  }

  /** The currently active perspective. */
  get current(): PerspectiveType {
    return this._current;
  }

  /** A human-readable description of the current perspective. */
  get description(): string {
    return PERSPECTIVE_DESCRIPTIONS[this._current];
  }

  /** Guiding questions for the current perspective. */
  get guidingQuestions(): string[] {
    return PERSPECTIVE_QUESTIONS[this._current];
  }

  /** Switch to a different perspective. */
  shift(to: PerspectiveType): void {
    this._current = to;
  }

  /**
   * Interpret a story event from all three perspectives at once.
   * Returns an array of interpretations — one per perspective.
   */
  interpretEvent(event: StoryEvent): PerspectiveInterpretation[] {
    return [
      {
        perspective: "character",
        description: PERSPECTIVE_DESCRIPTIONS.character,
        interpretation: event.characterInterpretation,
        guidingQuestions: PERSPECTIVE_QUESTIONS.character,
      },
      {
        perspective: "audience",
        description: PERSPECTIVE_DESCRIPTIONS.audience,
        interpretation: event.audienceInterpretation,
        guidingQuestions: PERSPECTIVE_QUESTIONS.audience,
      },
      {
        perspective: "director",
        description: PERSPECTIVE_DESCRIPTIONS.director,
        interpretation: event.directorInterpretation,
        guidingQuestions: PERSPECTIVE_QUESTIONS.director,
      },
    ];
  }

  /**
   * Interpret a story event from the current perspective only.
   */
  interpretEventFromCurrentPerspective(
    event: StoryEvent
  ): PerspectiveInterpretation {
    const interpretationMap: Record<PerspectiveType, string> = {
      character: event.characterInterpretation,
      audience: event.audienceInterpretation,
      director: event.directorInterpretation,
    };

    return {
      perspective: this._current,
      description: PERSPECTIVE_DESCRIPTIONS[this._current],
      interpretation: interpretationMap[this._current],
      guidingQuestions: PERSPECTIVE_QUESTIONS[this._current],
    };
  }
}
