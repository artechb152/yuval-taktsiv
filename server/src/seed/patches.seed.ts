import { t } from './helpers';

/**
 * Seeded patch-note history, git-commit style. Versions step by +0.1.
 * New patches are appended as features ship (version = latest + 0.1).
 */
export const patches = [
  {
    version: '0.1',
    order: 1,
    date: '2026-06-10',
    title: t('Initial commit: it lives', 'קומיט ראשוני: זה חי'),
    message: t(
      'feat: bootstrap the whole game. Landing screen, menu buttons, and the eternal question "why is my balance negative already?" Added 8 characters and a dream.',
      'feat: הקמת כל המשחק. מסך פתיחה, כפתורי תפריט, והשאלה הנצחית ״למה אני כבר במינוס?״. נוספו 8 דמויות וחלום.'
    ),
  },
  {
    version: '0.2',
    order: 2,
    date: '2026-06-12',
    title: t('Money now moves (mostly down)', 'הכסף עכשיו זז (בעיקר למטה)'),
    message: t(
      'feat: implemented the event engine and balance math. fix: bird poop incident now correctly costs $10 instead of $10,000. Sorry to the three early testers.',
      'feat: מימוש מנוע האירועים וחשבון היתרה. fix: תקרית צואת הציפור עכשיו עולה כראוי 10$ במקום 10,000$. סליחה לשלושת הבודקים הראשונים.'
    ),
  },
  {
    version: '0.3',
    order: 3,
    date: '2026-06-14',
    title: t('Wall Street, but worse', 'וול סטריט, אבל גרוע יותר'),
    message: t(
      'feat: added 5 investable companies with analyst stats and RNG payouts. LunaMoon Rockets already lost someone their lunch money. Working as intended.',
      'feat: נוספו 5 חברות להשקעה עם נתוני אנליסטים ותשואות אקראיות. LunaMoon Rockets כבר הפסידה למישהו את כסף הצהריים. עובד כמתוכנן.'
    ),
  },
  {
    version: '0.4',
    order: 4,
    date: '2026-06-16',
    title: t('Now in Hebrew (and right-to-left)', 'עכשיו בעברית (ומימין לשמאל)'),
    message: t(
      'feat: full Hebrew translation + RTL layout. feat: settings page with audio sliders and brightness. The bird poop is now bilingual. Progress.',
      'feat: תרגום מלא לעברית + פריסת RTL. feat: עמוד הגדרות עם סליידרים לשמע ובהירות. צואת הציפור עכשיו דו-לשונית. התקדמות.'
    ),
  },
  {
    version: '0.5',
    order: 5,
    date: '2026-06-17',
    title: t('It actually connects now', 'עכשיו זה באמת מתחבר'),
    message: t(
      'fix: fall back to public DNS so the Atlas SRV lookup stops getting refused by loopback resolvers (querySrv ECONNREFUSED, begone). fix: stop the desperate double-shift gig from haunting the teenager — turns out tagging a 15-year-old "low-income" had consequences.',
      'fix: מעבר ל-DNS ציבורי כדי שחיפוש ה-SRV של Atlas יפסיק להידחות על ידי resolver מקומי (querySrv ECONNREFUSED, להתראות). fix: הפסקנו את משמרת הגיג הנואשת מלרדוף את הנער — מסתבר שלתייג בן 15 כ״בעל הכנסה נמוכה״ היו השלכות.'
    ),
  },
  {
    version: '0.6',
    order: 6,
    date: '2026-06-17',
    title: t('The glow-up + actions have consequences', 'השדרוג + לכל בחירה יש מחיר'),
    message: t(
      'feat: total visual overhaul — glassmorphism, floating gradient blobs, the new blue/pink palette, Space Grotesk, and a clean SVG icon set (custom hero icons drop into src/assets/icons, emoji fallback until then). feat: Health/Happiness/Stress meters — skipping medicine now actually costs you, Health hitting zero ends the run, and an end-of-day recap shows the damage. Declining is no longer free.',
      'feat: שיפוץ ויזואלי מלא — גלאסמורפיזם, כתמי גרדיאנט מרחפים, פלטת הכחול/ורוד החדשה, Space Grotesk, וסט אייקוני SVG נקי (אייקונים מותאמים נכנסים ל-src/assets/icons, אימוג׳י כברירת מחדל עד אז). feat: מדי בריאות/אושר/לחץ — דילוג על תרופות עכשיו באמת עולה לך, בריאות באפס מסיימת את המשחק, וסיכום סוף-יום מציג את הנזק. לוותר כבר לא בחינם.'
    ),
  },
  {
    version: '0.7',
    order: 7,
    date: '2026-06-17',
    title: t('Harder, smarter, and finally makes sense', 'קשה יותר, חכם יותר, וסוף סוף הגיוני'),
    message: t(
      'balance: real difficulty. Each day now fires 2-4 small auto-events + ONE big decision. Added recurring fixed bills (rent, weekly groceries, utilities, tuition/daycare/loan) with a Bills Due panel so you see what is coming. fix: stats finally make sense — charity is now -money/+happiness/-stress, not the cursed -health it was. Stress rises from being broke, skipping needs, big bills, and grind. feat: stat feedback (stress saps income, sadness causes impulse buys, low health invites medical bills), stock bets scale to 10/25/50% of your balance, dark cinematic play field with circular gauges, custom scrollbars, animated counters, SFX, and a real escape path for the in-the-red life.',
      'איזון: קושי אמיתי. כל יום מפעיל עכשיו 2-4 אירועים קטנים אוטומטיים + החלטה גדולה אחת. נוספו חשבונות קבועים חוזרים (שכר דירה, מצרכים שבועיים, חשבונות, שכר לימוד/מעון/הלוואה) עם פאנל ״חשבונות לתשלום״ כדי שתראה מה מתקרב. fix: הסטטים סוף סוף הגיוניים — צדקה היא עכשיו -כסף/+אושר/-לחץ, לא ה-בריאות המקוללת של פעם. לחץ עולה מלהיות מרושש, לדלג על צרכים, חשבונות גדולים, וטחינה. feat: משוב סטטים (לחץ מנקז הכנסה, עצב גורם לקניות אימפולסיביות, בריאות נמוכה מזמינה חשבונות רפואיים), הימורי מניות מתכווננים ל-10/25/50% מהיתרה, מסך משחק קולנועי כהה עם מדים עגולים, פסי גלילה מותאמים, מספרים מונפשים, אפקטי קול, ונתיב בריחה אמיתי לחיים שבמינוס.'
    ),
  },
  {
    version: '0.8',
    order: 8,
    date: '2026-06-17',
    title: t('Hebrew-first, dark, and simulation-balanced', 'עברית-תחילה, כהה, ומאוזן בסימולציות'),
    message: t(
      "feat: the whole game is now Hebrew-first (RTL by default) over a swirling animated mesh-gradient landing. feat: cohesive dark theme in a blue/indigo + pink palette across every screen; the play field is now a CHAT — events are bubbles (bad on the left, good on the right) and small events finally show their stat changes (a good dog: +Happiness). feat: save & continue your run, a confirm-on-quit dialog, cinematic fade into the game, custom buttons (icon OR word, never both). balance: expanded to 112 no-repeat events + 10 companies, then ran ~6,400 simulated playthroughs to dial each character to a target loss-rate — the in-the-red life loses ~50% even played perfectly; the teen only sinks if you play terribly.",
      "feat: כל המשחק עכשיו עברית-תחילה (RTL כברירת מחדל) מעל מסך פתיחה עם גרדיאנט-רשת מונפש ומסתחרר. feat: ערכת נושא כהה ואחידה בפלטת כחול/אינדיגו + ורוד בכל מסך; שדה המשחק הוא עכשיו צ'אט — אירועים הם בועות (רע משמאל, טוב מימין) ואירועים קטנים סוף סוף מציגים את שינוי הסטטים (כלב טוב: +אושר). feat: שמירה והמשך משחק, דיאלוג אישור ביציאה, מעבר קולנועי לתוך המשחק, כפתורים נקיים (אייקון או מילה, לא שניהם). איזון: הורחב ל-112 אירועים ללא חזרות + 10 חברות, ואז הורצו כ-6,400 סימולציות כדי לכוונן כל דמות לאחוז הפסד יעד — החיים שבמינוס מפסידים ~50% גם במשחק מושלם; הנער שוקע רק אם משחקים גרוע."
    ),
  },
  {
    version: '0.9',
    order: 9,
    date: '2026-06-17',
    title: t('Polish pass: calmer background, cleaner RTL, weightier stakes', 'ליטוש: רקע רגוע יותר, RTL נקי, סיכון כבד יותר'),
    message: t(
      "fix: calmer background (two gentle drifting blobs instead of a cluttered field). fix: RTL polish — the Back button is pinned to the corner so it stops overlapping the rail, minus signs and money now read correctly in Hebrew, and small events are centered instead of sprayed to the sides. feat: picking a major option now shows the exact charge immediately (not just in the day recap), and hovering a stat explains what it does and why it matters. balance: stats now swing harder and major decisions hit ~30% bigger, then re-simulated to keep each character near its target loss-rate.",
      "fix: רקע רגוע יותר (שני כתמים מרחפים עדינים במקום שדה עמוס). fix: ליטוש RTL — כפתור החזרה מוצמד לפינה כדי שלא יתנגש בסרגל, סימני מינוס וכסף נקראים עכשיו נכון בעברית, ואירועים קטנים ממורכזים במקום מפוזרים לצדדים. feat: בחירת אופציה באירוע גדול מציגה עכשיו את החיוב המדויק מיד (לא רק בסיכום היום), וריחוף מעל סטט מסביר מה הוא עושה ולמה הוא חשוב. איזון: הסטטים זזים חזק יותר וההחלטות הגדולות מכות בערך 30% חזק יותר, ואז הורץ מחדש כדי לשמור כל דמות קרוב לאחוז ההפסד היעד."
    ),
  },
];
