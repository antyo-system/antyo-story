import { GameSystem } from "../gameSystem";

describe("GameSystem", () => {
  let gs: GameSystem;

  beforeEach(() => {
    gs = new GameSystem();
  });

  // ─── Quests ─────────────────────────────────────────────────────────────────

  describe("addQuest", () => {
    it("creates a main quest with active status", () => {
      const quest = gs.addQuest("main", "Build a startup", "Found a company");
      expect(quest.type).toBe("main");
      expect(quest.title).toBe("Build a startup");
      expect(quest.status).toBe("active");
      expect(quest.id).toBeTruthy();
    });

    it("creates a side quest", () => {
      const quest = gs.addQuest("side", "Learn guitar", "Master an instrument");
      expect(quest.type).toBe("side");
    });
  });

  describe("getQuest", () => {
    it("retrieves a quest by id", () => {
      const quest = gs.addQuest("main", "Build a startup", "Found a company");
      expect(gs.getQuest(quest.id)).toBe(quest);
    });

    it("returns undefined for an unknown id", () => {
      expect(gs.getQuest("nonexistent")).toBeUndefined();
    });
  });

  describe("getQuests", () => {
    beforeEach(() => {
      gs.addQuest("main", "Main Quest 1", "Main 1");
      gs.addQuest("main", "Main Quest 2", "Main 2");
      gs.addQuest("side", "Side Quest 1", "Side 1");
    });

    it("returns all quests when no filter is applied", () => {
      expect(gs.getQuests()).toHaveLength(3);
    });

    it("filters by type", () => {
      expect(gs.getQuests({ type: "main" })).toHaveLength(2);
      expect(gs.getQuests({ type: "side" })).toHaveLength(1);
    });

    it("filters by status", () => {
      const quests = gs.getQuests({ type: "main" });
      gs.updateQuestStatus(quests[0].id, "completed");
      expect(gs.getQuests({ status: "completed" })).toHaveLength(1);
      expect(gs.getQuests({ status: "active" })).toHaveLength(2);
    });
  });

  describe("updateQuestStatus", () => {
    it("updates the status of a quest", () => {
      const quest = gs.addQuest("main", "Launch product", "...");
      gs.updateQuestStatus(quest.id, "completed");
      expect(gs.getQuest(quest.id)?.status).toBe("completed");
    });

    it("throws for an unknown quest id", () => {
      expect(() => gs.updateQuestStatus("bad-id", "completed")).toThrow(
        "Quest not found: bad-id"
      );
    });
  });

  describe("addMilestone", () => {
    it("adds a milestone to a quest", () => {
      const quest = gs.addQuest("main", "Build MVP", "...");
      const milestone = gs.addMilestone(quest.id, "Define problem");
      expect(milestone.title).toBe("Define problem");
      expect(milestone.completed).toBe(false);
      expect(quest.milestones).toHaveLength(1);
    });

    it("throws for an unknown quest id", () => {
      expect(() => gs.addMilestone("bad-id", "Some milestone")).toThrow(
        "Quest not found: bad-id"
      );
    });
  });

  describe("completeMilestone", () => {
    it("marks a milestone as completed", () => {
      const quest = gs.addQuest("main", "Build MVP", "...");
      const milestone = gs.addMilestone(quest.id, "Ship v1");
      gs.completeMilestone(quest.id, milestone.id);
      expect(quest.milestones[0].completed).toBe(true);
    });

    it("throws for unknown quest", () => {
      expect(() => gs.completeMilestone("bad-q", "bad-m")).toThrow(
        "Quest not found: bad-q"
      );
    });

    it("throws for unknown milestone", () => {
      const quest = gs.addQuest("main", "Build MVP", "...");
      expect(() => gs.completeMilestone(quest.id, "bad-m")).toThrow(
        "Milestone not found: bad-m"
      );
    });
  });

  // ─── Resources ──────────────────────────────────────────────────────────────

  describe("setResource / getResource", () => {
    it("sets and retrieves a resource", () => {
      gs.setResource("energy", 80);
      expect(gs.getResource("energy")).toEqual({ name: "energy", value: 80 });
    });

    it("returns undefined for unknown resource", () => {
      expect(gs.getResource("unknown")).toBeUndefined();
    });

    it("overwrites an existing resource", () => {
      gs.setResource("money", 500);
      gs.setResource("money", 750);
      expect(gs.getResource("money")?.value).toBe(750);
    });
  });

  describe("resources", () => {
    it("returns all set resources", () => {
      gs.setResource("time", 40);
      gs.setResource("health", 90);
      expect(gs.resources).toHaveLength(2);
    });
  });

  describe("adjustResource", () => {
    it("increases a resource by delta", () => {
      gs.setResource("money", 100);
      gs.adjustResource("money", 50);
      expect(gs.getResource("money")?.value).toBe(150);
    });

    it("decreases a resource by negative delta", () => {
      gs.setResource("energy", 80);
      gs.adjustResource("energy", -20);
      expect(gs.getResource("energy")?.value).toBe(60);
    });

    it("throws for an unknown resource", () => {
      expect(() => gs.adjustResource("nonexistent", 10)).toThrow(
        "Resource not found: nonexistent"
      );
    });
  });

  // ─── Boss Battles ───────────────────────────────────────────────────────────

  describe("addBossBattle", () => {
    it("creates a boss battle with defeated=false", () => {
      const battle = gs.addBossBattle("Financial crisis", "Lost all savings");
      expect(battle.title).toBe("Financial crisis");
      expect(battle.defeated).toBe(false);
      expect(battle.lessons).toHaveLength(0);
    });
  });

  describe("getBossBattle", () => {
    it("retrieves a boss battle by id", () => {
      const battle = gs.addBossBattle("Burnout", "Worked until collapse");
      expect(gs.getBossBattle(battle.id)).toBe(battle);
    });

    it("returns undefined for unknown id", () => {
      expect(gs.getBossBattle("nope")).toBeUndefined();
    });
  });

  describe("defeatBossBattle", () => {
    it("marks the battle as defeated and records lessons", () => {
      const battle = gs.addBossBattle("Career failure", "Lost job suddenly");
      gs.defeatBossBattle(battle.id, [
        "Resilience matters",
        "Network before you need it",
      ]);
      expect(battle.defeated).toBe(true);
      expect(battle.lessons).toEqual([
        "Resilience matters",
        "Network before you need it",
      ]);
    });

    it("throws for unknown battle id", () => {
      expect(() => gs.defeatBossBattle("bad-id", [])).toThrow(
        "Boss battle not found: bad-id"
      );
    });
  });

  // ─── summarize ──────────────────────────────────────────────────────────────

  describe("summarize", () => {
    it("returns a string containing quest and resource info", () => {
      gs.addQuest("main", "Start a business", "Build it");
      gs.setResource("time", 40);
      gs.addBossBattle("Imposter syndrome", "Felt unworthy");

      const summary = gs.summarize();
      expect(summary).toContain("Start a business");
      expect(summary).toContain("time");
      expect(summary).toContain("Imposter syndrome");
    });
  });
});
