// Class copy lives in the message catalogs (`classes` in messages/*.json).
// This type describes one entry of that array for consumers such as ClassCard.
export type ClassInfo = {
  slug: string;
  title: string;
  weekdays: string;
  weekends: string;
  description: string;
};
