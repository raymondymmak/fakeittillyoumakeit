export const site = {
  title: "Fake It Till You Make It",
  url: "https://fakeittillyoumakeit.vercel.app",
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
    numeral: "I",
    number: "01",
    theme: "Magic & misdirection",
    form: "Argument essay",
    description:
      "A rope trick opens a wider inquiry into the limits of attention and the stories we build to fill in what we miss. Where does the pleasure of being fooled become something more dangerous?",
  },
  {
    slug: "project-2",
    numeral: "II",
    number: "02",
    theme: "Ritual & remembrance",
    form: "Narrative profile",
    description:
      "A family visit for grave-sweeping in Hong Kong traces the meaning of burning joss paper. The essay asks what happens to remembrance when a physical ritual moves online.",
  },
  {
    slug: "project-3",
    numeral: "III",
    number: "03",
    theme: "Ambition & self-deception",
    form: "Expository essay",
    description:
      "From nineteenth-century Spiritualism to Theranos, charismatic claims gain power from people who want them to be true. This essay follows the feedback loop back to the person making the claim.",
  },
] as const;

export type Project = (typeof projects)[number];
