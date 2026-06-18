import type { LocalizedText } from '../types';

/** All UI (chrome) strings. Game content is localized separately from the DB. */
export const strings = {
  // --- Landing ---
  gameTitle: { en: 'Budget Manager', he: 'מנהל התקציב' },
  gameSubtitle: { en: 'Simulator', he: 'סימולטור' },
  tagline: {
    en: 'Survive the month. One bad decision at a time.',
    he: 'לשרוד את החודש. החלטה גרועה אחת בכל פעם.',
  },
  play: { en: 'Play', he: 'שחק' },
  continueGame: { en: 'Continue', he: 'המשך משחק' },
  settings: { en: 'Settings', he: 'הגדרות' },
  credits: { en: 'Credits', he: 'קרדיטים' },
  recentPatches: { en: 'Recent Patches', he: 'עדכונים אחרונים' },
  back: { en: 'Back', he: 'חזרה' },
  backToMenu: { en: '← Back to Menu', he: '→ חזרה לתפריט' },

  // --- Settings ---
  settingsTitle: { en: 'Settings', he: 'הגדרות' },
  audio: { en: 'Audio', he: 'שמע' },
  masterVolume: { en: 'Master Volume', he: 'עוצמה ראשית' },
  musicVolume: { en: 'Music Volume', he: 'עוצמת מוזיקה' },
  sfxVolume: { en: 'SFX Volume', he: 'עוצמת אפקטים' },
  muteAll: { en: 'Mute All', he: 'השתק הכל' },
  display: { en: 'Display', he: 'תצוגה' },
  brightness: { en: 'Brightness', he: 'בהירות' },
  language: { en: 'Language', he: 'שפה' },
  english: { en: 'English', he: 'אנגלית' },
  hebrew: { en: 'Hebrew', he: 'עברית' },
  settingsSaved: { en: 'Settings save automatically.', he: 'ההגדרות נשמרות אוטומטית.' },

  // --- Credits ---
  creditsTitle: { en: 'Credits', he: 'קרדיטים' },

  // --- Patches ---
  patchesTitle: { en: 'Recent Patches', he: 'עדכונים אחרונים' },
  version: { en: 'version', he: 'גרסה' },

  // --- Character Select ---
  chooseCharacter: { en: 'Choose Your Character', he: 'בחר את הדמות שלך' },
  chooseSubtitle: {
    en: 'Each life has its own income, needs, and struggles. Pick your pain.',
    he: 'לכל חיים יש הכנסה, צרכים ומאבקים משלהם. בחר את הכאב שלך.',
  },
  difficulty: { en: 'Difficulty', he: 'רמת קושי' },
  startingBalance: { en: 'Starting Balance', he: 'יתרת פתיחה' },
  income: { en: 'Income', he: 'הכנסה' },
  recommendedForBeginner: { en: 'Good for beginners', he: 'מתאים למתחילים' },
  recommendedForExperienced: { en: 'For experienced players', he: 'לשחקנים מנוסים' },
  specialNeeds: { en: 'Special Needs', he: 'צרכים מיוחדים' },
  specialChallenges: { en: 'Special Challenges', he: 'אתגרים מיוחדים' },
  moreInfo: { en: 'ℹ More info', he: 'ℹ עוד מידע' },
  selectThisCharacter: { en: 'Play as this character', he: 'שחק בדמות הזו' },

  // --- Stats ---
  statHealth: { en: 'Health', he: 'בריאות' },
  statHappiness: { en: 'Happiness', he: 'אושר' },
  statStress: { en: 'Stress', he: 'לחץ' },
  hintHealth: {
    en: 'Your physical condition. Skipping meds, doctors or proper food drains it. If Health hits 0 you collapse and the run is over — money is not everything.',
    he: 'המצב הגופני שלך. דילוג על תרופות, רופאים או אוכל ראוי מנקז אותה. אם הבריאות מגיעה ל-0 אתה קורס והמשחק נגמר — כסף זה לא הכל.',
  },
  hintHappiness: {
    en: 'Your morale. Treating yourself and fun raise it; constant penny-pinching lowers it. If Happiness bottoms out you start impulse-spending on comfort.',
    he: 'מצב הרוח שלך. פינוקים וכיף מעלים אותו; קמצנות מתמדת מורידה. אם האושר מגיע לתחתית אתה מתחיל לבזבז על נחמה באימפולסיביות.',
  },
  hintStress: {
    en: 'Your mental load (high = bad). Bills, being broke and grinding raise it; rest and fun lower it. High Stress shrinks your take-home income.',
    he: 'העומס הנפשי שלך (גבוה = רע). חשבונות, להיות מרושש וטחינה מעלים אותו; מנוחה וכיף מורידים. לחץ גבוה מקטין את ההכנסה נטו שלך.',
  },
  recapTitle: { en: "Day's tally", he: 'סיכום היום' },
  startingCondition: { en: 'Starting condition', he: 'מצב התחלתי' },
  penaltyBurnout: {
    en: 'Burnout! Stress maxed out — you crash hard and an unplanned cost piles on',
    he: 'שחיקה! הלחץ הגיע למקסימום — אתה קורס והוצאה לא צפויה מצטרפת',
  },
  penaltyMisery: {
    en: 'Rock bottom — you splurge on comfort just to feel something',
    he: 'תחתית — אתה מבזבז על נחמה רק כדי להרגיש משהו',
  },

  // --- Play Field ---
  day: { en: 'Day', he: 'יום' },
  balance: { en: 'Balance', he: 'יתרה' },
  startDay: { en: 'Start Day', he: 'התחל יום' },
  nextDay: { en: 'Next Day', he: 'היום הבא' },
  finishMonth: { en: 'Finish the Month', he: 'לסיים את החודש' },
  goal: { en: 'Goal: survive past day 29 in the black', he: 'מטרה: לשרוד מעבר ליום 29 בלי מינוס' },
  yourTurn: { en: 'What do you do?', he: 'מה אתה עושה?' },
  pressStart: {
    en: 'Press "Start Day" to begin your month.',
    he: 'לחץ ״התחל יום״ כדי להתחיל את החודש שלך.',
  },
  viewCompanyStats: { en: '📊 View company stats', he: '📊 הצג נתוני חברה' },
  quitToMenu: { en: 'Quit to menu', he: 'יציאה לתפריט' },

  // --- Back / save confirm dialog ---
  leaveTitle: { en: 'Leave the game?', he: 'לצאת מהמשחק?' },
  leaveBody: {
    en: 'Your run is in progress. You can save it and continue later from the main menu.',
    he: 'המשחק שלך באמצע. אפשר לשמור אותו ולהמשיך מאוחר יותר מהתפריט הראשי.',
  },
  saveAndExit: { en: 'Save and exit to menu', he: 'לשמור ולצאת לתפריט' },
  quitNoSave: { en: 'Quit without saving', he: 'לצאת בלי לשמור' },
  cancel: { en: 'Cancel', he: 'ביטול' },

  // --- Company popup ---
  analystConfidence: { en: 'Analyst confidence', he: 'ביטחון אנליסטים' },
  sector: { en: 'Sector', he: 'תחום' },
  potentialUpside: { en: 'Potential upside', he: 'רווח פוטנציאלי' },
  potentialDownside: { en: 'Potential downside', he: 'הפסד פוטנציאלי' },
  volatility: { en: 'Volatility', he: 'תנודתיות' },
  rating: { en: 'Analyst rating', he: 'דירוג אנליסטים' },
  closePopup: { en: 'Close', he: 'סגור' },

  // --- Income / system feed lines ---
  incomeArrived: { en: 'Payday! Your income landed', he: 'יום משכורת! ההכנסה נכנסה' },
  overdraftBite: { en: 'The bank charges an overdraft fee', he: 'הבנק גובה עמלת מינוס' },
  stressTax: { en: 'reduced by stress', he: 'מצומצם בגלל לחץ' },
  billDue: { en: 'bill', he: 'חשבון' },
  impulseSpend: {
    en: 'Feeling low, you impulse-buy some comfort',
    he: 'במצב רוח ירוד, אתה קונה קצת נחמה',
  },
  medicalScare: {
    en: 'Your run-down body bites back — a medical bill',
    he: 'הגוף השחוק שלך נוקם — חשבון רפואי',
  },

  // --- Bills panel ---
  billsDue: { en: 'Bills Due', he: 'חשבונות לתשלום' },
  dueToday: { en: 'today', he: 'היום' },
  dueInDays: { en: 'in {n}d', he: 'בעוד {n}י' },
  noBills: { en: 'No upcoming bills', he: 'אין חשבונות קרובים' },

  // --- Investment results ---
  investWon: { en: 'The bet paid off!', he: 'ההימור השתלם!' },
  investLost: { en: 'The investment tanked.', he: 'ההשקעה צללה.' },

  // --- Results screen ---
  youWin: { en: 'You Survived!', he: 'שרדת!' },
  youLose: { en: 'Bankrupt.', he: 'פשיטת רגל.' },
  youCollapsed: { en: 'Health Collapse', he: 'קריסה בריאותית' },
  finalBalance: { en: 'Final Balance', he: 'יתרה סופית' },
  daysSurvived: { en: 'Days Survived', he: 'ימים ששרדת' },
  finalScore: { en: 'Score', he: 'ניקוד' },
  winBlurb: {
    en: 'You made it through the month with money to spare — and your sanity intact. Budgeting legend.',
    he: 'עברת את החודש עם כסף לעודף — והשפיות שלך נשמרה. אגדת תקצוב.',
  },
  loseBlurb: {
    en: 'The month broke you. The overdraft gods are pleased. Try again?',
    he: 'החודש שבר אותך. אלי המינוס מרוצים. לנסות שוב?',
  },
  collapseBlurb: {
    en: "Your health hit zero — you're hospitalized and the run ends. Money isn't everything; you can't spend it from a hospital bed.",
    he: 'הבריאות שלך הגיעה לאפס — אתה מאושפז והמשחק נגמר. כסף זה לא הכל; אי אפשר לבזבז אותו ממיטת בית חולים.',
  },
  playAgain: { en: 'Play Again', he: 'שחק שוב' },
  mainMenu: { en: 'Main Menu', he: 'תפריט ראשי' },

  // --- Loading / errors ---
  loading: { en: 'Loading…', he: 'טוען…' },
  connectionError: {
    en: 'Could not reach the server. Is it running, and is your Atlas connection string set in server/.env?',
    he: 'לא ניתן להגיע לשרת. האם הוא רץ, והאם מחרוזת החיבור ל-Atlas מוגדרת ב-server/.env?',
  },
  retry: { en: 'Retry', he: 'נסה שוב' },
} satisfies Record<string, LocalizedText>;

export type StringKey = keyof typeof strings;
