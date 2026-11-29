/* ============================================================================
 *  SKILLS — grouped into cards. Add a group or a skill by copying a line.
 *
 *  `level` is optional: 'learning' shows a small "learning" badge,
 *  'proficient' shows nothing extra. Keep it honest — it reads well.
 * ========================================================================== */

export interface Skill {
  name: string;
  level?: 'learning' | 'proficient';
}

export interface SkillGroup {
  title: string;
  /** Short line under the title */
  blurb: string;
  /** Icon key: cad | code | fab | render | robot | spark */
  icon: string;
  skills: Skill[];
}

export const skills: SkillGroup[] = [
  {
    title: 'CAD & Mechanical',
    blurb: 'Parametric part and assembly design, comfortable in any mainstream CAD package.',
    icon: 'cad',
    skills: [
      { name: 'Fusion 360' },
      { name: 'Autodesk Inventor' },
      { name: 'Assemblies' },
      { name: 'Design for 3D printing' },
    ],
  },
  {
    title: 'Programming',
    blurb: 'From robot code to web apps and databases.',
    icon: 'code',
    skills: [
      { name: 'Java' },
      { name: 'C#' },
      { name: 'C' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'SQL' },
    ],
  },
  {
    title: 'Fabrication & Electronics',
    blurb: 'Turning models into physical parts and prototypes.',
    icon: 'fab',
    skills: [{ name: '3D printing' }, { name: 'Rapid prototyping' }, { name: 'Arduino', level: 'learning' }],
  },
  {
    title: '3D & Rendering',
    blurb: 'Modeling and visualizing designs.',
    icon: 'render',
    skills: [{ name: 'Blender', level: 'learning' }],
  },
];
