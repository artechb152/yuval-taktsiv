import { t } from './helpers';

/**
 * The eight playable characters. Difficulty 1 (easiest) → 5 (brutal).
 * Numbers are tuned around surviving a 30-day month: startingBalance + income
 * vs. the steady drip of events. `tags` gate character-specific event lines;
 * `expenseModifiers` scale shared expense events (e.g. groceries) per character.
 */
export const profiles = [
  {
    key: 'teenager-pocket-money',
    emoji: '🧒',
    name: t('Teen on Pocket Money', 'נער עם דמי כיס'),
    difficulty: { level: 1, label: t('Easy', 'קל') },
    recommendedFor: 'beginner',
    startingBalance: 520,
    income: {
      amount: 85,
      cadence: 'weekly',
      payDay: 1,
      label: t('Weekly allowance from parents', 'דמי כיס שבועיים מההורים'),
    },
    shortDescription: t(
      'Tiny budget, tiny problems. Mom and Dad are the ultimate safety net.',
      'תקציב קטן, בעיות קטנות. אמא ואבא הם רשת הביטחון האולטימטיבית.'
    ),
    longDescription: t(
      "You are 15 and gloriously broke, but in the way that doesn't matter much. Your biggest expenses are snacks, mobile game skins, and the occasional impulse purchase you'll regret in twelve minutes. Income is small but reliable, and if you truly mess up, a parent will probably bail you out (with a lecture). This is the gentlest way to learn the ropes: low stakes, forgiving math, and lots of room to make goofy mistakes. The real challenge is resisting the urge to blow it all on something shiny the second you have it.",
      'אתה בן 15 ומרושש בגדול, אבל בצורה שלא ממש משנה. ההוצאות הכי גדולות שלך הן חטיפים, סקינים במשחקי מובייל, וקנייה אימפולסיבית מדי פעם שתתחרט עליה תוך שתים-עשרה דקות. ההכנסה קטנה אבל אמינה, ואם תפשל באמת — סביר שהורה יחלץ אותך (עם הרצאה). זו הדרך הכי עדינה ללמוד את הקטע: סיכון נמוך, חשבון סלחני, והרבה מקום לטעויות מצחיקות. האתגר האמיתי הוא לעמוד בפיתוי לבזבז הכל על משהו נוצץ בשנייה שיש לך אותו.'
    ),
    specialNeeds: [
      t('Constant snack supply', 'אספקת חטיפים קבועה'),
      t('Pocket money for the weekend', 'דמי כיס לסופ״ש'),
    ],
    specialChallenges: [
      t('Impulse spending on nonsense', 'בזבוז אימפולסיבי על שטויות'),
      t('Peer pressure to keep up with friends', 'לחץ חברתי להתיישר עם החברים'),
    ],
    expenseModifiers: { groceries: 0.3, rent: 0, transport: 0.4, fun: 1.2 },
    startStats: { health: 90, happiness: 85, stress: 10 },
    statDrift: { health: 0, happiness: 0, stress: 1 },
    eventCostScale: 0.33,
    bills: [
      { key: 'snacks', label: t('Snacks & stuff', 'חטיפים ודברים'), amount: 22, kind: 'weekly', dueDay: 1, interval: 7, category: '' },
      { key: 'phone', label: t('Phone plan', 'חבילת סלולר'), amount: 15, kind: 'monthly', dueDay: 5, interval: 0, category: '' },
    ],
    tags: ['teen', 'low-income', 'parents-safety-net', 'low-stakes'],
    order: 1,
  },
  {
    key: 'freelancer',
    emoji: '💻',
    name: t('The Freelancer', 'הפרילנסר'),
    difficulty: { level: 2, label: t('Relaxed', 'נינוח') },
    recommendedFor: 'beginner',
    startingBalance: 1500,
    income: {
      amount: 4200,
      cadence: 'monthly',
      payDay: 3,
      label: t('Client invoices (paid early in the month)', 'חשבוניות מלקוחות (משולמות בתחילת החודש)'),
    },
    shortDescription: t(
      'Healthy income and no boss. Just watch out for clients who "pay next week."',
      'הכנסה בריאה ואין בוס. רק תיזהר מלקוחות ש״משלמים שבוע הבא״.'
    ),
    longDescription: t(
      'You work from a laptop, a good chair, and an unhealthy amount of coffee. The money is genuinely good when it arrives — the catch is that "when" is doing a lot of heavy lifting. You have flexibility most people dream about, a comfortable cushion, and the freedom to say no to bad gigs. Your difficulty is low because you simply earn more than you burn most months. The traps are lifestyle creep (every win feels like a reason to celebrate) and the occasional client who ghosts an invoice. Play loose, but keep a little dry powder for the slow weeks.',
      'אתה עובד מלפטופ, כיסא טוב וכמות לא בריאה של קפה. הכסף באמת טוב כשהוא מגיע — הקאץ׳ הוא שה״כש״ עושה פה הרבה עבודה. יש לך גמישות שרוב האנשים חולמים עליה, כרית נוחה, והחופש להגיד לא לעבודות גרועות. הרמה נמוכה כי אתה פשוט מרוויח יותר ממה שאתה שורף ברוב החודשים. המלכודות הן זחילת אורח-חיים (כל הצלחה מרגישה כמו סיבה לחגוג) והלקוח המזדמן שנעלם עם חשבונית. שחק רגוע, אבל תשמור קצת רזרבה לשבועות החלשים.'
    ),
    specialNeeds: [
      t('Reliable internet and coffee', 'אינטרנט וקפה אמינים'),
      t('A buffer for late-paying clients', 'כרית ביטחון ללקוחות שמשלמים באיחור'),
    ],
    specialChallenges: [
      t('Irregular cash flow', 'תזרים מזומנים לא סדיר'),
      t('Lifestyle creep after good months', 'זחילת אורח-חיים אחרי חודשים טובים'),
    ],
    expenseModifiers: { groceries: 0.9, rent: 1.1, transport: 0.6, fun: 1.1, tools: 1.4 },
    startStats: { health: 80, happiness: 75, stress: 25 },
    statDrift: { health: 0, happiness: -1, stress: 1 },
    eventCostScale: 1.4,
    bills: [
      { key: 'rent', label: t('Rent', 'שכר דירה'), amount: 1300, kind: 'monthly', dueDay: 1, interval: 0, category: '' },
      { key: 'groceries', label: t('Groceries', 'מצרכים'), amount: 130, kind: 'weekly', dueDay: 2, interval: 7, category: '' },
      { key: 'utilities', label: t('Utilities & phone', 'חשבונות וטלפון'), amount: 110, kind: 'utilities', dueDay: 6, interval: 12, category: '' },
      { key: 'tools', label: t('Software & tools', 'תוכנה וכלים'), amount: 90, kind: 'monthly', dueDay: 8, interval: 0, category: '' },
    ],
    tags: ['freelancer', 'gig', 'variable-income', 'self-employed'],
    order: 2,
  },
  {
    key: 'saving-for-trip',
    emoji: '🎒',
    name: t('Saving for a Trip', 'חוסך לטיול'),
    difficulty: { level: 3, label: t('Moderate', 'בינוני') },
    recommendedFor: 'beginner',
    startingBalance: 1200,
    income: {
      amount: 3200,
      cadence: 'monthly',
      payDay: 1,
      label: t('Steady salary', 'משכורת קבועה'),
    },
    shortDescription: t(
      'Every dollar saved is a dollar closer to the airport. Temptation is everywhere.',
      'כל שקל שנחסך הוא שקל קרוב יותר לשדה התעופה. הפיתוי נמצא בכל מקום.'
    ),
    longDescription: t(
      "You have a normal job and one beautiful obsession: the big trip. Backpack across Asia, a road trip through Europe, somewhere with better weather and worse decisions. Your income is fine, but you're trying to do something hard — save aggressively while life keeps dangling shiny distractions in front of you. Every 'treat yourself' is a tiny betrayal of future-you sipping a drink on a beach. The difficulty is moderate because the math works if you're disciplined, but the game will tempt you constantly with weekend getaways, gadgets, and 'it's basically practice for the trip' purchases.",
      'יש לך עבודה רגילה ואובססיה אחת יפה: הטיול הגדול. תרמיל ברחבי אסיה, רוד-טריפ באירופה, איפשהו עם מזג אוויר טוב יותר והחלטות גרועות יותר. ההכנסה שלך בסדר, אבל אתה מנסה לעשות משהו קשה — לחסוך באגרסיביות בזמן שהחיים כל הזמן מנדנדים לך הסחות נוצצות. כל ״תפנק את עצמך״ הוא בגידה קטנה ב-אתה-העתידי שלוגם משקה על חוף. הרמה בינונית כי החשבון מסתדר אם אתה ממושמע, אבל המשחק יפתה אותך כל הזמן עם חופשות סופ״ש, גאדג׳טים, וקניות ש״זה בעצם אימון לטיול״.'
    ),
    specialNeeds: [
      t('A growing travel fund', 'קרן נסיעות שגדלה'),
      t('Discipline against impulse trips', 'משמעת מול טיולים אימפולסיביים'),
    ],
    specialChallenges: [
      t('Constant temptation to dip into savings', 'פיתוי מתמיד לגעת בחיסכון'),
      t('FOMO on every weekend deal', 'פחד-החמצה על כל דיל סופ״ש'),
    ],
    expenseModifiers: { groceries: 0.8, rent: 1, transport: 0.9, fun: 1.3, travel: 1.5 },
    startStats: { health: 78, happiness: 72, stress: 30 },
    statDrift: { health: 0, happiness: -1, stress: 1 },
    eventCostScale: 0.82,
    bills: [
      { key: 'rent', label: t('Rent', 'שכר דירה'), amount: 1050, kind: 'monthly', dueDay: 1, interval: 0, category: '' },
      { key: 'groceries', label: t('Groceries', 'מצרכים'), amount: 105, kind: 'weekly', dueDay: 3, interval: 7, category: '' },
      { key: 'utilities', label: t('Utilities & phone', 'חשבונות וטלפון'), amount: 95, kind: 'utilities', dueDay: 5, interval: 11, category: '' },
      { key: 'phone', label: t('Phone plan', 'חבילת סלולר'), amount: 45, kind: 'monthly', dueDay: 7, interval: 0, category: '' },
    ],
    tags: ['saver', 'goal-oriented', 'young-adult'],
    order: 3,
  },
  {
    key: 'intern',
    emoji: '☕',
    name: t('The Intern', 'המתמחה'),
    difficulty: { level: 3, label: t('Moderate', 'בינוני') },
    recommendedFor: 'beginner',
    startingBalance: 800,
    income: {
      amount: 2600,
      cadence: 'monthly',
      payDay: 5,
      label: t('Modest internship stipend', 'מלגת התמחות צנועה'),
    },
    shortDescription: t(
      'Underpaid, overcaffeinated, and trying to look the part on a tiny budget.',
      'משולם בחסר, מתודלק בקפאין, ומנסה להיראות חלק מהעניין בתקציב זעיר.'
    ),
    longDescription: t(
      "You landed the internship of your (resume's) dreams. The bad news: it pays like a hobby. You're surviving on a stipend, trying to dress the part, show up early, and not flinch when colleagues casually suggest a $40 lunch. Income is low but predictable. Your challenge is the social cost of climbing the ladder — networking dinners, 'team' outings, and the pressure to keep up appearances while your bank account quietly weeps. Survive the month and you're building career capital; just don't let coffee runs and Uber rides drain you dry before payday.",
      'נחתת בהתמחות של החלומות (של קורות החיים שלך). החדשות הרעות: זה משלם כמו תחביב. אתה שורד על מלגה, מנסה להתלבש בהתאם, להגיע מוקדם, ולא להניד עפעף כשעמיתים מציעים בדרך אגב צהריים ב-40 שקל. ההכנסה נמוכה אבל צפויה. האתגר שלך הוא המחיר החברתי של הטיפוס במעלה הסולם — ארוחות נטוורקינג, יציאות ״צוות״, והלחץ לשמור על מראית עין בזמן שחשבון הבנק שלך בוכה בשקט. תשרוד את החודש ואתה בונה הון קריירה; רק אל תיתן לקפה ולנסיעות מונית לרוקן אותך עד היובש לפני המשכורת.'
    ),
    specialNeeds: [
      t('Business-casual wardrobe on a budget', 'מלתחה עסקית-יומיומית בתקציב'),
      t('Caffeine to survive the day', 'קפאין כדי לשרוד את היום'),
    ],
    specialChallenges: [
      t('Networking and social costs', 'עלויות נטוורקינג וחברה'),
      t('Pressure to spend to fit in', 'לחץ לבזבז כדי להשתלב'),
    ],
    expenseModifiers: { groceries: 0.8, rent: 0.95, transport: 1.1, fun: 1, wardrobe: 1.3 },
    startStats: { health: 75, happiness: 68, stress: 35 },
    statDrift: { health: 0, happiness: -1, stress: 2 },
    eventCostScale: 0.68,
    bills: [
      { key: 'rent', label: t('Rent', 'שכר דירה'), amount: 980, kind: 'monthly', dueDay: 1, interval: 0, category: '' },
      { key: 'groceries', label: t('Groceries', 'מצרכים'), amount: 95, kind: 'weekly', dueDay: 2, interval: 7, category: '' },
      { key: 'utilities', label: t('Utilities & phone', 'חשבונות וטלפון'), amount: 85, kind: 'utilities', dueDay: 6, interval: 12, category: '' },
      { key: 'transit', label: t('Commute pass', 'כרטיסיית נסיעות'), amount: 120, kind: 'monthly', dueDay: 4, interval: 0, category: '' },
    ],
    tags: ['intern', 'low-income', 'young-adult', 'career'],
    order: 4,
  },
  {
    key: 'student',
    emoji: '🎓',
    name: t('The Student', 'הסטודנט'),
    difficulty: { level: 4, label: t('Hard', 'קשה') },
    recommendedFor: 'experienced',
    startingBalance: 600,
    income: {
      amount: 2050,
      cadence: 'monthly',
      payDay: 8,
      label: t('Part-time job between lectures', 'עבודה חלקית בין הרצאות'),
    },
    shortDescription: t(
      'Tuition, textbooks, and instant noodles. Every shekel is spoken for.',
      'שכר לימוד, ספרי לימוד ואטריות אינסטנט. לכל שקל יש כבר יעד.'
    ),
    longDescription: t(
      "Welcome to the ramen years. You're juggling lectures, a part-time job that schedules you at the worst possible hours, and a tuition bill that lurks like a horror-movie villain. Your income is low, your expenses are sneaky (lab fees! printing! a textbook that costs more than your rent!), and your social life runs entirely on cheap beer and free pizza at campus events. This is a hard character: thin margins, a big predictable tuition hit, and constant little academic costs. Budget like your GPA depends on it — because your sanity does.",
      'ברוך הבא לשנות הראמן. אתה מלהטט בין הרצאות, עבודה חלקית שמשבצת אותך בשעות הכי גרועות, וחשבון שכר לימוד שאורב כמו נבל בסרט אימה. ההכנסה שלך נמוכה, ההוצאות ערמומיות (אגרות מעבדה! הדפסות! ספר לימוד שעולה יותר מהשכירות שלך!), וחיי החברה שלך רצים כולם על בירה זולה ופיצה חינם באירועי קמפוס. זו דמות קשה: מרווחים דקים, מכת שכר-לימוד גדולה וצפויה, והמון עלויות אקדמיות קטנות. תנהל תקציב כאילו הממוצע שלך תלוי בזה — כי השפיות שלך תלויה.'
    ),
    specialNeeds: [
      t('Tuition and textbooks', 'שכר לימוד וספרי לימוד'),
      t('Cheap, filling food', 'אוכל זול ומשביע'),
    ],
    specialChallenges: [
      t('Large tuition payment looms', 'תשלום שכר לימוד גדול מתקרב'),
      t('Unpredictable part-time hours', 'שעות עבודה חלקית בלתי צפויות'),
    ],
    expenseModifiers: { groceries: 0.6, rent: 0.85, transport: 0.7, fun: 0.9, tuition: 1.5 },
    startStats: { health: 70, happiness: 65, stress: 45 },
    statDrift: { health: -1, happiness: -1, stress: 2 },
    eventCostScale: 0.24,
    bills: [
      { key: 'rent', label: t('Rent (shared flat)', 'שכר דירה (דירה משותפת)'), amount: 820, kind: 'monthly', dueDay: 1, interval: 0, category: '' },
      { key: 'groceries', label: t('Groceries', 'מצרכים'), amount: 80, kind: 'weekly', dueDay: 3, interval: 7, category: '' },
      { key: 'utilities', label: t('Utilities & phone', 'חשבונות וטלפון'), amount: 70, kind: 'utilities', dueDay: 7, interval: 12, category: '' },
      { key: 'tuition', label: t('Tuition installment', 'תשלום שכר לימוד'), amount: 430, kind: 'oneoff', dueDay: 15, interval: 0, category: 'tuition' },
    ],
    tags: ['student', 'low-income', 'young-adult', 'tuition'],
    order: 5,
  },
  {
    key: 'young-family-4',
    emoji: '👨‍👩‍👧‍👦',
    name: t('Young Family of 4', 'משפחה צעירה בת 4'),
    difficulty: { level: 4, label: t('Hard', 'קשה') },
    recommendedFor: 'experienced',
    startingBalance: 2500,
    income: {
      amount: 6800,
      cadence: 'monthly',
      payDay: 1,
      label: t('Two combined paychecks', 'שתי משכורות מאוחדות'),
    },
    shortDescription: t(
      'Two adults, two kids, and a grocery bill that defies physics.',
      'שני מבוגרים, שני ילדים, וחשבון סופר שמנוגד לחוקי הפיזיקה.'
    ),
    longDescription: t(
      "Two paychecks sounds great until you meet the two tiny humans who eat money for breakfast (and lunch, and a second lunch). Daycare, diapers, shoes that fit for exactly nine days, surprise school trips, the dentist, the other dentist — your expenses are large and lumpy and impossible to fully predict. Income is decent, but groceries cost roughly double a single person's and emergencies always involve a child. This is a hard character built around big recurring costs and a low tolerance for bad luck. One sick kid and a broken washing machine in the same week can sink you. Plan ahead and pray for boring days.",
      'שתי משכורות נשמע מעולה עד שאתה פוגש את שני בני-האדם הקטנים שאוכלים כסף לארוחת בוקר (וצהריים, וצהריים שניים). מעון, חיתולים, נעליים שמתאימות בדיוק תשעה ימים, טיולים מפתיעים מבית הספר, רופא השיניים, רופא השיניים האחר — ההוצאות שלך גדולות, גושיות ובלתי אפשריות לחיזוי מלא. ההכנסה סבירה, אבל הקניות עולות בערך פי שניים מאדם בודד, וחירום תמיד מערב ילד. זו דמות קשה שבנויה סביב עלויות חוזרות גדולות וסיבולת נמוכה למזל רע. ילד חולה ומכונת כביסה שבורה באותו שבוע יכולים להטביע אותך. תכנן מראש והתפלל לימים משעממים.'
    ),
    specialNeeds: [
      t('Daycare and childcare', 'מעון וטיפול בילדים'),
      t('Double-size groceries', 'קניות בגודל כפול'),
    ],
    specialChallenges: [
      t('Unpredictable kid emergencies', 'חירומי ילדים בלתי צפויים'),
      t('High fixed monthly costs', 'עלויות חודשיות קבועות גבוהות'),
    ],
    expenseModifiers: { groceries: 2.1, rent: 1.5, transport: 1.3, fun: 1.2, childcare: 1.6 },
    startStats: { health: 72, happiness: 70, stress: 50 },
    statDrift: { health: -1, happiness: -1, stress: 2 },
    eventCostScale: 1.6,
    bills: [
      { key: 'rent', label: t('Rent / mortgage', 'שכר דירה / משכנתא'), amount: 1600, kind: 'monthly', dueDay: 1, interval: 0, category: '' },
      { key: 'groceries', label: t('Groceries (family of 4)', 'מצרכים (משפחה בת 4)'), amount: 330, kind: 'weekly', dueDay: 2, interval: 7, category: '' },
      { key: 'daycare', label: t('Daycare', 'מעון'), amount: 800, kind: 'oneoff', dueDay: 3, interval: 0, category: '' },
      { key: 'utilities', label: t('Utilities & phone', 'חשבונות וטלפון'), amount: 165, kind: 'utilities', dueDay: 5, interval: 10, category: '' },
      { key: 'kids', label: t("Kids' expenses", 'הוצאות ילדים'), amount: 220, kind: 'monthly', dueDay: 10, interval: 0, category: '' },
    ],
    tags: ['family', 'kids', 'high-expense', 'parents'],
    order: 6,
  },
  {
    key: 'couple-before-moving',
    emoji: '📦',
    name: t('Couple Before Moving', 'זוג לפני מעבר דירה'),
    difficulty: { level: 4, label: t('Hard', 'קשה') },
    recommendedFor: 'experienced',
    startingBalance: 3000,
    income: {
      amount: 7000,
      cadence: 'monthly',
      payDay: 1,
      label: t('Two salaries', 'שתי משכורות'),
    },
    shortDescription: t(
      'Good income, but a giant moving deposit is coming. Boxes everywhere.',
      'הכנסה טובה, אבל פיקדון מעבר ענקי בדרך. קרטונים בכל מקום.'
    ),
    longDescription: t(
      "You and your partner are about to move into a new place, and moving is a financial woodchipper. A security deposit, first month's rent, a moving truck, the surprise broker fee, new furniture because nothing fits, and the eternal 'while we're at it, let's just buy the nice couch.' Your combined income is solid, but a huge lump-sum expense is looming and the small stuff doesn't stop just because you're saving for it. This is a hard character about defending a cash pile against a thousand tiny cuts and one giant scheduled hit. Coordinate, compromise, and do NOT buy the nice couch on day 4.",
      'אתה ובן/בת הזוג עומדים לעבור לדירה חדשה, ומעבר דירה הוא מגרסת כסף. פיקדון ביטחון, שכר דירה לחודש הראשון, משאית הובלה, דמי תיווך מפתיעים, רהיטים חדשים כי שום דבר לא מתאים, והנצחי ״כשאנחנו כבר בעניין, בוא פשוט נקנה את הספה היפה״. ההכנסה המשותפת שלכם מוצקה, אבל הוצאה חד-פעמית ענקית מתקרבת והדברים הקטנים לא נעצרים רק כי אתם חוסכים בשבילה. זו דמות קשה שעוסקת בהגנה על ערימת מזומנים מול אלף חתכים קטנים ומכה אחת ענקית ומתוזמנת. תתאמו, תתפשרו, ו-אל תקנו את הספה היפה ביום הרביעי.'
    ),
    specialNeeds: [
      t('A big moving deposit fund', 'קרן לפיקדון מעבר גדול'),
      t('Coordination between two spenders', 'תיאום בין שני מבזבזים'),
    ],
    specialChallenges: [
      t('A huge scheduled moving cost', 'עלות מעבר ענקית ומתוזמנת'),
      t('Surprise broker and furniture fees', 'דמי תיווך ורהיטים מפתיעים'),
    ],
    expenseModifiers: { groceries: 1.4, rent: 1.6, transport: 1.1, fun: 1.2, moving: 1.5 },
    startStats: { health: 76, happiness: 72, stress: 48 },
    statDrift: { health: 0, happiness: -1, stress: 2 },
    eventCostScale: 1.6,
    bills: [
      { key: 'rent', label: t('Current rent', 'שכר דירה נוכחי'), amount: 1600, kind: 'monthly', dueDay: 1, interval: 0, category: '' },
      { key: 'groceries', label: t('Groceries', 'מצרכים'), amount: 200, kind: 'weekly', dueDay: 2, interval: 7, category: '' },
      { key: 'utilities', label: t('Utilities & phone', 'חשבונות וטלפון'), amount: 140, kind: 'utilities', dueDay: 6, interval: 11, category: '' },
      { key: 'setup', label: t('Packing & setup', 'אריזה והקמה'), amount: 150, kind: 'monthly', dueDay: 9, interval: 0, category: '' },
      { key: 'moving', label: t('Moving deposit', 'פיקדון מעבר'), amount: 1300, kind: 'oneoff', dueDay: 16, interval: 0, category: 'moving' },
    ],
    tags: ['couple', 'moving', 'high-expense', 'partners'],
    order: 7,
  },
  {
    key: 'minus-in-bank',
    emoji: '📉',
    name: t('In the Red', 'במינוס'),
    difficulty: { level: 5, label: t('Brutal', 'אכזרי') },
    recommendedFor: 'experienced',
    startingBalance: -1250,
    income: {
      amount: 4050,
      cadence: 'monthly',
      payDay: 10,
      label: t('Salary (most of it owed already)', 'משכורת (רובה כבר חייבת)'),
    },
    shortDescription: t(
      'You start underwater. Overdraft fees bite, and payday is far away.',
      'אתה מתחיל מתחת לפני המים. עמלות המינוס נושכות, ויום המשכורת רחוק.'
    ),
    longDescription: t(
      "You begin the month in the red — minus fifteen hundred and sinking. The bank charges you for the privilege of being broke, payday doesn't arrive until the 10th, and every routine expense feels like a punch when you're already down. This is the hardest character in the game: negative starting balance, overdraft fees that compound your misery, and almost no room for error. You CAN climb out, but it takes ruthless prioritizing, saying no to everything fun, and a little good luck. If you survive this one, you've truly learned to budget under pressure. Most players lose. Be the exception.",
      'אתה מתחיל את החודש במינוס — מינוס אלף וחמש מאות וצולל. הבנק גובה ממך על הזכות להיות מרושש, המשכורת לא מגיעה עד ה-10, וכל הוצאה שגרתית מרגישה כמו אגרוף כשאתה כבר למטה. זו הדמות הכי קשה במשחק: יתרת פתיחה שלילית, עמלות מינוס שמכבידות על האומללות, וכמעט אפס מקום לטעות. אתה יכול לטפס החוצה, אבל זה דורש תעדוף אכזרי, להגיד לא לכל דבר כיפי, וקצת מזל טוב. אם תשרוד את זו — באמת למדת לנהל תקציב תחת לחץ. רוב השחקנים מפסידים. תהיה היוצא מן הכלל.'
    ),
    specialNeeds: [
      t('Climbing back to zero', 'לטפס בחזרה לאפס'),
      t('Avoiding any new debt', 'להימנע מכל חוב חדש'),
    ],
    specialChallenges: [
      t('Overdraft fees every few days', 'עמלות מינוס כל כמה ימים'),
      t('Late payday and no buffer', 'משכורת מאוחרת ואפס כרית ביטחון'),
    ],
    expenseModifiers: { groceries: 0.9, rent: 1.1, transport: 0.9, fun: 1, overdraft: 1.5 },
    startStats: { health: 65, happiness: 58, stress: 55 },
    statDrift: { health: -1, happiness: -1, stress: 1 },
    eventCostScale: 0.22,
    bills: [
      { key: 'rent', label: t('Rent', 'שכר דירה'), amount: 950, kind: 'monthly', dueDay: 1, interval: 0, category: '' },
      { key: 'groceries', label: t('Groceries (bare minimum)', 'מצרכים (מינימום)'), amount: 110, kind: 'weekly', dueDay: 2, interval: 7, category: '' },
      { key: 'utilities', label: t('Utilities & phone', 'חשבונות וטלפון'), amount: 90, kind: 'utilities', dueDay: 8, interval: 12, category: '' },
      { key: 'loan', label: t('Loan repayment', 'החזר הלוואה'), amount: 200, kind: 'oneoff', dueDay: 20, interval: 0, category: '' },
    ],
    tags: ['debt', 'overdraft', 'high-stress', 'low-income'],
    order: 8,
  },
];
