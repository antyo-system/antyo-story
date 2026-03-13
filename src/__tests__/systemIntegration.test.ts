import { SystemIntegration } from "../systemIntegration";

describe("SystemIntegration", () => {
  let si: SystemIntegration;

  beforeEach(() => {
    si = new SystemIntegration();
  });

  describe("systemRoles", () => {
    it("returns all four ANTYO system roles", () => {
      const roles = si.systemRoles;
      expect(roles).toHaveLength(4);
    });

    it("includes ANTYO Focus, Finance, Health, and Relationship", () => {
      const systems = si.systemRoles.map((r) => r.system);
      expect(systems).toContain("ANTYO Focus");
      expect(systems).toContain("ANTYO Finance");
      expect(systems).toContain("ANTYO Health");
      expect(systems).toContain("ANTYO Relationship");
    });

    it("returns a copy — mutations do not affect the source", () => {
      const roles = si.systemRoles;
      roles.pop();
      expect(si.systemRoles).toHaveLength(4);
    });
  });

  describe("getRoleFor", () => {
    it("returns the role description for ANTYO Focus", () => {
      const role = si.getRoleFor("ANTYO Focus");
      expect(role).toBeTruthy();
      expect(role.toLowerCase()).toContain("attention");
    });

    it("returns the role description for ANTYO Finance", () => {
      const role = si.getRoleFor("ANTYO Finance");
      expect(role.toLowerCase()).toContain("resource");
    });

    it("returns the role description for ANTYO Health", () => {
      const role = si.getRoleFor("ANTYO Health");
      expect(role.toLowerCase()).toContain("stamina");
    });

    it("returns the role description for ANTYO Relationship", () => {
      const role = si.getRoleFor("ANTYO Relationship");
      expect(role.toLowerCase()).toContain("character");
    });
  });

  describe("summarize", () => {
    it("returns a non-empty string", () => {
      const summary = si.summarize();
      expect(summary.length).toBeGreaterThan(0);
    });

    it("mentions all four ANTYO systems", () => {
      const summary = si.summarize();
      expect(summary).toContain("ANTYO Focus");
      expect(summary).toContain("ANTYO Finance");
      expect(summary).toContain("ANTYO Health");
      expect(summary).toContain("ANTYO Relationship");
    });

    it("mentions ANTYO Story itself as the meta-framework", () => {
      const summary = si.summarize();
      expect(summary).toContain("ANTYO Story");
    });
  });
});
