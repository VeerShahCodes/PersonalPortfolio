/* ============================================================================
 *  LINKS — your contact methods and socials.
 *
 *  Add a new one by copying a line. `icon` can be any of:
 *    email, github, linkedin, youtube, instagram, x, discord, printables,
 *    thingiverse, sketchfab, artstation, grabcad, onshape, resume, website, link
 *  (unknown icons fall back to a generic link icon)
 *
 *  `primary: true` puts the link in the hero as well as the contact section.
 * ========================================================================== */

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  /** Text shown in the contact list, e.g. the username. Defaults to label. */
  handle?: string;
  primary?: boolean;
}

export const links: SocialLink[] = [
  {
    label: 'Email',
    href: 'mailto:shahveer1213@gmail.com',
    handle: 'shahveer1213@gmail.com',
    icon: 'email',
    primary: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/VeerShahCodes',
    handle: '@VeerShahCodes',
    icon: 'github',
    primary: true,
  },

  // Examples — uncomment and fill in when you have them:
  // { label: 'LinkedIn',   href: 'https://linkedin.com/in/your-name', handle: 'your-name', icon: 'linkedin' },
  // { label: 'Printables', href: 'https://www.printables.com/@you',  handle: '@you',      icon: 'printables' },
  // { label: 'YouTube',    href: 'https://youtube.com/@you',          handle: '@you',      icon: 'youtube' },
];
