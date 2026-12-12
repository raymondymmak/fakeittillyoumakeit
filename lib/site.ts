export const site = {
  title: "Wired to Believe",
  url: "https://wired-to-believe.vercel.app",
  subtitle: "On magic, ritual, and the stories we choose to believe.",
  author: "Raymond Mak",
  affiliation: "UC Berkeley · EECS Year 1",
  course: "COLWRIT R4A",
  seminar: "The Lie You Tell Yourself",
  term: "Fall 2026",
  instructor: "Ryan Sloan",
  about:
    "I’m a first-year EECS student at UC Berkeley. I’m interested in how belief, persuasion, and technology intersect, from a magician’s sleight of hand to rituals of remembrance and the promises of Silicon Valley.",
};

export const projects = [
  {
    slug: "project-1",
    hasOriginal: true,
    numeral: "I",
    number: "01",
    theme: "Magic & misdirection",
    arcTheme: "HARMLESS ILLUSION",
    form: "Argument essay",
    landingDescription: "Magic fools our minds, in a good way. Where else are we just as easy to trick?",
    description:
      "A rope trick opens a wider inquiry into the limits of attention and the stories we build to fill in what we miss. Where does the pleasure of being fooled become something more dangerous?",
  },
  {
    slug: "project-2",
    hasOriginal: true,
    numeral: "II",
    number: "02",
    theme: "Ritual & remembrance",
    arcTheme: "MEANINGFUL ILLUSION",
    form: "Narrative profile",
    landingDescription: "Grave-sweeping has persisted for thousands of years. Will it survive the digital age?",
    description:
      "A family visit for grave-sweeping in Hong Kong traces the meaning of burning joss paper. The essay asks what happens to remembrance when a physical ritual moves online.",
  },
  {
    slug: "project-3",
    hasOriginal: false,
    numeral: "III",
    number: "03",
    theme: "Ambition & self-deception",
    arcTheme: "EXPLOITATIVE ILLUSION",
    form: "Expository essay",
    landingDescription: "Silicon Valley prides itself on science. So why does it breed so many cons?",
    description:
      "From nineteenth-century Spiritualism to Theranos, charismatic claims gain power from people who want them to be true. This essay follows the feedback loop back to the person making the claim.",
  },
] as const;

export type Project = (typeof projects)[number];
