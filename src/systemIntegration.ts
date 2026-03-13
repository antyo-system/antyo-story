/**
 * ANTYO Story — System Integration
 *
 * Describes how ANTYO Story connects to the other four ANTYO pillars
 * as a meta-framework that links all systems together.
 */

import type { AntYOSystem, SystemRole } from "./types";

/** The defined roles of each ANTYO system within the narrative. */
const SYSTEM_ROLES: SystemRole[] = [
  {
    system: "ANTYO Focus",
    role: "manages the character's attention — what the character pays attention to within the story",
  },
  {
    system: "ANTYO Finance",
    role: "manages economic resources — the money and financial stability available to the character",
  },
  {
    system: "ANTYO Health",
    role: "maintains the character's stamina — the physical and mental energy the character draws upon",
  },
  {
    system: "ANTYO Relationship",
    role: "manages the dynamics between characters — the relationships that shape and challenge the story",
  },
];

/** Provides an overview of how ANTYO Story integrates with other ANTYO systems. */
export class SystemIntegration {
  /** All system roles. */
  get systemRoles(): SystemRole[] {
    return [...SYSTEM_ROLES];
  }

  /** Get the role description for a specific ANTYO system. */
  getRoleFor(system: AntYOSystem): string {
    const entry = SYSTEM_ROLES.find((s) => s.system === system);
    if (!entry) throw new Error(`Unknown ANTYO system: ${system}`);
    return entry.role;
  }

  /** Returns a formatted table-style overview of all system roles. */
  summarize(): string {
    const lines: string[] = [
      "=== ANTYO Story — System Integration ===",
      "",
      "ANTYO Story acts as the meta-framework connecting all ANTYO pillars.",
      "",
      "System              | Role",
      "--------------------|-----------------------------------------------------------------",
    ];

    for (const { system, role } of SYSTEM_ROLES) {
      const padded = system.padEnd(20);
      lines.push(`${padded}| ${role}`);
    }

    lines.push(
      "--------------------|-----------------------------------------------------------------"
    );
    lines.push(
      "ANTYO Story         | understands the overall journey of the character across all systems"
    );

    return lines.join("\n");
  }
}
