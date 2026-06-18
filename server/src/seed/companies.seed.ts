import { t } from './helpers';

/**
 * The five investable companies. analystConfidence is the chance an investment
 * pays off (+upsidePct), otherwise it loses downsidePct. Higher confidence
 * generally means smaller upside — the classic risk/reward trade-off.
 */
export const companies = [
  {
    key: 'safebyte',
    name: 'SafeByte Industries',
    emoji: '🛡️',
    sector: t('Boring but stable software', 'תוכנה משעממת אך יציבה'),
    description: t(
      'The accountants of the tech world. SafeByte sells invoicing software to dentists. Nobody is excited, but nobody loses sleep either. Low ceiling, low floor.',
      'רואי החשבון של עולם ההייטק. SafeByte מוכרת תוכנת חשבוניות לרופאי שיניים. אף אחד לא מתרגש, אבל גם אף אחד לא מאבד שינה. תקרה נמוכה, רצפה נמוכה.'
    ),
    analystConfidence: 0.82,
    upsidePct: 25,
    downsidePct: 30,
    volatility: t('Very low', 'נמוכה מאוד'),
    rating: 'A-',
    order: 1,
  },
  {
    key: 'lunamoon',
    name: 'LunaMoon Rockets',
    emoji: '🚀',
    sector: t('Space tourism (allegedly)', 'תיירות חלל (כביכול)'),
    description: t(
      'A charismatic founder, three PowerPoint slides, and a dream of weekend trips to the moon. Could 10x. Could also be three guys in a garage. Buckle up.',
      'מייסד כריזמטי, שלושה שקפי מצגת וחלום על טיולי סופ"ש לירח. יכול לעלות פי 10. יכול גם להיות שלושה חבר׳ה במוסך. תחגרו חגורות.'
    ),
    analystConfidence: 0.38,
    upsidePct: 120,
    downsidePct: 70,
    volatility: t('Extreme', 'קיצונית'),
    rating: 'D+',
    order: 2,
  },
  {
    key: 'greengro',
    name: 'GreenGro Organics',
    emoji: '🥦',
    sector: t('Organic groceries & farming', 'מכולת אורגנית וחקלאות'),
    description: t(
      'Sells kale to people who feel guilty. Steady demand, thin margins, occasionally wrecked by a bad harvest or a kale backlash. Middle of the road.',
      'מוכרת קייל לאנשים שמרגישים אשמים. ביקוש יציב, מרווחים דקים, ומדי פעם נפגעת מיבול גרוע או מטרנד נגד קייל. ממוצעת.'
    ),
    analystConfidence: 0.6,
    upsidePct: 45,
    downsidePct: 40,
    volatility: t('Moderate', 'בינונית'),
    rating: 'B',
    order: 3,
  },
  {
    key: 'chainlinkz',
    name: 'ChainLinkz',
    emoji: '🪙',
    sector: t('Crypto / blockchain something', 'קריפטו / משהו עם בלוקצ׳יין'),
    description: t(
      'Nobody fully understands what they do, including them. The whitepaper has 4 typos and a meme. Pure chaos energy. To the moon or to zero, no in-between.',
      'אף אחד לא ממש מבין מה הם עושים, כולל הם עצמם. ב-whitepaper יש 4 שגיאות כתיב וממם. אנרגיית כאוס טהורה. לירח או לאפס, בלי אמצע.'
    ),
    analystConfidence: 0.45,
    upsidePct: 90,
    downsidePct: 65,
    volatility: t('Very high', 'גבוהה מאוד'),
    rating: 'C-',
    order: 4,
  },
  {
    key: 'medirex',
    name: 'MediRex Pharma',
    emoji: '💊',
    sector: t('Pharmaceuticals', 'תרופות'),
    description: t(
      'Solid pharma company waiting on one big drug approval. If the regulators say yes, party. If they say no, ouch. A calculated gamble with grown-up stakes.',
      'חברת פארמה יציבה שמחכה לאישור של תרופה אחת גדולה. אם הרגולטורים יגידו כן — מסיבה. אם יגידו לא — אאוץ׳. הימור מחושב עם סיכון של מבוגרים.'
    ),
    analystConfidence: 0.55,
    upsidePct: 70,
    downsidePct: 50,
    volatility: t('High', 'גבוהה'),
    rating: 'B-',
    order: 5,
  },
  {
    key: 'tortoise',
    name: 'Tortoise Bonds',
    emoji: '🐢',
    sector: t('Government bonds', 'אגרות חוב ממשלתיות'),
    description: t(
      'Slow. Steady. Almost aggressively boring. You will not get rich, but you will sleep at night. The financial equivalent of decaf tea.',
      'איטי. יציב. כמעט אגרסיבי בשעמום שלו. לא תתעשר, אבל תישן בלילה. המקבילה הפיננסית לתה נטול קפאין.'
    ),
    analystConfidence: 0.9,
    upsidePct: 15,
    downsidePct: 18,
    volatility: t('Minimal', 'מינימלית'),
    rating: 'A',
    order: 6,
  },
  {
    key: 'voltdrive',
    name: 'VoltDrive Motors',
    emoji: '⚡',
    sector: t('Electric vehicles', 'רכבים חשמליים'),
    description: t(
      'Makes electric cars that are 90% touchscreen. Beloved by a cult of fans, shorted by a cult of skeptics. Swings like a pendulum on espresso.',
      'מייצרת רכבים חשמליים שהם 90% מסך מגע. נאהבת על ידי כת מעריצים, נמכרת בחסר על ידי כת ספקנים. מתנדנדת כמו מטוטלת על אספרסו.'
    ),
    analystConfidence: 0.5,
    upsidePct: 80,
    downsidePct: 55,
    volatility: t('Very high', 'גבוהה מאוד'),
    rating: 'C+',
    order: 7,
  },
  {
    key: 'byteweave',
    name: 'ByteWeave AI',
    emoji: '🧠',
    sector: t('Artificial intelligence', 'בינה מלאכותית'),
    description: t(
      'Adds "AI" to everything, including its coffee machine. Riding the hype wave of the decade. Either the future, or a very expensive autocomplete.',
      'מוסיפה ״AI״ לכל דבר, כולל מכונת הקפה. רוכבת על גל ההייפ של העשור. או העתיד, או השלמה-אוטומטית מאוד יקרה.'
    ),
    analystConfidence: 0.48,
    upsidePct: 100,
    downsidePct: 60,
    volatility: t('Extreme', 'קיצונית'),
    rating: 'C',
    order: 8,
  },
  {
    key: 'goldnest',
    name: 'GoldNest Holdings',
    emoji: '🏆',
    sector: t('Gold & safe havens', 'זהב ונכסי מקלט'),
    description: t(
      'When everyone panics, GoldNest smiles. A defensive play that shines in chaos and naps in calm. Grandpa-approved.',
      'כשכולם נכנסים לפאניקה, GoldNest מחייכת. השקעה הגנתית שזורחת בכאוס ומנמנמת ברגיעה. מאושר על ידי סבא.'
    ),
    analystConfidence: 0.7,
    upsidePct: 35,
    downsidePct: 30,
    volatility: t('Low', 'נמוכה'),
    rating: 'A-',
    order: 9,
  },
  {
    key: 'fizzpop',
    name: 'FizzPop Beverages',
    emoji: '🥤',
    sector: t('Consumer drinks', 'משקאות צריכה'),
    description: t(
      'Sells sugar water with great branding. People keep buying it no matter what the economy does. Reliable, mildly exciting, occasionally fizzy.',
      'מוכרת מי-סוכר עם מיתוג מעולה. אנשים ממשיכים לקנות לא משנה מה קורה בכלכלה. אמינה, מרגשת במידה, מדי פעם תוססת.'
    ),
    analystConfidence: 0.62,
    upsidePct: 42,
    downsidePct: 38,
    volatility: t('Moderate', 'בינונית'),
    rating: 'B+',
    order: 10,
  },
];
