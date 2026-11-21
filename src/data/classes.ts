export type ClassInfo = {
  slug: string;
  title: string;
  weekdays: string;
  weekends: string;
  description: string;
};

export const classes: ClassInfo[] = [
  {
    slug: "strength",
    title: "Strength",
    weekdays: "Weekdays at 6AM",
    weekends: "Weekends and Holidays at 8AM",
    description:
      "Build a foundation of raw power with our comprehensive weightlifting and strength training programs.",
  },
  // TODO(copy): placeholder — card 1's copy is reused until the design copy for card 2 is supplied.
  {
    slug: "class-2",
    title: "Strength",
    weekdays: "Weekdays at 6AM",
    weekends: "Weekends and Holidays at 8AM",
    description:
      "Build a foundation of raw power with our comprehensive weightlifting and strength training programs.",
  },
  // TODO(copy): placeholder — card 1's copy is reused until the design copy for card 3 is supplied.
  {
    slug: "class-3",
    title: "Strength",
    weekdays: "Weekdays at 6AM",
    weekends: "Weekends and Holidays at 8AM",
    description:
      "Build a foundation of raw power with our comprehensive weightlifting and strength training programs.",
  },
];
