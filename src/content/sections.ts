/* ============================================================================
 *  SECTIONS — reorder, rename, or hide whole sections of the page.
 *  Section numbers (01, 02…) and the nav update automatically.
 * ========================================================================== */

export type SectionId = 'about' | 'projects' | 'skills' | 'experience' | 'contact';

export interface SectionConfig {
  id: SectionId;
  /** Name in the nav bar */
  nav: string;
  /** Big heading */
  title: string;
  /** Line under the heading */
  subtitle: string;
  enabled: boolean;
}

export const sections: SectionConfig[] = [
  { id: 'about', nav: 'About', title: 'About', subtitle: 'Who I am and how I got here', enabled: true },
  { id: 'projects', nav: 'Work', title: 'Selected work', subtitle: "Things I've designed, coded, and built", enabled: true },
  { id: 'skills', nav: 'Toolbox', title: 'Toolbox', subtitle: 'The software and skills I build with', enabled: true },
  { id: 'experience', nav: 'Journey', title: 'Journey', subtitle: 'Teams, programs, and milestones', enabled: true },
  { id: 'contact', nav: 'Contact', title: 'Contact', subtitle: 'Say hello', enabled: true },
];
