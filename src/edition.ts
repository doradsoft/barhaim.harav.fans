import type { Edition, Resource } from "@rabbi-kit/react";

export const campusFilm: Resource = {
  id: "campus",
  title: "בית המדרש במכון לב",
  format: "watch",
  href: "https://www.youtube.com/watch?v=5_2G7LjbjgM",
  source: "המרכז האקדמי לב",
};

// Keep unpublished lessons outside both routes, including the client bundles.
export const edition: Edition = {
  theme: "study",
  book: "הגיון לבב",
  features: [campusFilm.id],
  rabbi: {
    id: "barhaim",
    name: "הרב נתן שמעון בר חיים",
    location: "מכון לב, ירושלים",
    bio: "שורשיו של הרב נתן שמעון בר חיים בעולם החסידות. במשך עשרות שנים עמד בראש בית המדרש במכון לב בירושלים, שם העמיד תלמידי חכמים ששילבו את הלימוד בבית המדרש בעשייה מדעית ומקצועית בישראל.",
    resources: [campusFilm],
  },
};
