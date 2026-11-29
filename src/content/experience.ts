/* ============================================================================
 *  EXPERIENCE — the "Journey" timeline. Newest first.
 *  Add competitions, clubs, jobs, internships, courses, awards…
 * ========================================================================== */

export interface Experience {
  title: string;
  org: string;
  /** Free text, e.g. '2024 — Present' or 'Summer 2025' */
  period: string;
  description: string;
  /** Optional short tags */
  tags?: string[];
  /** Optional link (team site, certificate, etc.) */
  href?: string;
}

export const experience: Experience[] = [
  {
    title: 'Team Member',
    org: 'FRC Team 589',
    period: 'Present',
    description:
      'Competing in the FIRST Robotics Competition, where I got my start in engineering. Working on a team to design, build, and program competition robots on a tight build-season schedule.',
    tags: ['Robotics', 'CAD', 'Programming'],
  },
];
