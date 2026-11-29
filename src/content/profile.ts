/* ============================================================================
 *  PROFILE — everything about you. Edit freely.
 * ========================================================================== */

export const profile = {
  /** Short name used in the hero and nav */
  firstName: 'Veer',
  /** Full name used in the browser tab title and footer */
  fullName: 'Veer Shah',

  /** Small monospace label above your name */
  eyebrow: 'Engineer in progress',

  /**
   * The hero line reads: "I design & build {word}" and cycles through these.
   * Add or remove as many as you like.
   */
  rotatingWords: ['mechanisms.', 'robots.', 'software.', 'prototypes.', 'things that work.'],

  /** One-sentence summary under your name */
  tagline:
    'A high school junior exploring engineering through CAD, programming, and hands-on prototyping.',

  location: 'Southern California',

  /** Shows a pulsing green dot in the hero. Set to '' to hide. */
  status: 'Currently learning Blender',

  /** About-section paragraphs. Each string is one paragraph. */
  about: [
    "I'm Veer, a high school junior from Southern California who likes figuring out how things work and then building my own version.",
    'My path into engineering started with FRC Team 589. Competitive robotics showed me what it takes to go from an idea to a working machine: design it in CAD, write the code that drives it, prototype it, break it, and make it better.',
    "Today I split my time between mechanical design in Fusion 360 and Inventor, writing software across a handful of languages, and 3D printing parts to test ideas in the real world. I'm also teaching myself Blender for modeling and rendering.",
  ],

  /** Small fact cards beside the About text. Use any label/value pairs. */
  facts: [
    { label: 'Based in', value: 'Southern California' },
    { label: 'Grade', value: 'High school junior' },
    { label: 'Team', value: 'FRC 589' },
    { label: 'Focus', value: 'CAD · Code · Prototyping' },
  ],

  /**
   * Optional resume. Put the PDF in /public (e.g. public/resume.pdf)
   * and set this to 'resume.pdf'. Leave '' to hide the button.
   */
  resume: '',

  /**
   * Optional photo. Put an image in /public (e.g. public/me.jpg) and set
   * this to 'me.jpg'. Leave '' to hide it.
   */
  photo: '',

  /** Contact section heading + text */
  contact: {
    heading: "Let's build something.",
    text: "Have a project idea, a question about something I've made, or just want to talk CAD, code, or robotics? My inbox is open.",
  },
};
