import { t } from './helpers';
import { delta, none, invest, outcome, ALL } from './events.seed';

/* ====================== EXTRA SHARED MINOR EVENTS ====================== */
/* Auto-fire small occurrences. Bad ones lean into stress/happiness loss. */
export const sharedMinorsExtra = [
  // good
  { key: 'tax-refund', type: 'good', scale: 'minor', weight: 2, eligibility: ALL, text: t('A small tax refund lands. The government briefly owed YOU.', 'החזר מס קטן נוחת. המדינה לרגע הייתה חייבת לך.'), options: outcome(120, { happiness: 1 }) },
  { key: 'birthday-money', type: 'good', scale: 'minor', weight: 2, eligibility: ALL, text: t('An envelope of birthday cash appears. Thanks, relatives.', 'מעטפה עם כסף ליום הולדת מופיעה. תודה, קרובים.'), options: outcome(40, { happiness: 3 }) },
  { key: 'scratch-win', type: 'good', scale: 'minor', weight: 1, eligibility: ALL, text: t('A scratch card actually wins. Statistically suspicious. Emotionally great.', 'כרטיס גירוד באמת זוכה. חשוד סטטיסטית. מעולה רגשית.'), options: outcome(50, { happiness: 2 }) },
  { key: 'sold-junk', type: 'good', scale: 'minor', weight: 2, eligibility: ALL, text: t('You sell some old junk online to a stranger. Clutter into cash.', 'מכרת קצת גרוטאות ישנות לזר באינטרנט. בלגן הופך למזומן.'), options: outcome(45, { happiness: 1 }) },
  { key: 'refund-return', type: 'good', scale: 'minor', weight: 2, eligibility: ALL, text: t('You finally return that thing you never used. $28 back.', 'סוף סוף החזרת את הדבר ההוא שלא השתמשת בו. 28$ בחזרה.'), options: outcome(28) },
  { key: 'free-samples', type: 'good', scale: 'minor', weight: 2, eligibility: ALL, text: t('Free-sample day at the supermarket. You eat a full lunch off toothpicks.', 'יום דוגמיות חינם בסופר. אכלת ארוחה שלמה מקיסמים.'), options: outcome(0, { happiness: 2 }) },
  { key: 'loyalty-points', type: 'good', scale: 'minor', weight: 2, eligibility: ALL, text: t('Loyalty points convert into a surprise $20 voucher.', 'נקודות מועדון הופכות לשובר הפתעה של 20$.'), options: outcome(20) },
  { key: 'grandma-check', type: 'good', scale: 'minor', weight: 1, eligibility: ALL, text: t('Grandma mails a check "for no reason." The best reason.', 'סבתא שולחת המחאה ״בלי סיבה״. הסיבה הכי טובה.'), options: outcome(35, { happiness: 2 }) },

  // bad (lean into stress/happiness)
  { key: 'stub-toe', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('You stub your toe on furniture that has been there for years.', 'נתקעת באצבע ברגל ברהיט שעומד שם כבר שנים.'), options: outcome(0, { happiness: -3, stress: 1 }) },
  { key: 'coffee-on-shirt', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('Hot coffee, white shirt, terrible timing. $8 and your dignity.', 'קפה חם, חולצה לבנה, תזמון נורא. 8$ והכבוד שלך.'), options: outcome(-8, { happiness: -2 }) },
  { key: 'flat-tire', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('Your bike tire goes flat on the worst possible morning. $22.', 'הגלגל של האופניים מתרוקן בבוקר הכי גרוע אפשרי. 22$.'), options: outcome(-22, { stress: 3 }) },
  { key: 'charger-died', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('Your charger dies. A replacement is somehow $18.', 'המטען שלך מת. תחליף עולה איכשהו 18$.'), options: outcome(-18, { stress: 1 }) },
  { key: 'overdraft-scare', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('A scary bank text arrives. False alarm — but your heart rate disagrees.', 'הודעת בנק מפחידה מגיעה. אזעקת שווא — אבל הדופק שלך חולק.'), options: outcome(0, { stress: 4 }) },
  { key: 'caught-in-rain', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('Caught in a downpour with no umbrella. Soaked and grumpy.', 'נתפסת בגשם זלעפות בלי מטרייה. רטוב וזעוף.'), options: outcome(0, { happiness: -3, stress: 2 }) },
  { key: 'lost-earphones', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('You lose your earphones. Again. Silence is expensive: $35.', 'איבדת את האוזניות. שוב. השקט יקר: 35$.'), options: outcome(-35, { stress: 2, happiness: -1 }) },
  { key: 'pet-mini-vet', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('A small vet visit for a sad-looking pet. $40 and a guilty conscience.', 'ביקור וטרינר קטן לחיה עצובה. 40$ ומצפון אשם.'), options: outcome(-40, { stress: 3, happiness: -1 }) },
  { key: 'overcharged', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t("You get overcharged and only notice later. $14 you won't fight for.", 'חייבו אותך ביתר ושמת לב רק אחר כך. 14$ שלא תילחם עליהם.'), options: outcome(-14, { stress: 2 }) },
  { key: 'splurge-regret', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('A late-night online order you instantly regret arrives. $25.', 'הזמנה לילית באינטרנט שאתה מתחרט עליה מיד מגיעה. 25$.'), options: outcome(-25, { happiness: -2 }) },
  { key: 'ticket-machine', type: 'bad', scale: 'minor', weight: 2, eligibility: ALL, text: t('The ticket machine only takes exact change. You overpay $12.', 'מכונת הכרטיסים מקבלת רק עודף מדויק. שילמת ביתר 12$.'), options: outcome(-12, { stress: 2 }) },

  // neutral mood
  { key: 'sunset-walk', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL, text: t('A perfect sunset on the walk home. Free serotonin.', 'שקיעה מושלמת בדרך הביתה. סרוטונין חינם.'), options: outcome(0, { happiness: 3, stress: -1 }) },
  { key: 'old-photo', type: 'neutral', scale: 'minor', weight: 1, eligibility: ALL, text: t('You find an old photo and smile for a full minute.', 'מצאת תמונה ישנה וחייכת דקה שלמה.'), options: outcome(0, { happiness: 2 }) },
  { key: 'helped-stranger', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL, text: t('You help a lost tourist. They are absurdly grateful.', 'עזרת לתייר אבוד. הוא אסיר תודה בצורה אבסורדית.'), options: outcome(0, { happiness: 3 }) },
  { key: 'quiet-evening', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL, text: t('A rare quiet evening with absolutely nothing to do.', 'ערב שקט נדיר בלי שום דבר לעשות.'), options: outcome(0, { stress: -3, happiness: 1 }) },
  { key: 'good-hair-day', type: 'neutral', scale: 'minor', weight: 1, eligibility: ALL, text: t('Inexplicably, your hair just works today. Confidence +1.', 'מסיבה לא ברורה, השיער שלך פשוט עובד היום. ביטחון +1.'), options: outcome(0, { happiness: 2 }) },
  { key: 'park-nap', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL, text: t('You doze in the park under a tree. Genuinely restorative.', 'נמנמת בפארק מתחת לעץ. משקם באמת.'), options: outcome(0, { health: 1, stress: -3 }) },
  { key: 'coworker-chat', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL, text: t('A nice unexpected chat with someone. Small but warming.', 'שיחה נעימה ולא צפויה עם מישהו. קטן אבל מחמם.'), options: outcome(0, { happiness: 2 }) },
  { key: 'tidied-up', type: 'neutral', scale: 'minor', weight: 2, eligibility: ALL, text: t('You tidy your space and feel weirdly powerful about it.', 'סידרת את החלל שלך ומרגיש חזק בצורה מוזרה בקשר לזה.'), options: outcome(0, { stress: -2, happiness: 1 }) },
];

/* ====================== EXTRA SHARED MAJOR EVENTS ====================== */
export const sharedMajorsExtra = [
  {
    key: 'pet-emergency', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('Your pet gives you a look that says "vet, now." It is not cheap.', 'החיה שלך נותנת לך מבט שאומר ״וטרינר, עכשיו.״ זה לא זול.'),
    options: [
      delta('Get them treated (−$170)', 'לטפל בהם (170$-)', -170, 'Tail wags again. Worth it.', 'הזנב מכשכש שוב. שווה.', { stress: -2, happiness: 2 }),
      none('Hope it passes', 'לקוות שיעבור', 'You save the money but the guilt is crushing.', 'חסכת את הכסף אבל האשמה מוחצת.', { happiness: -7, stress: 8 }),
    ],
  },
  {
    key: 'phone-dead', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('Your phone finally dies for real. In this economy, that is a crisis.', 'הטלפון שלך סוף סוף מת באמת. בכלכלה הזו, זה משבר.'),
    options: [
      delta('Proper new phone (−$320)', 'טלפון חדש כמו שצריך (320$-)', -320, 'Connected again, lighter wallet.', 'מחובר שוב, ארנק קל יותר.', { stress: -2 }),
      delta('Cheap refurb (−$120)', 'משופץ זול (120$-)', -120, 'It works. Mostly. The camera is a potato.', 'הוא עובד. בערך. המצלמה תפוח אדמה.', { stress: 2 }),
      none('Limp along with the dead one', 'להסתדר עם המת', 'Off-grid and stressed. Everything is harder now.', 'מנותק ולחוץ. הכל קשה יותר עכשיו.', { stress: 9, happiness: -4 }),
    ],
  },
  {
    key: 'birthday-party-invite', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t("It's a close friend's birthday. A gift is socially mandatory.", 'יום הולדת של חבר קרוב. מתנה היא חובה חברתית.'),
    options: [
      delta('Generous gift (−$60)', 'מתנה נדיבה (60$-)', -60, 'They love it. You glow.', 'הם מתים על זה. אתה זוהר.', { happiness: 5, stress: -2 }),
      delta('Modest gift (−$20)', 'מתנה צנועה (20$-)', -20, '"It\'s the thought." And it is.', '״העיקר המחשבה.״ ובאמת.', { happiness: 2 }),
      none('Show up empty-handed', 'להגיע בידיים ריקות', 'Awkward. You feel cheap and it shows.', 'מביך. אתה מרגיש קמצן וזה ניכר.', { happiness: -6, stress: 3 }),
    ],
  },
  {
    key: 'weekend-trip', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A spontaneous weekend trip is on the table. Your soul says yes; your budget winces.', 'טיול סופ״ש ספונטני על השולחן. הנשמה אומרת כן; התקציב מתכווץ.'),
    options: [
      delta('Go for it (−$250)', 'ללכת על זה (250$-)', -250, 'Recharged and glowing. No regrets.', 'נטענת וזוהר. בלי חרטות.', { happiness: 11, stress: -7 }),
      delta('Cheap staycation (−$40)', 'חופשה ביתית זולה (40$-)', -40, 'A modest reset. Better than nothing.', 'איפוס צנוע. עדיף מכלום.', { happiness: 3, stress: -2 }),
      none('Stay home and save', 'להישאר בבית ולחסוך', 'Responsible, but you feel the burnout creeping.', 'אחראי, אבל אתה מרגיש את השחיקה זוחלת.', { happiness: -5, stress: 4 }),
    ],
  },
  {
    key: 'haircut', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('Your hair has entered its feral era. Time to decide.', 'השיער שלך נכנס לעידן הפראי שלו. זמן להחליט.'),
    options: [
      delta('Proper salon cut (−$45)', 'תספורת בסלון (45$-)', -45, 'You look reborn. Confidence restored.', 'אתה נראה מחדש. הביטחון שב.', { happiness: 4, stress: -2 }),
      none('DIY with scissors', 'עשה-זאת-בעצמך עם מספריים', 'Bold. Uneven. You wear a hat for a week.', 'אמיץ. לא אחיד. אתה חובש כובע שבוע.', { happiness: -3 }),
    ],
  },
  {
    key: 'dentist-checkup', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A reminder pops up for your overdue dental checkup.', 'תזכורת קופצת לבדיקת השיניים שאיחרת איתה.'),
    options: [
      delta('Go for the checkup (−$90)', 'ללכת לבדיקה (90$-)', -90, 'Clean bill of teeth. Smart prevention.', 'שיניים תקינות. מניעה חכמה.', { health: 5, stress: -1 }),
      none('Skip it, you feel fine', 'לדלג, אתה מרגיש בסדר', 'Saving now, gambling with future pain.', 'חוסך עכשיו, מהמר על כאב עתידי.', { health: -5, stress: 3 }),
    ],
  },
  {
    key: 'side-tutoring', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('Someone offers to pay you to tutor/help with a skill you have.', 'מישהו מציע לשלם לך כדי ללמד/לעזור במיומנות שיש לך.'),
    options: [
      delta('Take the work (+$130)', 'לקחת את העבודה (130$+)', 130, 'Tiring but tidy cash.', 'מעייף אבל כסף נחמד.', { health: -3, stress: 2 }),
      none('Pass, you need rest', 'לוותר, אתה צריך מנוחה', 'You protect your energy. The cash walks.', 'אתה שומר על האנרגיה. הכסף הולך.', { stress: -1 }),
    ],
  },
  {
    key: 'splurge-electronics', type: 'choice', scale: 'major', weight: 2, eligibility: ALL,
    text: t('A shiny gadget you absolutely do not need is on sale and calling your name.', 'גאדג׳ט נוצץ שאתה ממש לא צריך במבצע וקורא בשמך.'),
    options: [
      delta('Treat yourself (−$200)', 'לפנק את עצמך (200$-)', -200, 'Glorious dopamine. Questionable wisdom.', 'דופמין מפואר. חוכמה מוטלת בספק.', { happiness: 7, stress: -3 }),
      none('Walk away', 'ללכת משם', 'Disciplined. A tiny ache of want lingers.', 'ממושמע. כאב קטן של רצון נשאר.', { happiness: -1 }),
    ],
  },
  /* investment majors for the new companies (bets = % of balance) */
  {
    key: 'invest-tortoise', type: 'investment', scale: 'major', weight: 2, eligibility: ALL, companyKey: 'tortoise',
    text: t('A boring-but-safe bond fund, Tortoise Bonds, is open for buy-in.', 'קרן אג״ח משעממת-אבל-בטוחה, Tortoise Bonds, פתוחה להשקעה.'),
    options: [none('Decline', 'לדחות', 'You pass on the snooze-fest.', 'אתה מוותר על פסטיבל הנמנום.'), invest('Invest 10%', 'להשקיע 10%', 10), invest('Invest 25%', 'להשקיע 25%', 25), invest('Invest 50%', 'להשקיע 50%', 50)],
  },
  {
    key: 'invest-voltdrive', type: 'investment', scale: 'major', weight: 2, eligibility: ALL, companyKey: 'voltdrive',
    text: t('VoltDrive Motors is hyping a new model. The chart looks like a heartbeat monitor.', 'VoltDrive Motors מקדמת דגם חדש. הגרף נראה כמו מוניטור דופק.'),
    options: [none('Too volatile', 'תנודתי מדי', 'You sit this rollercoaster out.', 'אתה יושב בצד ברכבת ההרים הזו.'), invest('Invest 10%', 'להשקיע 10%', 10), invest('Invest 25%', 'להשקיע 25%', 25), invest('Invest 50%', 'להשקיע 50%', 50)],
  },
  {
    key: 'invest-byteweave', type: 'investment', scale: 'major', weight: 1, eligibility: ALL, companyKey: 'byteweave',
    text: t('ByteWeave AI is the hottest ticker of the week. FOMO is in the air.', 'ByteWeave AI היא המניה הכי חמה השבוע. פחד-החמצה באוויר.'),
    options: [none('Resist the hype', 'להתנגד להייפ', 'You let the bubble inflate without you.', 'אתה נותן לבועה להתנפח בלעדיך.'), invest('Invest 10%', 'להשקיע 10%', 10), invest('Invest 25%', 'להשקיע 25%', 25), invest('Invest 50%', 'להשקיע 50%', 50)],
  },
  {
    key: 'invest-goldnest', type: 'investment', scale: 'major', weight: 2, eligibility: ALL, companyKey: 'goldnest',
    text: t('GoldNest Holdings offers a defensive safe-haven position. Steady and shiny.', 'GoldNest Holdings מציעה פוזיציית מקלט הגנתית. יציבה ומבריקה.'),
    options: [none('Decline', 'לדחות', 'You keep your cash liquid.', 'אתה משאיר את המזומן נזיל.'), invest('Invest 10%', 'להשקיע 10%', 10), invest('Invest 25%', 'להשקיע 25%', 25), invest('Invest 50%', 'להשקיע 50%', 50)],
  },
  {
    key: 'invest-fizzpop', type: 'investment', scale: 'major', weight: 2, eligibility: ALL, companyKey: 'fizzpop',
    text: t('FizzPop Beverages opens a modest round. Sugar water never goes out of style.', 'FizzPop Beverages פותחת סבב צנוע. מי-סוכר אף פעם לא יוצאים מהאופנה.'),
    options: [none('Decline', 'לדחות', 'You pass on the fizz.', 'אתה מוותר על הבועות.'), invest('Invest 10%', 'להשקיע 10%', 10), invest('Invest 25%', 'להשקיע 25%', 25), invest('Invest 50%', 'להשקיע 50%', 50)],
  },
];
