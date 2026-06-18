import { t } from './helpers';

/* ----------------------------- option builders ----------------------------- */
/** Explicit wellbeing deltas attached to an option. */
type Stats = { health?: number; happiness?: number; stress?: number };

/** Add a fixed signed amount to the balance. */
const delta = (en: string, he: string, amount: number, resEn?: string, resHe?: string, stats?: Stats) => ({
  label: t(en, he),
  effect: {
    kind: 'delta' as const,
    amount,
    ...(resEn ? { resultText: t(resEn, resHe!) } : {}),
    ...(stats ? { stats } : {}),
  },
});
/** Spend `amount`, scaled per character by expenseModifiers[category]. */
const expense = (en: string, he: string, amount: number, category: string, resEn?: string, resHe?: string, stats?: Stats) => ({
  label: t(en, he),
  effect: {
    kind: 'expense' as const,
    amount,
    category,
    ...(resEn ? { resultText: t(resEn, resHe!) } : {}),
    ...(stats ? { stats } : {}),
  },
});
/** Flavour-only option, no money moves (may still move stats). */
const none = (en: string, he: string, resEn?: string, resHe?: string, stats?: Stats) => ({
  label: t(en, he),
  effect: {
    kind: 'none' as const,
    ...(resEn ? { resultText: t(resEn, resHe!) } : {}),
    ...(stats ? { stats } : {}),
  },
});
/** Invest a PERCENT of the current balance (10/25/50) into the event's company. */
const invest = (en: string, he: string, pct: number) => ({
  label: t(en, he),
  effect: { kind: 'invest' as const, amount: pct },
});

/** A minor event's single auto-applied outcome (label is never shown). */
const outcome = (amount: number, stats?: Stats) => [
  {
    label: t('OK', 'הבנתי'),
    effect: { kind: (amount === 0 ? 'none' : 'delta') as 'none' | 'delta', amount, ...(stats ? { stats } : {}) },
  },
];

/* --------------------------- eligibility helpers --------------------------- */
const ALL = { allCharacters: true };
const forTags = (...tags: string[]) => ({ tags });
const forChars = (...characterKeys: string[]) => ({ characterKeys });

/* ============================= SHARED MINOR EVENTS ============================ */
/* Auto-fire (2–4 per day). Small money swings, occasional tiny stat nudge. */
const sharedMinors = [
  // --- good ---
  { key: 'found-cash', type: 'good', scale: 'minor', weight: 3, eligibility: ALL,
    text: t('You find a crumpled $20 in an old jacket. Past-you came through.', 'אתה מוצא 20$ מקומטים בג׳קט ישן. אתה-מהעבר הציל.'),
    options: outcome(20, { happiness: 1 }) },
  { key: 'friend-repays', type: 'good', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('A friend repays $60 you forgot they owed.', 'חבר מחזיר 60$ ששכחת שהוא חייב.'), options: outcome(60, { happiness: 1 }) },
  { key: 'cashback', type: 'good', scale: 'minor', weight: 3, eligibility: ALL,
    text: t('A cashback offer pays out. Free money for nothing.', 'הצעת קאשבק משתלמת. כסף חינם על כלום.'), options: outcome(35) },
  { key: 'coupon-win', type: 'good', scale: 'minor', weight: 3, eligibility: ALL,
    text: t('You stack coupons like a wizard and save $18.', 'אתה מערים קופונים כמו קוסם וחוסך 18$.'), options: outcome(18) },
  { key: 'gift-card', type: 'good', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('An old gift card still has $25 on it. Jackpot.', 'בכרטיס מתנה ישן יש עוד 25$. ג׳קפוט.'), options: outcome(25, { happiness: 1 }) },
  { key: 'overtime-tip', type: 'good', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('Someone tips you $30 for a small favor.', 'מישהו נותן לך טיפ של 30$ על טובה קטנה.'), options: outcome(30) },
  { key: 'street-coin', type: 'good', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('You spot $7 on the sidewalk. Finders keepers.', 'אתה מבחין ב-7$ על המדרכה. מי שמוצא, שומר.'), options: outcome(7) },
  { key: 'rebate', type: 'good', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('A mail-in rebate finally arrives: $22.', 'החזר כספי בדואר סוף סוף מגיע: 22$.'), options: outcome(22) },

  // --- bad ---
  { key: 'bird-poop', type: 'bad', scale: 'minor', weight: 3, eligibility: ALL,
    text: t('A bird poops on your shirt with suspicious precision. Dry cleaning: $10.', 'ציפור עושה קקי על החולצה בדיוק חשוד. ניקוי יבש: 10$.'), options: outcome(-10) },
  { key: 'parking-ticket', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('Parked for "two minutes." $45 ticket. The meter maid is a ninja.', 'חנית ל״שתי דקות״. דו״ח 45$. הפקחית נינג׳ה.'), options: outcome(-45, { stress: 2 }) },
  { key: 'subscription-zombie', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('A $15 subscription you forgot about charges you again.', 'מנוי של 15$ ששכחת ממנו מחייב אותך שוב.'), options: outcome(-15) },
  { key: 'umbrella-fail', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('Surprise rain. Your umbrella dies. New one: $12.', 'גשם פתאומי. המטרייה מתה. חדשה: 12$.'), options: outcome(-12) },
  { key: 'wrong-coffee', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('Café botched your order; too shy to send it back. Second coffee: $6.', 'בית הקפה פישל; ביישן מכדי להחזיר. קפה שני: 6$.'), options: outcome(-6) },
  { key: 'vending-eats', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('A vending machine eats $3 and gives nothing. Classic.', 'מכונת ממכר בולעת 3$ ולא נותנת כלום. קלאסי.'), options: outcome(-3, { stress: 1 }) },
  { key: 'late-fee', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('You forgot to pay something on time. $25 late fee.', 'שכחת לשלם משהו בזמן. קנס איחור 25$.'), options: outcome(-25, { stress: 2 }) },
  { key: 'pigeon-snack', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('A pigeon mugs you for your $8 pastry. You let it win.', 'יונה שודדת לך מאפה של 8$. נתת לה לנצח.'), options: outcome(-8) },
  { key: 'phone-crack-minor', type: 'bad', scale: 'minor', weight: 1, eligibility: ALL,
    text: t('Dropped your phone. A $30 screen film hides the crack.', 'הפלת את הטלפון. מדבקה ב-30$ מסתירה את הסדק.'), options: outcome(-30, { stress: 1 }) },
  { key: 'overpriced-snack', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('You cave and buy a $9 airport-priced snack.', 'אתה נשבר וקונה חטיף במחיר שדה תעופה — 9$.'), options: outcome(-9) },

  // --- neutral (tiny mood) ---
  { key: 'good-dog', type: 'neutral', scale: 'minor', weight: 3, eligibility: ALL,
    text: t('A very good dog lets you pet it. Soul: restored.', 'כלב ממש טוב נותן לך ללטף. נשמה: שוקמה.'), options: outcome(0, { happiness: 3 }) },
  { key: 'good-weather', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('The weather is perfect today. Costs nothing, fixes everything.', 'מזג האוויר מושלם היום. לא עולה כלום, מתקן הכל.'), options: outcome(0, { happiness: 2, stress: -1 }) },
  { key: 'great-playlist', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('You discover a playlist that just gets you. Vibes immaculate.', 'גילית פלייליסט שפשוט מבין אותך. וייבים מושלמים.'), options: outcome(0, { happiness: 2 }) },
  { key: 'kind-stranger', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('A stranger compliments you out of nowhere. Unreasonably nice.', 'זר מחמיא לך משום מקום. נחמד בצורה לא הגיונית.'), options: outcome(0, { happiness: 2 }) },
  { key: 'song-stuck', type: 'neutral', scale: 'minor', weight: 1, eligibility: ALL,
    text: t('A song lodges in your head for nine days. Free, technically.', 'שיר נתקע לך בראש לתשעה ימים. חינם, טכנית.'), options: outcome(0) },
  { key: 'power-nap', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL,
    text: t('You sneak a glorious 20-minute nap. Recharged.', 'גנבת תנומה מפוארת של 20 דקות. נטענת.'), options: outcome(0, { health: 1, stress: -2 }) },
];

/* ============================= SHARED MAJOR EVENTS ============================ */
/* One per day, real choices. The money⇄wellbeing exchange lives here. */
const sharedMajors = [
  {
    key: 'pharmacy-run', type: 'choice', scale: 'major', weight: 3, eligibility: ALL,
    text: t('You feel a nasty cold coming on. The pharmacy beckons.', 'אתה מרגיש שמתחילה הצטננות מגעילה. בית המרקחת קורא.'),
    options: [
      delta('Buy the full wellness kit (−$45)', 'לקנות ערכת בריאות מלאה (45$-)', -45, 'Vitamins, syrups, the works. You bounce back fast.', 'ויטמינים, סירופים, הכל. אתה מתאושש מהר.', { health: 8, stress: -2 }),
      delta('Just basic meds (−$14)', 'רק תרופות בסיסיות (14$-)', -14, 'Tea and willpower. Good enough.', 'תה וכוח רצון. מספיק טוב.', { health: 3 }),
      none('Tough it out (save money)', 'לעבור את זה ככה (לחסוך)', 'You save the cash and feel genuinely awful for days.', 'חסכת את הכסף ומרגיש ממש נורא במשך ימים.', { health: -18, stress: 9 }),
    ],
  },
  {
    key: 'dental-twinge', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A tooth starts throbbing. The dentist has an opening today.', 'שן מתחילה לפעום. לרופא השיניים יש תור היום.'),
    options: [
      delta('See the dentist now (−$160)', 'ללכת לרופא עכשיו (160$-)', -160, 'Fixed and numb, but handled.', 'מתוקן ומורדם, אבל טופל.', { health: 6, stress: -3 }),
      none('Ignore it, chew on one side', 'להתעלם, ללעוס בצד אחד', 'You save $160 and adopt a haunted, throbbing wince.', 'חסכת 160$ ואימצת העוויית כאב רדופה ופועמת.', { health: -14, stress: 9 }),
    ],
  },
  {
    key: 'dinner-out-invite', type: 'choice', scale: 'major', weight: 3, eligibility: ALL,
    text: t('Friends invite you to dinner at a place that overuses the word "artisanal".', 'חברים מזמינים אותך לארוחה במקום שמשתמש יותר מדי במילה ״מלאכת-יד״.'),
    options: [
      expense('Go all in (−$85)', 'ללכת על זה (85$-)', 85, 'fun', 'Amazing night. Worth every bite.', 'ערב מדהים. שווה כל ביס.', { happiness: 8, stress: -4 }),
      expense('Go, order modestly (−$35)', 'ללכת, להזמין בצניעות (35$-)', 35, 'fun', 'You "already ate" but enjoy the company.', 'אתה ״כבר אכלת״ אבל נהנה מהחברה.', { happiness: 4, stress: -2 }),
      none('Stay home, eat leftovers', 'להישאר בבית, שאריות', 'You save the money but the FOMO really gets to you.', 'חסכת את הכסף אבל פחד ההחמצה ממש מציק לך.', { happiness: -7, stress: 3 }),
    ],
  },
  {
    key: 'gym-signup', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A gym offers a "new you" month. Motivation is suspiciously high.', 'חדר כושר מציע חודש ״אתה החדש״. המוטיבציה גבוהה בצורה חשודה.'),
    options: [
      expense('Sign up, commit (−$60)', 'להירשם, להתחייב (60$-)', 60, 'fun', 'You feel fantastic and slightly sore.', 'אתה מרגיש מעולה וקצת תפוס.', { health: 8, happiness: 3, stress: -4 }),
      none('Free workouts at home', 'אימונים חינם בבית', 'You do four push-ups and call it wellness.', 'עשית ארבע שכיבות וקראת לזה בריאות.', { health: 1 }),
    ],
  },
  {
    key: 'charity-collector', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A charity collector locks eyes with you. The cause is genuinely good.', 'מתרים של עמותה נועץ בך מבט. המטרה באמת טובה.'),
    options: [
      delta('Donate generously (−$50)', 'לתרום בנדיבות (50$-)', -50, 'Pure warm glow. Money well spent.', 'זוהר חמים וטהור. כסף שהושקע היטב.', { happiness: 7, stress: -4 }),
      delta('Give a little (−$10)', 'לתת קצת (10$-)', -10, 'Every bit helps, and you feel good.', 'כל קצת עוזר, ואתה מרגיש טוב.', { happiness: 3, stress: -1 }),
      none('Smile and walk on', 'לחייך ולהמשיך', 'You keep your cash but the guilt lingers.', 'שמרת על הכסף אבל האשמה נשארת.', { happiness: -3, stress: 2 }),
    ],
  },
  {
    key: 'appliance-breaks', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('Your fridge starts making a sound fridges should not make.', 'המקרר מתחיל להשמיע צליל שמקררים לא אמורים להשמיע.'),
    options: [
      delta('Proper repair (−$160)', 'תיקון כמו שצריך (160$-)', -160, 'Cold again. Crisis averted.', 'קר שוב. המשבר נמנע.', { stress: -2 }),
      delta('Cheap patch job (−$50)', 'תיקון זול (50$-)', -50, 'It hums ominously but works. For now.', 'הוא מזמזם במבשר רעות אבל עובד. בינתיים.', { stress: 1 }),
      none('Ignore it and pray', 'להתעלם ולהתפלל', 'You save money and gamble with your groceries.', 'חסכת כסף ואתה מהמר על המצרכים שלך.', { stress: 8, happiness: -2 }),
    ],
  },
  {
    key: 'impulse-gadget', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('An ad shows a gadget you suddenly cannot live without. $120.', 'פרסומת מראה גאדג׳ט שפתאום אי אפשר לחיות בלעדיו. 120$.'),
    options: [
      delta('Buy it instantly (−$120)', 'לקנות מיד (120$-)', -120, 'Dopamine now, regret later. Mostly now.', 'דופמין עכשיו, חרטה אחר כך. בעיקר עכשיו.', { happiness: 6, stress: -2 }),
      none('Add to cart, close the tab', 'להוסיף לעגלה, לסגור', 'The strongest financial move there is.', 'המהלך הפיננסי הכי חזק שיש.', { happiness: -1 }),
    ],
  },
  {
    key: 'friend-asks-loan', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A friend asks to borrow $80. They have a story involving "a guy".', 'חבר מבקש ללוות 80$. יש לו סיפור שמערב ״בן אדם אחד״.'),
    options: [
      delta('Lend it (−$80)', 'להלוות (80$-)', -80, 'You\'re a good friend. Your wallet sighs.', 'אתה חבר טוב. הארנק נאנח.', { happiness: 3, stress: -1 }),
      none('Politely decline', 'לסרב בנימוס', 'You blame "cash flow". The friendship survives, barely.', 'אתה מאשים ב״תזרים״. החברות שורדת, בקושי.', { happiness: -2, stress: 1 }),
    ],
  },
  {
    key: 'concert-tickets', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('Your favorite act announces a show. Tickets are going fast.', 'ההופעה האהובה עליך מכריזה על מופע. הכרטיסים נגמרים מהר.'),
    options: [
      expense('Great seats (−$110)', 'מקומות מעולים (110$-)', 110, 'fun', 'A night you\'ll talk about for years.', 'ערב שתדבר עליו שנים.', { happiness: 9, stress: -5 }),
      expense('Cheap nosebleeds (−$45)', 'מקומות זולים למעלה (45$-)', 45, 'fun', 'Tiny stage, huge fun.', 'במה זעירה, כיף ענק.', { happiness: 5, stress: -3 }),
      none('Watch the livestream', 'לצפות בשידור', 'You save money and pretend you didn\'t want to go.', 'חסכת כסף ומעמיד פנים שלא רצית.', { happiness: -2 }),
    ],
  },
  {
    key: 'side-gig-major', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A big one-off gig appears: a full exhausting day for $180.', 'עבודה חד-פעמית גדולה מופיעה: יום שלם ומתיש תמורת 180$.'),
    options: [
      delta('Take it, grind hard (+$180)', 'לקחת, לעבוד קשה (180$+)', 180, 'Wrecked and drained, but the balance smiles.', 'הרוס ומותש, אבל היתרה מחייכת.', { health: -9, stress: 7, happiness: -2 }),
      none('Protect your energy', 'לשמור על האנרגיה', 'You rest instead. The money walks away.', 'נחת במקום. הכסף הולך.', { stress: -2, health: 1 }),
    ],
  },
  {
    key: 'car-trouble', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A warning light glares at you from the dashboard.', 'נורת אזהרה זוהרת אליך מלוח המחוונים.'),
    options: [
      delta('Get it checked now (−$140)', 'לבדוק עכשיו (140$-)', -140, 'Minor fix. Disaster dodged.', 'תיקון קטן. אסון נמנע.', { stress: -2 }),
      none('Tap the dashboard, hope', 'לטפוח על הלוח, לקוות', 'The light is still on. So is your anxiety.', 'הנורה עדיין דולקת. גם החרדה שלך.', { stress: 5 }),
    ],
  },
  {
    key: 'new-clothes', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('Your wardrobe is looking tired. A sale is on.', 'המלתחה שלך נראית עייפה. יש מבצע.'),
    options: [
      expense('Refresh the wardrobe (−$95)', 'לרענן את המלתחה (95$-)', 95, 'fun', 'You look sharp. Confidence up.', 'אתה נראה חד. הביטחון עולה.', { happiness: 5, stress: -2 }),
      none('Make the old stuff work', 'להסתדר עם הישן', 'Frugal, if a little frayed at the edges.', 'חסכן, אם כי קצת בלוי בקצוות.', { happiness: -1 }),
    ],
  },

  /* --- investment majors (one per company; bets = % of balance) --- */
  {
    key: 'invest-safebyte', type: 'investment', scale: 'major', weight: 2, eligibility: ALL, companyKey: 'safebyte',
    text: t('SafeByte Industries opens a small public round. "Boring but safe," a colleague shrugs.', 'SafeByte Industries פותחת סבב ציבורי קטן. ״משעמם אבל בטוח,״ עמית מושך בכתפיים.'),
    options: [none('Decline', 'לדחות', 'You pass. Boring never bit anyone.', 'אתה מוותר. משעמם אף פעם לא נשך.'), invest('Invest 10%', 'להשקיע 10%', 10), invest('Invest 25%', 'להשקיע 25%', 25), invest('Invest 50%', 'להשקיע 50%', 50)],
  },
  {
    key: 'invest-lunamoon', type: 'investment', scale: 'major', weight: 2, eligibility: ALL, companyKey: 'lunamoon',
    text: t('A group chat swears LunaMoon Rockets is "about to explode" (financially, hopefully).', 'קבוצת צ׳אט נשבעת ש-LunaMoon Rockets ״עומדת להתפוצץ״ (כלכלית, בתקווה).'),
    options: [none('Too risky', 'מסוכן מדי', 'Feet on the ground.', 'רגליים על הקרקע.'), invest('Gamble 10%', 'להמר 10%', 10), invest('Gamble 25%', 'להמר 25%', 25), invest('Send it: 50%', 'ללכת על זה: 50%', 50)],
  },
  {
    key: 'invest-greengro', type: 'investment', scale: 'major', weight: 2, eligibility: ALL, companyKey: 'greengro',
    text: t('GreenGro Organics is crowdfunding a kale farm. Analysts are cautiously optimistic.', 'GreenGro Organics מגייסת מימון לחוות קייל. האנליסטים אופטימיים בזהירות.'),
    options: [none('Not into kale', 'לא בקטע של קייל', 'You decline, politely.', 'אתה מסרב בנימוס.'), invest('Invest 10%', 'להשקיע 10%', 10), invest('Invest 25%', 'להשקיע 25%', 25), invest('Invest 50%', 'להשקיע 50%', 50)],
  },
  {
    key: 'invest-chainlinkz', type: 'investment', scale: 'major', weight: 1, eligibility: ALL, companyKey: 'chainlinkz',
    text: t('A guy with very white teeth DMs you about ChainLinkz, "the future of money."', 'בחור עם שיניים מאוד לבנות שולח לך הודעה על ChainLinkz, ״עתיד הכסף״.'),
    options: [none('Block and decline', 'לחסום ולדחות', 'You smell something off. Wise.', 'אתה מריח שמשהו לא בסדר. חכם.'), invest('YOLO 10%', 'YOLO 10%', 10), invest('YOLO 25%', 'YOLO 25%', 25), invest('Full degen 50%', 'דֵגֵן מלא 50%', 50)],
  },
  {
    key: 'invest-medirex', type: 'investment', scale: 'major', weight: 1, eligibility: ALL, companyKey: 'medirex',
    text: t('MediRex Pharma awaits a major drug approval. Pass it and the stock jumps.', 'MediRex Pharma מחכה לאישור תרופה גדולה. אם יעבור, המניה מזנקת.'),
    options: [none('Sit it out', 'לשבת בצד', 'You wait for the news.', 'אתה מחכה לחדשות.'), invest('Invest 10%', 'להשקיע 10%', 10), invest('Invest 25%', 'להשקיע 25%', 25), invest('Invest 50%', 'להשקיע 50%', 50)],
  },
];

const sharedEvents = [...sharedMinors, ...sharedMajors];

export { sharedEvents, sharedMinors, sharedMajors, delta, expense, none, invest, outcome, ALL, forTags, forChars };
export type { Stats };
