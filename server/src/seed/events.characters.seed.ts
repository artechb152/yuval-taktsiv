import { t } from './helpers';
import { delta, none, forTags } from './events.seed';

/**
 * Character-specific event lines. These only pull when the active character
 * matches the eligibility (tag or explicit key). NOTE: tuition / daycare /
 * moving-deposit are now scheduled FIXED BILLS on the profile, so they were
 * removed from here to avoid double-charging.
 */
export const characterEvents = [
  /* ============================== TEENAGER ============================== */
  {
    key: 'teen-allowance-advance', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('teen'),
    text: t("You ask your parents for an advance on next week's allowance. Mom raises a career-ending eyebrow.", 'אתה מבקש מההורים מקדמה על דמי הכיס של שבוע הבא. אמא מרימה גבה שמסיימת קריירות.'),
    options: [
      delta('Beg convincingly (+$40)', 'להתחנן בצורה משכנעת (40$+)', 40, 'It works — at the cost of a chore you owe.', 'זה עבד — במחיר מטלה שאתה חייב.', { happiness: 2 }),
      none('Withdraw the request', 'למשוך את הבקשה', 'You retreat with dignity intact.', 'אתה נסוג עם הכבוד שמור.', { happiness: -1 }),
    ],
  },
  {
    key: 'teen-sneaker-drop', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('teen'),
    text: t('Limited-edition sneakers just dropped. Everyone at school will have them.', 'נעלי ספורט במהדורה מוגבלת יצאו. לכולם בבית הספר יהיו.'),
    options: [
      delta('Buy the hype (−$110)', 'לקנות את ההייפ (110$-)', -110, 'Fresh kicks, empty pockets. Worth it for two weeks.', 'נעליים שוות, כיסים ריקים. שווה לשבועיים.', { happiness: 7, stress: -2 }),
      none('Wait for the resale dip', 'לחכות לירידת מחיר', 'Patience. The cool kids pretend to respect it.', 'סבלנות. הילדים הקולים מעמידים פנים שמכבדים.', { happiness: -2 }),
    ],
  },
  {
    key: 'teen-school-dance', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('teen'),
    text: t("There's a school dance. Tickets, an outfit, and the pressure of looking effortless.", 'יש נשף בבית הספר. כרטיסים, תלבושת, והלחץ להיראות בלי מאמץ.'),
    options: [
      delta('Go all out (−$70)', 'ללכת על הכל (70$-)', -70, 'You look amazing. The photos are forever.', 'אתה נראה מדהים. התמונות לנצח.', { happiness: 7, stress: -3 }),
      delta('Keep it low-key (−$25)', 'לשמור על נמוך פרופיל (25$-)', -25, 'Casual cool, budget intact.', 'קוּל רגוע, התקציב שלם.', { happiness: 3 }),
      none('Skip it, game night', 'לוותר, ערב גיימינג', 'You stay home and rank up. No regrets.', 'נשארת בבית ועלית דרגות. בלי חרטות.', { happiness: 1 }),
    ],
  },
  {
    key: 'teen-parents-bailout', type: 'good', scale: 'minor', weight: 1, eligibility: forTags('teen', 'parents-safety-net'),
    text: t('Grandparents visit and slip you $50 "for being a good kid."', 'סבא וסבתא מבקרים ותוחבים לך 50$ ״כי אתה ילד טוב״.'),
    options: [delta('Accept', 'לקבל', 50, 'The original safety net.', 'רשת הביטחון המקורית.', { happiness: 2 })],
  },

  /* ============================== FREELANCER ============================== */
  {
    key: 'freelancer-client-ghosts', type: 'bad', scale: 'minor', weight: 2, eligibility: forTags('freelancer'),
    text: t('A client ghosts a finished $90 invoice. "Payment processing," they lied.', 'לקוח נעלם עם חשבונית גמורה של 90$. ״התשלום בעיבוד,״ הוא שיקר.'),
    options: [delta('Ugh', 'אוף', -90, 'You write it off for now.', 'אתה מוחק את זה בינתיים.', { stress: 3 })],
  },
  {
    key: 'freelancer-big-client', type: 'good', scale: 'minor', weight: 1, eligibility: forTags('freelancer'),
    text: t('A dream client emails with a juicy project and a generous deposit up front.', 'לקוח חלומי שולח מייל עם פרויקט עסיסי ומקדמה נדיבה מראש.'),
    options: [delta('Reply in 4 seconds', 'להשיב תוך 4 שניות', 450, 'Deposit secured. The good chair was worth it.', 'המקדמה הובטחה. הכיסא הטוב היה שווה.', { happiness: 4, stress: -3 })],
  },
  {
    key: 'freelancer-laptop-dies', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('freelancer', 'self-employed'),
    text: t('Your work laptop — your entire livelihood — dies with a sound no laptop should make.', 'הלפטופ של העבודה — כל הפרנסה — מת בצליל ששום לפטופ לא אמור להשמיע.'),
    options: [
      delta('Solid replacement (−$850)', 'תחליף איכותי (850$-)', -850, 'Back in business. Painful but done.', 'חזרת לעסקים. כואב אבל גמור.', { stress: -1 }),
      delta('Cheap stopgap (−$350)', 'מכונת ביניים זולה (350$-)', -350, 'It wheezes through your work.', 'היא מתנשפת דרך העבודה.', { stress: 3 }),
    ],
  },
  {
    key: 'freelancer-scope-creep', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('freelancer'),
    text: t('A client asks for "one tiny extra thing" (the fifth one). Bill it or keep the peace?', 'לקוח מבקש ״עוד דבר קטן אחד״ (החמישי). לגבות או לשמור על השלום?'),
    options: [
      delta('Bill for it (+$120)', 'לגבות על זה (120$+)', 120, 'They grumble but pay. Respect your time.', 'הם מרטנים אבל משלמים. תכבד את הזמן שלך.', { stress: -1, happiness: 1 }),
      none('Do it free, stay liked', 'לעשות בחינם, להישאר אהוד', 'Goodwill banked, resentment too.', 'רצון טוב נצבר, גם טינה.', { happiness: -1, stress: 2 }),
    ],
  },

  /* =========================== SAVING FOR TRIP =========================== */
  {
    key: 'trip-flight-deal', type: 'choice', scale: 'major', weight: 3, eligibility: forTags('saver'),
    text: t('A flash flight sale to your dream destination — 60% off, today only.', 'מבצע טיסות בזק ליעד החלומות — 60% הנחה, היום בלבד.'),
    options: [
      delta('Book it now (−$380)', 'להזמין עכשיו (380$-)', -380, 'THE TRIP IS HAPPENING. Pure joy.', 'הטיול קורה! שמחה טהורה.', { happiness: 10, stress: -3 }),
      delta('Lock the price (−$40)', 'לנעול את המחיר (40$-)', -40, 'A small fee holds the deal. Smart hedge.', 'עמלה קטנה שומרת את הדיל. גידור חכם.', { happiness: 2 }),
      none('Resist, stick to the plan', 'להתאפק, להיצמד לתוכנית', 'Painful, but the long game wins.', 'כואב, אבל המשחק הארוך מנצח.', { happiness: -3, stress: 2 }),
    ],
  },
  {
    key: 'trip-gear-sale', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('saver'),
    text: t('A travel-gear shop has a sale: backpacks, packing cubes, a question-mark neck pillow.', 'חנות ציוד טיולים במבצע: תרמילים, קוביות אריזה, כרית צוואר בצורת סימן שאלה.'),
    options: [
      delta('Essentials only (−$90)', 'רק החיוני (90$-)', -90, 'A proper backpack. Justified.', 'תרמיל אמיתי. מוצדק.', { happiness: 2 }),
      delta('Buy everything (−$220)', 'לקנות הכל (220$-)', -220, 'You now own a question-mark pillow.', 'יש לך עכשיו כרית סימן-שאלה.', { happiness: 4, stress: -1 }),
      none("You'll buy it there", 'תקנה שם', 'Travel light, save now.', 'לטייל קל, לחסוך עכשיו.', { happiness: -1 }),
    ],
  },
  {
    key: 'trip-friends-weekend', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('saver'),
    text: t('Friends plan a spontaneous weekend getaway. Fun, local, and a threat to the trip fund.', 'חברים מתכננים בריחת סופ״ש ספונטנית. כיף, מקומי, ואיום על קרן הטיול.'),
    options: [
      delta('Join them (−$160)', 'להצטרף (160$-)', -160, 'Great memories, smaller fund.', 'זיכרונות מעולים, קרן קטנה יותר.', { happiness: 7, stress: -4 }),
      none('Stay and save', 'להישאר ולחסוך', 'FOMO stings, but the fund grows.', 'פחד-ההחמצה צורב, אבל הקרן גדלה.', { happiness: -3, stress: 2 }),
    ],
  },
  {
    key: 'trip-savings-milestone', type: 'good', scale: 'minor', weight: 1, eligibility: forTags('saver', 'goal-oriented'),
    text: t('Your travel-rewards card pays out a $75 bonus. Discipline rewarded.', 'כרטיס תגמולי הנסיעות מזכה אותך ב-75$ בונוס. המשמעת מתגמלת.'),
    options: [delta('Into the fund', 'לקרן', 75, 'Closer to the airport.', 'קרוב יותר לשדה התעופה.', { happiness: 2 })],
  },

  /* ============================== INTERN ============================== */
  {
    key: 'intern-networking-dinner', type: 'choice', scale: 'major', weight: 3, eligibility: forTags('intern'),
    text: t('Senior colleagues invite you to a "networking dinner" where bread costs extra.', 'עמיתים בכירים מזמינים אותך ל״ארוחת נטוורקינג״ שבה הלחם עולה תוספת.'),
    options: [
      delta('Go and split it (−$55)', 'ללכת ולחלק (55$-)', -55, 'You networked. The wallet did not enjoy it.', 'עשית נטוורקינג. הארנק לא נהנה.', { happiness: 1, stress: -1 }),
      none('Decline, cite "plans"', 'לסרב, לטעון ״תוכניות״', 'You save money and miss the gossip.', 'חסכת כסף והחמצת את הרכילות.', { happiness: -1, stress: 1 }),
    ],
  },
  {
    key: 'intern-dress-code', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('intern'),
    text: t('HR note: the office is "smart casual." Your wardrobe is "owns three shirts."', 'הודעה ממש״א: המשרד ״סמארט קז׳ואל״. המלתחה שלך ״בעל שלוש חולצות״.'),
    options: [
      delta('Buy a proper outfit (−$130)', 'לקנות תלבושת ראויה (130$-)', -130, 'You look employable. Confidence up.', 'אתה נראה ראוי-להעסקה. הביטחון עולה.', { happiness: 3, stress: -2 }),
      delta('One nice shirt (−$40)', 'חולצה יפה אחת (40$-)', -40, 'Rotate it cleverly. Nobody will notice. (They will.)', 'תסובב אותה בחוכמה. אף אחד לא ישים לב. (ישימו.)', { happiness: 1 }),
    ],
  },
  {
    key: 'intern-mentor-lunch', type: 'good', scale: 'minor', weight: 1, eligibility: forTags('intern'),
    text: t('Your mentor buys you lunch and drops genuinely useful advice.', 'המנטור קונה לך צהריים ומפיל עצה באמת שימושית.'),
    options: [delta('Take notes', 'לרשום הערות', 0, 'Free lunch, free wisdom.', 'צהריים חינם, חוכמה חינם.', { happiness: 3, stress: -1 })],
  },
  {
    key: 'intern-stipend-bonus', type: 'good', scale: 'minor', weight: 1, eligibility: forTags('intern'),
    text: t('You crushed a presentation; your supervisor approves a $120 bonus.', 'ריסקת מצגת; המנהל מאשר בונוס של 120$.'),
    options: [delta('Cash it', 'לפדות', 120, 'Validation AND money.', 'הערכה וגם כסף.', { happiness: 3, stress: -2 })],
  },

  /* ============================== STUDENT ============================== */
  {
    key: 'student-textbook', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('student'),
    text: t('A required textbook costs more than your weekly food budget. The professor wrote it. Suspicious.', 'ספר חובה עולה יותר מתקציב האוכל השבועי. המרצה כתב אותו. חשוד.'),
    options: [
      delta('Buy it new (−$95)', 'לקנות חדש (95$-)', -95, 'Pristine pages you\'ll open twice.', 'דפים מבריקים שתפתח פעמיים.', { stress: -1 }),
      delta('Used / shared copy (−$20)', 'עותק משומש (20$-)', -20, "A friend's copy with someone else's notes.", 'עותק של חבר עם הערות של מישהו אחר.', { stress: 1 }),
      none('Just use the library copy', 'להשתמש בעותק הספרייה', 'You camp in the library. Free, if slow.', 'אתה מתנחל בספרייה. חינם, אם כי איטי.', { stress: 3, happiness: -2 }),
    ],
  },
  {
    key: 'student-extra-shift', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('student'),
    text: t('Your part-time job offers a weekend shift. It clashes with study time and your last shred of a social life.', 'העבודה מציעה משמרת סופ״ש. זה מתנגש עם זמן לימודים ועם השריד האחרון של חיי חברה.'),
    options: [
      delta('Take the shift (+$95)', 'לקחת את המשמרת (95$+)', 95, 'Money now, sleep never.', 'כסף עכשיו, שינה לעולם לא.', { health: -4, stress: 3, happiness: -1 }),
      none('Protect study time', 'להגן על זמן הלימודים', 'Your GPA thanks you; your wallet does not.', 'הממוצע מודה לך; הארנק לא.', { stress: -2, happiness: 1 }),
    ],
  },
  {
    key: 'student-free-pizza', type: 'good', scale: 'minor', weight: 2, eligibility: forTags('student'),
    text: t('A campus club event has FREE PIZZA. You care only about the pizza. This is dinner.', 'באירוע מועדון בקמפוס יש פיצה חינם. אכפת לך רק מהפיצה. זאת ארוחת ערב.'),
    options: [delta('Attend "with great interest"', 'להגיע ״בעניין רב״', 15, 'You "save" $15 and learn nothing.', 'אתה ״חוסך״ 15$ ולא לומד כלום.', { happiness: 3 })],
  },

  /* ============================ FAMILY OF 4 ============================ */
  {
    key: 'family-kid-sick', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('family', 'kids'),
    text: t('A kid spikes a fever at 2am. Brave the late-night clinic or wait till morning?', 'לילד עולה חום ב-2 בלילה. להסתכן במרפאה הלילית או לחכות לבוקר?'),
    options: [
      delta('Late-night clinic (−$140)', 'מרפאת לילה (140$-)', -140, 'Peace of mind. Worth every cent.', 'שקט נפשי. שווה כל אגורה.', { stress: -3, happiness: 1 }),
      delta('Fluids, rest, monitor (−$25)', 'נוזלים, מנוחה, מעקב (25$-)', -25, 'You barely sleep. Fever breaks by dawn.', 'בקושי ישנת. החום יורד עד עלות השחר.', { stress: 5, health: -2 }),
    ],
  },
  {
    key: 'family-school-trip', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('family'),
    text: t('A crumpled school-trip form surfaces from a backpack, due tomorrow. Classic.', 'טופס טיול מקומט צץ מתיק, לתשלום מחר. קלאסי.'),
    options: [
      delta('Pay for the full trip (−$85)', 'לשלם על כל הטיול (85$-)', -85, 'Kid is thrilled.', 'הילד מאושר.', { happiness: 3 }),
      delta('Pay + chaperone for a discount (−$40)', 'לשלם + ללוות בהנחה (40$-)', -40, "Cheaper, but now you're counting kids on a bus.", 'זול יותר, אבל עכשיו אתה סופר ילדים באוטובוס.', { happiness: 1, stress: 1 }),
    ],
  },
  {
    key: 'family-appliance-disaster', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('family', 'high-expense'),
    text: t('The washing machine floods the kitchen. With two kids, laundry is not optional.', 'מכונת הכביסה מציפה את המטבח. עם שני ילדים, כביסה היא לא אופציה.'),
    options: [
      delta('Emergency repair (−$180)', 'תיקון חירום (180$-)', -180, 'The plumber whistles, then fixes it.', 'השרברב שורק, ואז מתקן.', { stress: -2 }),
      delta('Laundromat for now (−$45)', 'מכבסה בינתיים (45$-)', -45, 'Hauling laundry across town with kids. Adventure!', 'גורר כביסה ברחבי העיר עם ילדים. הרפתקה!', { stress: 4, happiness: -2 }),
    ],
  },

  /* ======================= COUPLE BEFORE MOVING ======================= */
  {
    key: 'couple-broker-fee', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('couple'),
    text: t('The broker wants a fee for the heroic act of unlocking a door and saying "nice, right?"', 'המתווך רוצה דמי תיווך על המעשה ההירואי של פתיחת דלת ואמירת ״נחמד, נכון?״'),
    options: [
      delta('Pay the fee (−$500)', 'לשלם דמי תיווך (500$-)', -500, 'Highway robbery, legally.', 'שוד לאור יום, חוקי.', { stress: 2 }),
      delta('Haggle it down (−$350)', 'להתמקח למטה (350$-)', -350, 'You claw back $150. Small victory.', 'גרפת בחזרה 150$. ניצחון קטן.', { stress: -1, happiness: 1 }),
    ],
  },
  {
    key: 'couple-nice-couch', type: 'choice', scale: 'major', weight: 3, eligibility: forTags('couple'),
    text: t('You spot THE couch. Perfect. Expensive. Your partner gives you an unreadable look.', 'אתם רואים את הספה. מושלמת. יקרה. בן/בת הזוג נותן/ת מבט בלתי קריא.'),
    options: [
      delta('Buy the dream couch (−$650)', 'לקנות את ספת החלומות (650$-)', -650, 'Magnificent. Reckless. Comfortable.', 'מפוארת. פזיזה. נוחה.', { happiness: 8, stress: -2 }),
      delta('Compromise, decent one (−$250)', 'להתפשר על סבירה (250$-)', -250, 'Good enough, and you can still afford the move.', 'מספיק טובה, ועדיין אפשר לממן את המעבר.', { happiness: 4 }),
      none('Keep the old couch', 'להשאיר את הספה הישנה', 'It has character (and a mystery stain).', 'יש לה אופי (וכתם מסתורי).', { happiness: -1 }),
    ],
  },
  {
    key: 'couple-packing-supplies', type: 'bad', scale: 'minor', weight: 2, eligibility: forTags('couple', 'moving'),
    text: t('Boxes, tape, and an absurd amount of bubble wrap. Moving costs nickel-and-dime you.', 'קרטונים, סלוטייפ וכמות אבסורדית של נייר בועות. המעבר מנקז אותך בקטן.'),
    options: [delta('Stock up', 'למלא מלאי', -35, 'Organized chaos.', 'כאוס מאורגן.', { stress: 1 })],
  },

  /* ============================ MINUS / IN THE RED ============================ */
  {
    key: 'minus-overdraft-event', type: 'bad', scale: 'minor', weight: 2, eligibility: forTags('debt', 'overdraft'),
    text: t('The bank, sensing weakness, slaps you with another overdraft fee.', 'הבנק, שחש בחולשה, מצליף בך עוד עמלת מינוס.'),
    options: [delta('Grit teeth', 'לחרוק שיניים', -30, 'The bank wins again.', 'הבנק מנצח שוב.', { stress: 4 })],
  },
  {
    key: 'minus-debt-collector', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('debt'),
    text: t('A debt collector calls during dinner with the warmth of a tax audit.', 'גובה חובות מתקשר בארוחת ערב בחמימות של ביקורת מס.'),
    options: [
      delta('Make a partial payment (−$120)', 'תשלום חלקי (120$-)', -120, 'Chipping away at the mountain. It helps.', 'מכרסם בהר. זה עוזר.', { stress: -2 }),
      delta('Negotiate a smaller plan (−$50)', 'להסדיר תוכנית קטנה (50$-)', -50, 'Less now, more dread later.', 'פחות עכשיו, יותר חרדה אחר כך.', { stress: 1 }),
    ],
  },
  {
    key: 'minus-side-hustle-win', type: 'choice', scale: 'major', weight: 3, eligibility: forTags('debt'),
    text: t('A genuine money-making opportunity appears: a hard weekend of work pays $300.', 'הזדמנות אמיתית להרוויח כסף: סופ״ש קשה של עבודה משלם 300$.'),
    options: [
      delta('Grind it out (+$300)', 'לעבוד על זה (300$+)', 300, 'Exhausting, but real progress toward zero.', 'מתיש, אבל התקדמות אמיתית לכיוון האפס.', { health: -5, stress: 2 }),
      none('Too tired this time', 'עייף מדי הפעם', 'You rest, and the chance walks away.', 'נחת, וההזדמנות הולכת.', { stress: 1 }),
    ],
  },
  {
    key: 'minus-sell-belongings', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('debt'),
    text: t('You eye your stuff. Selling a few things could claw back real cash.', 'אתה בוחן את החפצים שלך. למכור כמה דברים יכול להחזיר מזומן אמיתי.'),
    options: [
      delta('Sell a bunch (+$240)', 'למכור כמה (240$+)', 240, 'Sad to see them go, but the cash relieves real pressure.', 'עצוב להיפרד, אבל המזומן מקל על לחץ אמיתי.', { happiness: -4, stress: -3 }),
      none('Keep your things', 'לשמור על החפצים', 'You hold on to them — and to the debt.', 'אתה נשאר איתם — ועם החוב.', { stress: 1 }),
    ],
  },
  {
    key: 'minus-payday-loan-trap', type: 'choice', scale: 'major', weight: 2, eligibility: forTags('debt', 'overdraft'),
    text: t('A flashy ad offers a "quick payday loan!" The interest rate is in microscopic screaming-red font.', 'פרסומת נוצצת מציעה ״הלוואת אקספרס!״ הריבית בפונט מיקרוסקופי אדום-צורח.'),
    options: [
      delta('Take the quick cash (+$200)', 'לקחת מזומן מהיר (200$+)', 200, "Money now! The debt spiral whispers your name.", 'כסף עכשיו! מערבולת החובות לוחשת את שמך.', { stress: 6, happiness: -1 }),
      none('Run from the trap', 'לברוח מהמלכודת', 'You dodge a financial bullet. Broke, but free-er.', 'חמקת מכדור פיננסי. מרושש, אבל חופשי יותר.', { stress: -2, happiness: 1 }),
    ],
  },
  {
    key: 'minus-debt-forgiveness', type: 'good', scale: 'minor', weight: 1, eligibility: forTags('debt'),
    text: t('A hardship program forgives $150 of what you owe. A rare break.', 'תוכנית סיוע מוחקת 150$ מהחוב שלך. הפוגה נדירה.'),
    options: [delta('Accept gratefully', 'לקבל בהכרת תודה', 150, 'A small weight lifts off your chest.', 'משקל קטן יורד מהחזה.', { stress: -5, happiness: 3 })],
  },
];
