import {
  rabbiSchema,
  type Edition as KitEdition,
  type Resource,
} from "@rabbi-kit/react";

export interface Edition extends KitEdition {
  bioHref: string;
  chapters: { title: string; pages: [string, string] }[];
  campusFilm: Resource;
}

export const edition: Edition = {
  searchPlaceholder: "נושא, מסכת או שם מאמר",
  theme: "study",
  features: ["balak"],
  chapters: [
    { title: "בבא בתרא", pages: ["synagogue", "protection"] },
    { title: "סנהדרין ופסחים", pages: ["sanhedrin", "kiddush"] },
    { title: "ימים נוראים", pages: ["rosh-hashanah", "confession"] },
    { title: "חנוכה", pages: ["eighth-candle", "hanukkah-5787"] },
  ],
  campusFilm: {
    id: "campus",
    title: "בית המדרש במכון לב",
    format: "watch",
    href: "https://www.youtube.com/watch?v=5_2G7LjbjgM",
    source: "המרכז האקדמי לב",
  },
  reflection: {
    sourceLabel: "על פי סקירת הרב יואל קטן לספר ״הגיון לבב״ ↗",
    reference: "פרשת בלק, במדבר כ״ג, כ״א",
    text: "״לֹא הִבִּיט אָוֶן בְּיַעֲקֹב״. רש״י מפרש שהקב״ה אינו מדקדק בחטאיהם של ישראל. אם כך, שואל הרב בר חיים, מה שבח יש כאן לישראל? בלעם, שכל דרכו לחפש במה לקטרג, נאלץ להודות שהקב״ה בחר להביט בישראל כאב רחמן המביט בבנו.",
  },
  book: "הגיון לבב",
  bioHref:
    "https://www.machonso.org/hamaayan/?gilayon=38&id=1169#:~:text=מאורות%20נתן",
  rabbi: rabbiSchema.parse({
    id: "barhaim",
    name: "הרב נתן שמעון בר חיים",
    location: "מכון לב, ירושלים",
    bio: "שורשיו של הרב נתן שמעון בר חיים בעולם החסידות. במשך עשרות שנים עמד בראש בית המדרש במכון לב בירושלים, שם העמיד תלמידי חכמים ששילבו את הלימוד בבית המדרש בעשייה מדעית ומקצועית בישראל. את עיוניו בפרשות השבוע ובמועדים כינס בספרי ״הגיון לבב״ ואת חידושיו בגמרא ובהלכה בספר ״מאורות נתן״.",
    resources: [
      {
        id: "balak",
        title: "מה ראה בלעם בישראל?",
        format: "read",
        href: "https://www.inn.co.il/news/301529",
        source: "הגיון לבב • סקירת הרב יואל קטן",
        keywords: "פרשת השבוע בלק הגיון לבב במדבר ערוץ שבע",
      },
      {
        id: "hanukkah-5787",
        reference: "פתח תקווה, כסלו תשפ״ז",
        title: "שיחה לחנוכה בכנס בוגרי מכון לב",
        format: "watch",
        href: "https://www.youtube.com/watch?v=uLP0ruyX1xQ",
        source: "יוטיוב",
        keywords: "מועדים פתח תקווה כסלו תשפ״ז",
      },
      {
        id: "confession",
        reference: "תשרי תשפ״ז",
        title: "הווידוי וי״ג מידות ביום הכיפורים",
        format: "watch",
        href: "https://www.youtube.com/watch?v=7auYaKA_6FA",
        source: "יוטיוב",
        keywords: "תשובה וידוי רחמים ימים נוראים תשרי תשפ״ז",
      },
      {
        id: "rosh-hashanah",
        reference: "אלול תשפ״ג",
        title: "שיחה לקראת ראש השנה",
        format: "watch",
        href: "https://www.youtube.com/watch?v=DOSW2oXg2j8",
        source: "יוטיוב",
        keywords: "ימים נוראים אלול תשפ״ג",
      },
      {
        id: "eighth-candle",
        reference: "כנס הבוגרים, תשפ״ג",
        title: "נר שמיני של חנוכה",
        format: "watch",
        href: "https://www.youtube.com/watch?v=Q05a23oI7YY",
        source: "יוטיוב",
        keywords: "מועדים פתח תקווה בוגרי מכון לב תשפ״ג",
      },
      {
        id: "kiddush",
        reference: "פסחים ק׳–ק״א",
        question: "קידש בביתו ועבר לחדר אחר לאכול. האם עליו לחזור ולקדש?",
        context: "קובץ חידושי תורה ב׳, תשמ״ט",
        title: "בירורי הלכה בענייני קידוש",
        format: "read",
        href: "https://asif.co.il/wpfb-file/ברורי-הלכה-בעניני-קדוש/",
        source: "אסיף",
        keywords: "שבת פסחים קידוש במקום סעודה תשמ״ט",
      },
      {
        id: "synagogue",
        reference: "בבא בתרא ג׳ ע״ב",
        question:
          "בית הכנסת הישן צר מלהכיל את המתפללים. האם אפשר לסתור אותו קודם שבנו את החדש?",
        context: "קובץ חידושי תורה ג׳, תשנ״ב",
        title: "סתירת ובניין בית כנסת",
        format: "read",
        href: "https://asif.co.il/wpfb-file/סתירת-ובנין-בית-כנסת/",
        source: "אסיף",
        keywords: "גמרא בבא בתרא הלכה תשנ״ב",
      },
      {
        id: "protection",
        reference: "בבא בתרא ז׳ ע״ב",
        question:
          "כשבני העיר גובים כסף לבניית החומה, האם גם תלמידי החכמים צריכים להשתתף בהוצאות?",
        context: "קובץ חידושי תורה ד׳, תשס״ג",
        title: "רבנן אינן זקוקים לשמירה – האמנם וכיצד?",
        format: "read",
        href: "https://asif.co.il/wpfb-file/רבנן-אינן-זקוקים-לשמירה-האמנם-וכיצד/",
        source: "אסיף",
        keywords: "בבא בתרא תלמידי חכמים נטירותא תשס״ג",
      },
      {
        id: "sanhedrin",
        reference: "סנהדרין ע״ח ע״א",
        question:
          "אמדו את הנפגע למיתה, הוטב מצבו ולבסוף מת. על פי איזה אומדן דנים את המכה?",
        context: "קובץ חידושי תורה א׳, תשמ״ד",
        title: "בסוגיית ״דאמדוהו למיתה״",
        format: "read",
        href: "https://asif.co.il/wpfb-file/בסוגיא-דאמדוהו-למיתה/",
        source: "אסיף",
        keywords: "סנהדרין גמרא אומדן תשמ״ד",
      },
    ],
  }),
};
