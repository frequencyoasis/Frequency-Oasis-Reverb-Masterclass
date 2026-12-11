export default {
  name: "Frequency Oasis",
  tagline: "Reverb, from first principles to a finished mix. Every type, every parameter, when to use it — and when to leave it off.",
  icon: "leaf",
  look: "oasis",
  currency: "USD",
  storageKey: "fo-reverb-1",
  types: {
    note: {
      label: "Note",
      plural: "Notes",
      fields: {
        title: { type: "text", label: "Title", required: true },
        body: { type: "longtext", label: "Body" },
      },
      sample: [],
    },
  },
  screens: [
    {
      name: "Learn",
      icon: "book",
      title: "Reverb, start to finish",
      intro: "12 lessons. Work top to bottom once, then use the Cheat Sheet and Playground as references on every mix.",
      blocks: [
        { block: "progressHero", type: "note" },
        { block: "lessonBrowser", type: "note" },
      ],
    },
    {
      name: "Playground",
      icon: "bolt",
      title: "Hear every type",
      intro: "Real convolution reverb generated live in your browser. Change the type, then break the settings on purpose — that is how you learn what each knob does.",
      blocks: [{ block: "playground", type: "note" }],
    },
    {
      name: "Quiz",
      icon: "check",
      title: "Can you choose?",
      intro: "12 scenario questions. No definitions — decisions. 10/12 to pass.",
      blocks: [{ block: "quizBlock", type: "note" }],
    },
    {
      name: "Cheat Sheet",
      icon: "note",
      title: "Cheat sheet",
      intro: "Starting points, not rules. Get close, then listen in context.",
      blocks: [{ block: "cheatsheet", type: "note" }],
    },
    {
      name: "Reference",
      icon: "search",
      title: "Reference",
      intro: "Glossary and the mistakes that cover 90% of bad reverb.",
      blocks: [{ block: "reference", type: "note" }],
    },
  ],
};
