import { Perspective } from "../perspective";
import type { StoryEvent } from "../types";

const sampleEvent: StoryEvent = {
  id: "evt-1",
  title: "Lost my job",
  description: "I was unexpectedly laid off from my position.",
  date: new Date("2024-06-01"),
  characterInterpretation:
    "This feels like the end of everything I worked for — I am devastated.",
  audienceInterpretation:
    "The character has hit a major turning point; the inciting incident that will drive their transformation.",
  directorInterpretation:
    "This is the catalyst. The character now has the freedom and urgency to pursue their true main quest.",
};

describe("Perspective", () => {
  describe("constructor", () => {
    it("defaults to character perspective", () => {
      const p = new Perspective();
      expect(p.current).toBe("character");
    });

    it("accepts an initial perspective", () => {
      const p = new Perspective("director");
      expect(p.current).toBe("director");
    });
  });

  describe("description", () => {
    it("returns a description for character perspective", () => {
      const p = new Perspective("character");
      expect(p.description).toContain("Character");
    });

    it("returns a description for audience perspective", () => {
      const p = new Perspective("audience");
      expect(p.description).toContain("Audience");
    });

    it("returns a description for director perspective", () => {
      const p = new Perspective("director");
      expect(p.description).toContain("Director");
    });
  });

  describe("guidingQuestions", () => {
    it("returns questions relevant to the current perspective", () => {
      const p = new Perspective("character");
      expect(p.guidingQuestions.length).toBeGreaterThan(0);
    });

    it("returns different questions for different perspectives", () => {
      const character = new Perspective("character");
      const director = new Perspective("director");
      expect(character.guidingQuestions).not.toEqual(
        director.guidingQuestions
      );
    });
  });

  describe("shift", () => {
    it("switches the active perspective", () => {
      const p = new Perspective("character");
      p.shift("audience");
      expect(p.current).toBe("audience");
      p.shift("director");
      expect(p.current).toBe("director");
    });
  });

  describe("interpretEvent", () => {
    it("returns interpretations from all three perspectives", () => {
      const p = new Perspective();
      const interpretations = p.interpretEvent(sampleEvent);
      expect(interpretations).toHaveLength(3);
      expect(interpretations.map((i) => i.perspective)).toEqual([
        "character",
        "audience",
        "director",
      ]);
    });

    it("includes the event-specific text for each perspective", () => {
      const p = new Perspective();
      const [character, audience, director] = p.interpretEvent(sampleEvent);
      expect(character.interpretation).toBe(sampleEvent.characterInterpretation);
      expect(audience.interpretation).toBe(sampleEvent.audienceInterpretation);
      expect(director.interpretation).toBe(sampleEvent.directorInterpretation);
    });

    it("each interpretation includes guiding questions", () => {
      const p = new Perspective();
      const interpretations = p.interpretEvent(sampleEvent);
      for (const item of interpretations) {
        expect(item.guidingQuestions.length).toBeGreaterThan(0);
      }
    });
  });

  describe("interpretEventFromCurrentPerspective", () => {
    it("returns only the current perspective interpretation", () => {
      const p = new Perspective("audience");
      const result = p.interpretEventFromCurrentPerspective(sampleEvent);
      expect(result.perspective).toBe("audience");
      expect(result.interpretation).toBe(sampleEvent.audienceInterpretation);
    });

    it("changes result when perspective is shifted", () => {
      const p = new Perspective("character");
      const charResult = p.interpretEventFromCurrentPerspective(sampleEvent);

      p.shift("director");
      const dirResult = p.interpretEventFromCurrentPerspective(sampleEvent);

      expect(charResult.perspective).toBe("character");
      expect(dirResult.perspective).toBe("director");
      expect(charResult.interpretation).not.toBe(dirResult.interpretation);
    });
  });
});
