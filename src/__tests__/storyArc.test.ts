import { StoryArc } from "../storyArc";
import type { StoryEvent } from "../types";

function makeEvent(id: string, title: string): StoryEvent {
  return {
    id,
    title,
    description: `Description of ${title}`,
    date: new Date(),
    characterInterpretation: "character view",
    audienceInterpretation: "audience view",
    directorInterpretation: "director view",
  };
}

describe("StoryArc", () => {
  describe("constructor", () => {
    it("creates an arc with the given title", () => {
      const arc = new StoryArc("Career Pivot");
      expect(arc.title).toBe("Career Pivot");
    });

    it("initialises all three acts with zero events", () => {
      const arc = new StoryArc("Test Arc");
      expect(arc.getAct("setup").events).toHaveLength(0);
      expect(arc.getAct("conflict").events).toHaveLength(0);
      expect(arc.getAct("transformation").events).toHaveLength(0);
    });
  });

  describe("acts", () => {
    it("returns all three acts in narrative order", () => {
      const arc = new StoryArc("Test Arc");
      const types = arc.acts.map((a) => a.type);
      expect(types).toEqual(["setup", "conflict", "transformation"]);
    });

    it("acts have default titles", () => {
      const arc = new StoryArc("Test Arc");
      expect(arc.getAct("setup").title).toContain("Act 1");
      expect(arc.getAct("conflict").title).toContain("Act 2");
      expect(arc.getAct("transformation").title).toContain("Act 3");
    });
  });

  describe("addEvent", () => {
    it("adds an event to the specified act", () => {
      const arc = new StoryArc("Test Arc");
      const event = makeEvent("e1", "Started a new job");
      arc.addEvent("setup", event);
      expect(arc.getAct("setup").events).toHaveLength(1);
      expect(arc.getAct("setup").events[0].title).toBe("Started a new job");
    });

    it("keeps events in separate acts", () => {
      const arc = new StoryArc("Test Arc");
      arc.addEvent("setup", makeEvent("e1", "Setup event"));
      arc.addEvent("conflict", makeEvent("e2", "Conflict event"));
      expect(arc.getAct("setup").events).toHaveLength(1);
      expect(arc.getAct("conflict").events).toHaveLength(1);
      expect(arc.getAct("transformation").events).toHaveLength(0);
    });
  });

  describe("setActDescription", () => {
    it("overrides the default description", () => {
      const arc = new StoryArc("Test Arc");
      arc.setActDescription("setup", "My custom setup description");
      expect(arc.getAct("setup").description).toBe(
        "My custom setup description"
      );
    });
  });

  describe("totalEvents", () => {
    it("counts events across all acts", () => {
      const arc = new StoryArc("Test Arc");
      arc.addEvent("setup", makeEvent("e1", "A"));
      arc.addEvent("setup", makeEvent("e2", "B"));
      arc.addEvent("conflict", makeEvent("e3", "C"));
      expect(arc.totalEvents).toBe(3);
    });

    it("returns 0 for an empty arc", () => {
      const arc = new StoryArc("Empty Arc");
      expect(arc.totalEvents).toBe(0);
    });
  });

  describe("currentAct", () => {
    it("defaults to setup when no events exist", () => {
      const arc = new StoryArc("Test Arc");
      expect(arc.currentAct).toBe("setup");
    });

    it("returns the last act that has events", () => {
      const arc = new StoryArc("Test Arc");
      arc.addEvent("setup", makeEvent("e1", "A"));
      arc.addEvent("conflict", makeEvent("e2", "B"));
      expect(arc.currentAct).toBe("conflict");
    });

    it("progresses to transformation when events are added there", () => {
      const arc = new StoryArc("Test Arc");
      arc.addEvent("setup", makeEvent("e1", "A"));
      arc.addEvent("conflict", makeEvent("e2", "B"));
      arc.addEvent("transformation", makeEvent("e3", "C"));
      expect(arc.currentAct).toBe("transformation");
    });
  });

  describe("summarize", () => {
    it("includes the arc title and all act names", () => {
      const arc = new StoryArc("The Comeback");
      const summary = arc.summarize();
      expect(summary).toContain("The Comeback");
      expect(summary).toContain("Act 1");
      expect(summary).toContain("Act 2");
      expect(summary).toContain("Act 3");
    });

    it("lists event titles in the summary", () => {
      const arc = new StoryArc("The Comeback");
      arc.addEvent("conflict", makeEvent("e1", "Lost everything"));
      const summary = arc.summarize();
      expect(summary).toContain("Lost everything");
    });
  });
});
