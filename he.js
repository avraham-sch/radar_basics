// Hebrew for all the pages (tree, playground, operator skills, the bias pages), and the button that switches the language.
// The pages load it after the data files and before their own script.
//
// HE: 'the English exactly as on the page': 'the Hebrew'. {} = a value the page fills in, in the same order.
// Whatever is missing here shows in English; `node check-he.js` lists it.
const HE = {
  // ---------- tree.html ----------
  "Radar trade-off tree": "עץ הפשרות של המכ״ם",
  "Radar physics and electronics": "הפיזיקה והאלקטרוניקה של המכ״ם",
  "try it in the playground →": "לנסות במגרש המשחקים ←",
  "the physics and electronics behind it →": "הפיזיקה והאלקטרוניקה שמאחורי זה ←",
  "← trade-off tree": "→ עץ הפשרות",
  "a knob you choose": "כפתור שאתם בוחרים",
  "a processing choice": "בחירה בעיבוד",
  "the target": "המטרה",
  "in between": "שלב ביניים",
  "what you get": "מה שמקבלים",
  "the target (not your choice)": "המטרה (לא בחירה שלכם)",
  "nature (you cannot change it, only use it)": "טבע (אי אפשר לשנות אותו, רק להשתמש בו)",
  "electronics (a part inside the radar)": "אלקטרוניקה (חלק בתוך המכ״ם)",
  "more gives more ·": "יותר נותן יותר ·",
  "more gives less ·": "יותר נותן פחות ·",
  "green = good": "ירוק = טוב",
  "red = bad": "אדום = רע",
  "Basics:": "יסודות:",
  "Point at a bubble to see what it touches. Click it to learn what it is and watch the clips. On a knob, press \"turn it up\" to see what gets better and what gets worse.":
    "הצביעו על בועה כדי לראות על מה היא משפיעה. לחצו עליה כדי ללמוד מה היא ולצפות בקטעים. בכפתור, לחצו על \"להגדיל\" כדי לראות מה משתפר ומה נפגע.",
  "The whole tree is shown. Pinch, or use + and −, to zoom. Tap a bubble or a path to highlight it. Tap it again to open it.":
    "כל העץ מוצג. צבטו, או השתמשו ב־+ וב־−, כדי להגדיל ולהקטין. הקישו על בועה או על מסלול כדי להדגיש אותו. הקישו שוב כדי לפתוח אותו.",
  "Zoom in": "להגדיל",
  "Zoom out": "להקטין",
  "An arrow means \"this decides that\". Click a bubble on the left or right to learn what it is and watch the clips. Click one in the middle to go to it in your trade-off tree.":
    "חץ פירושו \"זה קובע את זה\". לחצו על בועה משמאל או מימין כדי ללמוד מה היא ולצפות בקטעים. לחצו על בועה באמצע כדי לעבור אליה בעץ הפשרות.",
  "Nature": "טבע",
  "In your trade-off tree": "בעץ הפשרות שלכם",
  "Electronics": "אלקטרוניקה",
  "Close (Esc)": "סגירה (Esc)",
  "Watch": "לצפייה",
  "This copy comes without the videos. With internet, the line below opens this clip on YouTube.":
    "בעותק הזה אין סרטונים. כשיש אינטרנט, השורה שמתחת פותחת את הקטע הזה ב־YouTube.",
  "The clips belong to the people who made them. The line under the picture opens the whole video on YouTube.":
    "הקטעים שייכים למי שיצר אותם. השורה שמתחת לתמונה פותחת את הסרטון המלא ב־YouTube.",
  "other channel": "ערוץ אחר",
  "→": "←",
  "←": "→",
  "better": "שיפור",
  "worse": "הרעה",
  "it depends": "תלוי",
  "Not counted:": "לא נספר:",
  "Turning it up ▲": "מגדילים ▲",
  "Turning it down ▼": "מקטינים ▼",
  "\"It depends\" means one path makes it better and another makes it worse; the real answer depends on the numbers.":
    "\"תלוי\" פירושו שמסלול אחד משפר ומסלול אחר פוגע; התשובה האמיתית תלויה במספרים.",
  "Clear (Esc)": "ניקוי (Esc)",
  "bigger is better": "גדול יותר = טוב יותר",
  "smaller is better": "קטן יותר = טוב יותר",
  "The catch": "המלכוד",
  "▲ turn it up": "▲ להגדיל",
  "▼ turn it down": "▼ להקטין",
  "What it changes": "על מה זה משפיע",
  "What changes it": "מה משפיע על זה",
  "a connection": "קשר",
  "(cancelled by processing)": "(מתבטל בעיבוד)",
  "More <b>{}</b> gives <b>{} {}</b>.": "עלייה ב<b>{}</b> מביאה ל<b>{} ב{}</b>.",
  "more": "עלייה",
  "less": "ירידה",
  "That's <b class=\"say {}\">{}</b>.": "זה <b class=\"say {}\">{}</b>.",
  "good": "טוב",
  "bad": "רע",
  "a basic idea": "רעיון בסיסי",
  "Most bubbles lean on this one.": "רוב הבועות נשענות על הרעיון הזה.",

  // ---------- words inside formulas ----------
  "(not": "(ולא",
  "compression": "דחיסה",
  "plain pulse:": "פולס פשוט:",
  "power per m": "הספק ל־m",
  "there and back:": "הלוך וחזור:",
  "in step": "מתואמים",
  "out of step": "הפוכים",
  "metal ball:": "כדור מתכת:",
  "dB lost per km": "הפסד ב־dB לכל km",
  "(until it saturates)": "(עד הרוויה)",
  "crystal": "גביש",

  // ---------- playground.html ----------
  "Radar playground": "מגרש המשחקים של המכ״ם",
  "Radar type:": "סוג המכ״ם:",
  "pulsed": "פולסים",
  "Start from:": "להתחיל מ:",
  "air-traffic radar": "מכ״ם תעופה",
  "car radar (Bruner's numbers)": "מכ״ם רכב (המספרים של Bruner)",
  "make this the baseline": "לקבוע כנקודת השוואה",
  "start this topic over": "להתחיל את הנושא מחדש",
  "A card turns green when its result gets better than the baseline, red when it gets worse.":
    "כרטיס נצבע בירוק כשהתוצאה שלו טובה יותר מנקודת ההשוואה, ובאדום כשהיא גרועה יותר.",
  "How far away?": "כמה רחוק?",
  "How fast?": "כמה מהר?",
  "Where things are": "איפה הדברים נמצאים",
  "Echo along range (after the matched filter)": "ההד לאורך הטווח (אחרי המסנן המתואם)",
  "Antenna beam": "אלומת האנטנה",
  "Speed spectrum (FFT over the pulses)": "ספקטרום המהירות (FFT על הפולסים)",
  "Written from textbook formulas, following the ideas in Marshall Bruner's videos (\"Distance or speed?\" follows 3Blue1Brown's video on the uncertainty principle). The numbers are rough: the antenna is a square array of N × N elements, there are no losses besides air and rain, and the detection chance uses North's approximation for a steady target.":
    "נכתב מנוסחאות של ספרי לימוד, לפי הרעיונות בסרטונים של Marshall Bruner (הנושא \"מרחק או מהירות?\" לפי הסרטון של 3Blue1Brown על עקרון אי־הוודאות). המספרים מקורבים: האנטנה היא מערך ריבועי של N × N אלמנטים, אין הפסדים מלבד אוויר וגשם, וסיכוי הגילוי מחושב לפי הקירוב של North למטרה יציבה.",
  "Antenna & transmitter": "אנטנה ומשדר",
  "Waveform": "צורת הגל",
  "Processing": "עיבוד",
  "The targets": "המטרות",
  "Elements per side": "אלמנטים בכל צלע",
  "Steer the beam": "הטיית האלומה",
  "Chirp time": "זמן הצ׳ירפ",
  "Pulses (chirps) per look": "פולסים (צ׳ירפים) בכל מבט",
  "Receiver noise figure": "ספרת הרעש של המקלט",
  "Weather": "מזג אוויר",
  "Target 1 distance": "מרחק מטרה 1",
  "Target 1 size": "גודל מטרה 1",
  "Target 1 speed": "מהירות מטרה 1",
  "Target speed": "מהירות המטרה",
  "Target 2 is farther by": "מטרה 2 רחוקה יותר ב־",
  "Target 2 is to the side by": "מטרה 2 מוסטת הצידה ב־",
  "Target 2 size": "גודל מטרה 2",
  "Target 2 speed": "מהירות מטרה 2",
  "uniform": "אחיד",
  "off": "כבויה",
  "on (chirp)": "פועלת (צ׳ירפ)",
  "clear air": "אוויר צלול",
  "light rain": "גשם קל",
  "heavy rain": "גשם כבד",
  "Open in the trade-off tree": "לפתוח בעץ הפשרות",
  "{} per second": "{} בשנייה",
  "practically never": "כמעט אף פעם",
  "one every {} {}": "אחת ל־{} {}",
  "years": "שנים",
  "days": "ימים",
  "hours": "שעות",
  "minutes": "דקות",
  "seconds": "שניות",
  "(target 1)": "(מטרה 1)",
  "{} at {}": "{} במרחק של {}",
  "none": "אין",
  "{} better than baseline": "{} שיפור לעומת נקודת ההשוואה",
  "{} worse than baseline": "{} הרעה לעומת נקודת ההשוואה",
  "wavelength {}": "אורך גל {}",
  "antenna {} wide ({}×{} elements)": "אנטנה ברוחב {} ({}×{} אלמנטים)",
  "antenna gain {} dB": "הגבר האנטנה {} dB",
  "signal-to-noise of {}: {}": "יחס אות לרעש של {}: {}",
  "blind": "עיוור",
  "average power {}": "הספק ממוצע {}",
  "air & rain loss at {}: {} dB": "הפסדי אוויר וגשם עד {}: {} dB",
  "distance blur × speed blur = {}": "טשטוש המרחק × טשטוש המהירות = {}",
  "{} million": "{} מיליון",
  "In the tree:": "בעץ:",
  "The pulse is longer than the time between pulses: impossible. Shorten the pulse or lower the pulse rate.":
    "הפולס ארוך מהזמן שבין הפולסים: בלתי אפשרי. קצרו את הפולס או הורידו את קצב הפולסים.",
  "Without compression the bandwidth is set by the pulse: B ≈ 1/τ.":
    "בלי דחיסה, הפולס קובע את רוחב הסרט: B ≈ 1/τ.",
  "Compression ratio Bτ = {}.": "יחס הדחיסה: Bτ = {}.",
  "An FMCW radar sends and listens at the same time, so it has no blind zone. Each chirp lasts T_c.":
    "מכ״ם FMCW משדר ומקשיב בו־זמנית, ולכן אין לו אזור עיוור. כל צ׳ירפ נמשך T_c.",
  "target 1": "מטרה 1",
  "target": "מטרה",
  "{}?": "{}?",
  "plane {}": "מטוס {}",
  "echo": "הד",
  "distance": "מרחק",
  "range": "טווח",
  "angle": "זווית",
  "speed (towards the radar is +)": "מהירות (פלוס = לכיוון המכ״ם)",
  "dB above noise": "dB מעל הרעש",
  "threshold": "סף",
  "unambiguous range": "טווח חד־משמעי",
  "detection range": "טווח הגילוי",
  "can detect {} out to {} →": "→ אפשר לגלות את {} עד {}",
  "Blurred by {}.": "טשטוש של {}.",
  "Two separate echoes: you know where each plane is.": "שני הדים נפרדים: יודעים איפה כל מטוס.",
  "One blob: you cannot say where the planes are.": "כתם אחד: אי אפשר לומר איפה המטוסים.",
  "(A real radar would still be sending when they come back, and not hear them.)":
    "(מכ״ם אמיתי עוד היה משדר כשהם חוזרים, ולא היה שומע אותם.)",
  "That is wider than this whole picture: it says nothing about the speeds.":
    "זה רחב יותר מכל התמונה: זה לא אומר כלום על המהירויות.",
  "Too much: you cannot say how fast the planes fly.": "יותר מדי: אי אפשר לומר כמה מהר המטוסים טסים.",
  "Sharp lines. <span class=\"warn\">But each speed repeats every {}, and the radar cannot tell which copy is real (the dots).</span>":
    "קווים חדים. <span class=\"warn\">אבל כל מהירות חוזרת על עצמה כל {}, והמכ״ם לא יכול לדעת איזה העתק אמיתי (הנקודות).</span>",
  "Two separate peaks: you know how fast each plane flies.": "שני שיאים נפרדים: יודעים כמה מהר כל מטוס טס.",
  "Green: how far {} can be detected (90% chance). Red: blind zone. Yellow: past this line, echoes get mixed up.":
    "ירוק: עד איזה מרחק אפשר לגלות את {} (סיכוי של 90%). אדום: האזור העיוור. צהוב: מעבר לקו הזה ההדים מתערבבים.",
  "A target is beyond the unambiguous range, so it shows up at the wrong distance (hollow circle).":
    "יש מטרה מעבר לטווח החד־משמעי, ולכן היא מופיעה במרחק הלא נכון (עיגול חלול).",
  "The target is beyond the unambiguous range, so it shows up at the wrong distance (hollow circle).":
    "המטרה נמצאת מעבר לטווח החד־משמעי, ולכן היא מופיעה במרחק הלא נכון (עיגול חלול).",
  "Target 1 is inside the blind zone: the radar is still transmitting when its echo comes back.":
    "מטרה 1 בתוך האזור העיוור: המכ״ם עדיין משדר כשההד שלה חוזר.",
  "The target is inside the blind zone: the radar is still transmitting when its echo comes back.":
    "המטרה בתוך האזור העיוור: המכ״ם עדיין משדר כשההד שלה חוזר.",
  "The echo sticks out above the yellow line: the target is detected.": "ההד בולט מעל הקו הצהוב: המטרה התגלתה.",
  "The echo stays under the yellow line: the target is missed.": "ההד נשאר מתחת לקו הצהוב: המטרה הוחמצה.",
  "Both echoes stay under the yellow line: neither target is detected.":
    "שני ההדים נשארים מתחת לקו הצהוב: אף מטרה לא התגלתה.",
  "One blob: the targets are closer than the range resolution ({}), so their echoes merge into one.":
    "כתם אחד: המטרות קרובות זו לזו יותר מרזולוציית הטווח ({}), ולכן ההדים שלהן מתמזגים לאחד.",
  "Two separate peaks above the line: both targets are detected and told apart.":
    "שני שיאים נפרדים מעל הקו: שתי המטרות התגלו, ואפשר להפריד ביניהן.",
  "Only target {} sticks out above the line; target {} is too weak.":
    "רק מטרה {} בולטת מעל הקו; מטרה {} חלשה מדי.",
  "Look for it in the sidelobes of target 1.": "חפשו אותה באונות הצד של מטרה 1.",
  "Something else also pokes above the line (noise, or a side lobe of an echo): each such spike is a false alarm.":
    "משהו נוסף מציץ מעל הקו (רעש, או אונת צד של הד): כל קפיצה כזאת היא אזעקת שווא.",
  "Beamwidth {}°, about {} wide at {}.": "רוחב האלומה {}°, בערך {} במרחק של {}.",
  "Target 2 is inside the beam: by angle the two cannot be told apart.":
    "מטרה 2 בתוך האלומה: אי אפשר להפריד בין השתיים לפי זווית.",
  "Target 2 is outside the beam: they can be told apart by angle.":
    "מטרה 2 מחוץ לאלומה: אפשר להפריד ביניהן לפי זווית.",
  "Grating lobe! A full-strength copy of the beam points elsewhere.":
    "אונת סריג! העתק של האלומה, בעוצמה מלאה, מצביע לכיוון אחר.",
  "Strongest sidelobe: {} dB.": "אונת הצד החזקה ביותר: {} dB.",
  "Target 1 really moves at {} but looks like {}: too fast, the speed wraps around.":
    "מטרה 1 נעה באמת במהירות {} אבל נראית כמו {}: מהר מדי, המהירות מתקפלת.",
  "Target 2 really moves at {} but looks like {}: too fast, the speed wraps around.":
    "מטרה 2 נעה באמת במהירות {} אבל נראית כמו {}: מהר מדי, המהירות מתקפלת.",
  "The target really moves at {} but looks like {}: too fast, the speed wraps around.":
    "המטרה נעה באמת במהירות {} אבל נראית כמו {}: מהר מדי, המהירות מתקפלת.",
  "Speed resolution {}; speeds between ±{} are measured without confusion.":
    "רזולוציית המהירות {}; מהירויות בתחום ±{} נמדדות בלי בלבול.",
  "The two speeds are closer than the resolution: one peak.": "שתי המהירויות קרובות יותר מהרזולוציה: שיא אחד.",
  "Two different speeds: two peaks.": "שתי מהירויות שונות: שני שיאים.",
  "How far?": "כמה רחוק?",
  "How far away can the radar see a target?": "עד איזה מרחק המכ״ם יכול לראות מטרה?",
  "Raise the transmit power. 16 times more power only about doubles the detection range: it follows the fourth root of the power.":
    "הגדילו את הספק השידור. הספק גדול פי 16 רק מכפיל בערך את טווח הגילוי: הטווח הולך לפי השורש הרביעי של ההספק.",
  "Add pulses per look: more energy lands on the target, so it reaches farther, but each look takes longer.":
    "הוסיפו פולסים בכל מבט: יותר אנרגיה מגיעה למטרה, ולכן רואים רחוק יותר, אבל כל מבט נמשך יותר זמן.",
  "Make the target smaller (a drone is about 0.01 m²) and watch the green zone shrink.":
    "הקטינו את המטרה (רחפן הוא בערך 0.01 m²) וראו איך האזור הירוק מתכווץ.",
  "False alarms or misses?": "אזעקות שווא או החמצות?",
  "Where should the detection line go: more false alarms, or more missed targets?":
    "איפה לשים את קו הגילוי: יותר אזעקות שווא, או יותר מטרות שהוחמצו?",
  "Lower the threshold until noise pokes above the yellow line: each spike is a false alarm.":
    "הורידו את הסף עד שרעש מציץ מעל הקו הצהוב: כל קפיצה היא אזעקת שווא.",
  "Raise it again: fewer false alarms, but the chance of missing the target goes up.":
    "העלו אותו שוב: פחות אזעקות שווא, אבל הסיכוי להחמיץ את המטרה עולה.",
  "Move the target closer: a stronger echo lets you have both few misses and few false alarms.":
    "קרבו את המטרה: הד חזק יותר מאפשר גם מעט החמצות וגם מעט אזעקות שווא.",
  "How narrow is the beam, and where does it leak?": "כמה צרה האלומה, ולאן היא דולפת?",
  "Add elements: the beam narrows until target 2 falls outside it.":
    "הוסיפו אלמנטים: האלומה נעשית צרה יותר, עד שמטרה 2 יוצאת ממנה.",
  "Switch the taper from uniform to Hann: the side lobes drop, but the main beam gets wider.":
    "העבירו את המשקול מאחיד ל־Hann: אונות הצד יורדות, אבל האלומה הראשית מתרחבת.",
  "Spread the elements wider than 1 λ: a grating lobe appears (a full-strength copy of the beam).":
    "הרחיקו את האלמנטים זה מזה ביותר מ־1 λ: מופיעה אונת סריג (העתק של האלומה בעוצמה מלאה).",
  "Steer the beam to 60°: it gets wider.": "הטו את האלומה ל־60°: היא מתרחבת.",
  "Low or high frequency, with the same size antenna?": "תדר נמוך או גבוה, עם אנטנה באותו גודל?",
  "Raise the frequency: the same antenna makes a sharper beam with more gain, so it sees farther.":
    "העלו את התדר: אותה אנטנה יוצרת אלומה חדה יותר עם הגבר גדול יותר, ולכן רואים רחוק יותר.",
  "Now set the weather to heavy rain: at high frequency the rain swallows the signal.":
    "עכשיו שנו את מזג האוויר לגשם כבד: בתדר גבוה הגשם בולע את האות.",
  "Watch the speed picture: at high frequency the target's speed starts to wrap around.":
    "שימו לב לתמונת המהירות: בתדר גבוה מהירות המטרה מתחילה להתקפל.",
  "Distance or speed?": "מרחק או מהירות?",
  "One pulse, two planes: do you want to know where they are, or how fast they fly?":
    "פולס אחד, שני מטוסים: מה תרצו לדעת, איפה הם או כמה מהר הם טסים?",
  "Slowly make the pulse longer. The speed picture gets sharper, and the distance picture blurs.":
    "האריכו את הפולס לאט. תמונת המהירות מתחדדת, ותמונת המרחק מיטשטשת.",
  "Look for a pulse width with two clear peaks in both pictures. There is none: the two blurs multiplied always give the same number.":
    "חפשו רוחב פולס עם שני שיאים ברורים בשתי התמונות. אין כזה: מכפלת שני הטשטושים תמיד נותנת אותו מספר.",
  "Go back to 1 µs and raise the pulses per look to 64. Now both pictures are sharp: this is how real radars get around it.":
    "חזרו ל־1 µs והעלו את מספר הפולסים בכל מבט ל־64. עכשיו שתי התמונות חדות: כך מכ״מים אמיתיים עוקפים את הבעיה.",
  "It has a price: every speed shows up many times. The <a href=\"#prf\">Pulse rate</a> tab is about that.":
    "יש לזה מחיר: כל מהירות מופיעה הרבה פעמים. על זה מדברת הלשונית <a href=\"#prf\">קצב הפולסים</a>.",
  "Two planes fly one behind the other. When does the radar see two echoes instead of one?":
    "שני מטוסים טסים זה אחרי זה. מתי המכ״ם רואה שני הדים ולא אחד?",
  "Shorten the pulse until the blob splits in two. Then check the detection range: a short pulse carries less energy.":
    "קצרו את הפולס עד שהכתם מתפצל לשניים. אחר כך בדקו את טווח הגילוי: פולס קצר נושא פחות אנרגיה.",
  "Make the pulse long again, switch pulse compression on and raise the bandwidth: fine resolution with a long pulse.":
    "האריכו שוב את הפולס, הפעילו דחיסת פולס והגדילו את רוחב הסרט: רזולוציה עדינה עם פולס ארוך.",
  "Watch the blind range: while a long pulse is going out, the radar cannot listen.":
    "שימו לב לטווח העיוור: כל עוד פולס ארוך יוצא, המכ״ם לא יכול להקשיב.",
  "Pulse rate: get the distance right, or the speed?": "קצב הפולסים: לדייק במרחק או במהירות?",
  "The plane flies at 120 m/s but the radar reads a wrong speed. Raise the pulse rate until the speed is right.":
    "המטוס טס במהירות 120 m/s אבל המכ״ם קורא מהירות שגויה. העלו את קצב הפולסים עד שהמהירות נכונה.",
  "Now look at the distance line: the plane shows up at the wrong distance (hollow circle).":
    "עכשיו הביטו בקו המרחק: המטוס מופיע במרחק הלא נכון (עיגול חלול).",
  "No single pulse rate gets both right for this plane. Real radars switch between several rates.":
    "אין קצב פולסים אחד שנותן את שניהם נכון למטוס הזה. מכ״מים אמיתיים עוברים בין כמה קצבים.",
  "Two cars at the same distance drive at almost the same speed. When can the radar tell them apart?":
    "שתי מכוניות באותו מרחק נוסעות כמעט באותה מהירות. מתי המכ״ם יכול להפריד ביניהן?",
  "Add chirps per look until the two peaks separate. Notice that each look takes longer.":
    "הוסיפו צ׳ירפים בכל מבט עד ששני השיאים נפרדים. שימו לב שכל מבט נמשך יותר זמן.",
  "Make the chirps shorter: the speed limit goes up, but the peaks merge again.":
    "קצרו את הצ׳ירפים: גבול המהירות עולה, אבל השיאים מתמזגים שוב.",
  "Car radar bandwidth": "רוחב הסרט במכ״ם רכב",
  "Car radar: what does more bandwidth buy, and what does it cost?":
    "מכ״ם רכב: מה נותן רוחב סרט גדול יותר, ומה המחיר?",
  "Raise the bandwidth until the two echoes separate.": "הגדילו את רוחב הסרט עד ששני ההדים נפרדים.",
  "Keep raising it: the maximum distance shrinks, and past it the car shows up at the wrong distance.":
    "המשיכו להגדיל: המרחק המרבי מתכווץ, ומעבר לו המכונית מופיעה במרחק הלא נכון.",
  "Raise the ADC sample rate, or make the chirp longer, to win the distance back.":
    "העלו את קצב הדגימה, או האריכו את הצ׳ירפ, כדי להחזיר את המרחק.",
  "Everything": "הכול",
  "Everything at once": "הכול ביחד",
  "All the knobs together. Pick a radar type and a starting point, then explore freely.":
    "כל הכפתורים ביחד. בחרו סוג מכ״ם ונקודת התחלה, וחקרו בחופשיות.",

  // ---------- bubbles, links and clips (tree-data.js, physics-data.js) ----------
  "Antenna size": "גודל האנטנה",
  "How big the antenna (or the whole array) is. A bigger antenna focuses the energy into a tighter beam and catches more of the echo.":
    "כמה גדולה האנטנה (או המערך כולו). אנטנה גדולה יותר מרכזת את האנרגיה לאלומה צרה יותר, ותופסת יותר מההד.",
  "Bigger antennas are heavier, cost more and are hard to fit on a car bumper, a drone or a mast.":
    "אנטנות גדולות כבדות ויקרות יותר, וקשה להתקין אותן על פגוש של מכונית, על רחפן או על תורן.",
  "Bigger antenna, narrower beam": "אנטנה גדולה יותר, אלומה צרה יותר",
  "Antenna gain": "הגבר האנטנה",
  "Effective aperture $A_e$": "המפתח האפקטיבי $A_e$",
  "Element spacing": "מרווח בין האלמנטים",
  "In a phased array: the distance between neighbouring antenna elements. The beam is steered by giving each element a small phase shift.":
    "במערך מופע (phased array): המרחק בין אלמנטים שכנים באנטנה. מכוונים את האלומה בעזרת הזזת פאזה קטנה בכל אלמנט.",
  "Space the elements more than half a wavelength apart and copies of the main beam (\"grating lobes\") appear in other directions. It is the same thing as aliasing when you sample too slowly.":
    "אם המרווח בין האלמנטים גדול מחצי אורך גל, מופיעים העתקים של האלומה הראשית בכיוונים אחרים: \"אונות סריג\" (grating lobes). זו אותה תופעה כמו קיפול (aliasing) כשדוגמים לאט מדי.",
  "How a phased array steers its beam": "איך מערך מופע מכוון את האלומה",
  "Spacing and beamwidth": "המרווח ורוחב האלומה",
  "Grating lobes are aliasing in space": "אונות סריג הן קיפול (aliasing) במרחב",
  "Taper": "משקול (taper)",
  "Turning down the outer elements of the array (or the edges of a block of samples before an FFT) with a window shape such as Hann, Hamming or Taylor.":
    "החלשה של האלמנטים בקצות המערך (או של קצות קטע הדגימות לפני FFT) לפי צורת חלון, כמו Hann, Hamming או Taylor.",
  "Lower sidelobes, but the main beam gets wider and you lose a little gain. In hardware every element needs its own amplitude control.":
    "אונות הצד נמוכות יותר, אבל האלומה הראשית מתרחבת ומאבדים קצת הגבר. בחומרה, כל אלמנט צריך בקרת עוצמה משלו.",
  "Why sidelobes are a problem": "למה אונות צד הן בעיה",
  "The tapering trade-off": "הפשרה שבמשקול",
  "Tapering in real hardware": "משקול בחומרה אמיתית",
  "Frequency": "תדר",
  "The carrier frequency the radar transmits on. The wavelength is $\\lambda = c/f_c$, so higher frequency means shorter waves (a 77 GHz car radar has $\\lambda \\approx 3.9$ mm).":
    "התדר הנושא שבו המכ״ם משדר. אורך הגל הוא $\\lambda = c/f_c$, ולכן תדר גבוה יותר פירושו גלים קצרים יותר (למכ״ם רכב ב־77 GHz יש $\\lambda \\approx 3.9$ מ״מ).",
  "Higher frequency gives a sharper beam and more gain from the same antenna, and finer speed measurement. But air and rain soak up more of it, and the fastest speed you can measure without confusion goes down.":
    "תדר גבוה יותר נותן אלומה חדה יותר והגבר גדול יותר מאותה אנטנה, ומדידת מהירות עדינה יותר. אבל האוויר והגשם בולעים ממנו יותר, והמהירות הגבוהה ביותר שאפשר למדוד בלי בלבול יורדת.",
  "Losses grow with frequency": "ההפסדים גדלים עם התדר",
  "Wavelength and velocity resolution": "אורך הגל ורזולוציית המהירות",
  "Maximum measurable speed": "המהירות המרבית שאפשר למדוד",
  "Receiver noise": "רעש המקלט",
  "Every receiver adds some hiss of its own. The noise figure $F$ says how much worse it is than a perfect receiver. The first amplifier (the low-noise amplifier, LNA) matters most.":
    "כל מקלט מוסיף קצת רחש משלו. ספרת הרעש $F$ אומרת בכמה הוא גרוע ממקלט מושלם. המגבר הראשון (מגבר דל־רעש, LNA) הוא החשוב ביותר.",
  "A quieter receiver (a better LNA, cooling) costs money, and nothing gets below the thermal noise floor $kT$.":
    "מקלט שקט יותר (LNA טוב יותר, קירור) עולה כסף, ושום דבר לא יורד מתחת לרצפת הרעש התרמי $kT$.",
  "Where receiver noise comes from": "מאיפה מגיע הרעש של המקלט",
  "Noise figure and the LNA": "ספרת הרעש וה־LNA",
  "Transmit power": "הספק השידור",
  "How much power the transmitter sends out. More power, stronger echo, so you can see weaker or farther targets.":
    "כמה הספק המשדר מוציא. יותר הספק, הד חזק יותר, ולכן אפשר לראות מטרות חלשות או רחוקות יותר.",
  "Power is expensive: bigger amplifier, more heat, more battery. And because of the $R^4$, doubling the power only buys about 19% more range. Pushed past its 1 dB compression point an amplifier distorts; at saturation it cannot give more (pulsed radars often run there on purpose, it is the most efficient).":
    "הספק הוא יקר: מגבר גדול יותר, יותר חום, יותר סוללה. ובגלל ה־$R^4$, הכפלת ההספק מוסיפה רק כ־19% לטווח. כשדוחפים מגבר מעבר לנקודת הדחיסה של 1 dB הוא מעוות את האות; ברוויה הוא כבר לא יכול לתת יותר (מכ״מי פולסים עובדים שם לא פעם בכוונה, כי שם הנצילות הגבוהה ביותר).",
  "The radar equation, step by step": "משוואת המכ״ם, צעד אחר צעד",
  "Peak vs average power": "הספק שיא מול הספק ממוצע",
  "How hard can you push an amplifier": "כמה חזק אפשר לדחוף מגבר",
  "Amplifier gain in dB": "הגבר של מגבר ב־dB",
  "Pulse width": "רוחב הפולס",
  "How long each transmitted pulse lasts.": "כמה זמן נמשך כל פולס משודר.",
  "A longer pulse puts more energy on the target, so it is easier to detect. But a plain pulse then smears two close targets together, and the \"blind zone\" in front of the radar grows (it cannot listen while it is still transmitting). Pulse compression gets around the first problem.":
    "פולס ארוך יותר שם יותר אנרגיה על המטרה, ולכן קל יותר לגלות אותה. אבל אז פולס פשוט מורח שתי מטרות קרובות זו לתוך זו, וה\"אזור העיוור\" שלפני המכ״ם גדל (הוא לא יכול להקשיב בזמן שהוא משדר). דחיסת פולס עוקפת את הבעיה הראשונה.",
  "Longer pulse, more energy": "פולס ארוך יותר, יותר אנרגיה",
  "The trade-off table": "טבלת הפשרות",
  "Pulse width and range resolution": "רוחב הפולס ורזולוציית הטווח",
  "Narrow pulse: better resolution, lower SNR": "פולס צר: רזולוציה טובה יותר, SNR נמוך יותר",
  "Long or short? One pulse cannot show distance and speed sharply":
    "ארוך או קצר? פולס אחד לא יכול להראות בחדות גם מרחק וגם מהירות",
  "Bandwidth": "רוחב הסרט",
  "How wide a range of frequencies the signal covers. For an FMCW radar: how far the chirp sweeps (for example 1.6 GHz).":
    "כמה רחב תחום התדרים שהאות מכסה. במכ״ם FMCW: כמה רחב התחום שהצ׳ירפ סורק (למשל 1.6 GHz).",
  "More bandwidth means finer range resolution, but it needs faster electronics and makes more data, and the spectrum is regulated: you cannot just take as much as you want. It also lets more noise in, but the matched filter wins that back.":
    "רוחב סרט גדול יותר נותן רזולוציית טווח עדינה יותר, אבל דורש אלקטרוניקה מהירה יותר ומייצר יותר נתונים. גם השימוש בספקטרום מפוקח: אי אפשר פשוט לקחת כמה שרוצים. הוא גם מכניס יותר רעש, אבל המסנן המתואם מפצה על כך.",
  "Bandwidth sets range resolution": "רוחב הסרט קובע את רזולוציית הטווח",
  "Resolution $= c/2B$": "הרזולוציה היא $c/2B$",
  "Bandwidth is not free": "רוחב סרט הוא לא בחינם",
  "Bandwidth and resolution": "רוחב סרט ורזולוציה",
  "Pulse compression": "דחיסת פולס",
  "Put a chirp (a frequency sweep) or a phase code inside a long pulse. The matched filter in the receiver then squeezes the echo into a narrow spike.":
    "שמים צ׳ירפ (סריקת תדר) או קוד פאזה בתוך פולס ארוך. המסנן המתואם במקלט דוחס אז את ההד לשיא צר.",
  "You get the energy of a long pulse and the sharpness of a short one. The price: the spike has \"range sidelobes\" (about −13 dB for a plain chirp, −22 dB for a 13-bit Barker code) that can hide small targets next to big ones, more processing, and a moving target shifts the spike a little (range–Doppler coupling).":
    "מקבלים את האנרגיה של פולס ארוך ואת החדות של פולס קצר. המחיר: לשיא יש \"אונות צד בטווח\" (בערך −13 dB לצ׳ירפ פשוט, −22 dB לקוד ברקר באורך 13), שיכולות להסתיר מטרות קטנות ליד גדולות. צריך גם יותר עיבוד, ומטרה נעה מזיזה קצת את השיא (צימוד טווח־דופלר).",
  "The matched filter": "המסנן המתואם",
  "Two targets, now told apart": "שתי מטרות, עכשיו נפרדות",
  "Range sidelobes": "אונות צד בטווח",
  "Barker codes": "קודי ברקר",
  "A chirp compresses the pulse": "צ׳ירפ דוחס את הפולס",
  "Range–Doppler coupling": "צימוד טווח־דופלר",
  "ADC sample rate": "קצב הדגימה (ADC)",
  "How many times per second the receiver's analog-to-digital converter (ADC) measures the signal.":
    "כמה פעמים בשנייה הממיר האנלוגי־דיגיטלי (ADC) של המקלט מודד את האות.",
  "In an FMCW radar a far target makes a high beat frequency. Sample too slowly and it folds back (aliases) and looks like a near target. Faster ADCs cost more, use more power and make more data.":
    "במכ״ם FMCW מטרה רחוקה יוצרת תדר פעימה (beat) גבוה. אם דוגמים לאט מדי הוא מתקפל (aliasing) ונראה כמו מטרה קרובה. ממירים מהירים יותר עולים יותר, צורכים יותר הספק ומייצרים יותר נתונים.",
  "Sample too slowly and signals fold back": "כשדוגמים לאט מדי, האותות מתקפלים",
  "Beat frequency tells distance": "תדר הפעימה מגלה את המרחק",
  "From FFT bins to range": "מתאי ה־FFT אל הטווח",
  "Pulse rate": "קצב הפולסים",
  "How many pulses (or chirps) the radar sends per second. In an FMCW radar the chirp time $T_c$ plays this role (rate $\\approx 1/T_c$).":
    "כמה פולסים (או צ׳ירפים) המכ״ם שולח בשנייה. במכ״ם FMCW זמן הצ׳ירפ $T_c$ ממלא את התפקיד הזה (הקצב הוא $\\approx 1/T_c$).",
  "The classic dilemma. A high pulse rate measures fast speeds without confusion, but echoes from far away come back after the next pulse has left and get mixed up with near ones. A low pulse rate is the opposite. You cannot have both.":
    "הדילמה הקלאסית. קצב פולסים גבוה מודד מהירויות גבוהות בלי בלבול, אבל הדים מרחוק חוזרים אחרי שהפולס הבא כבר יצא, ומתערבבים עם הדים מקרוב. קצב נמוך עושה בדיוק את ההפך. אי אפשר לקבל את שניהם.",
  "The range–velocity trade-off": "הפשרה בין טווח למהירות",
  "Pulse rate and maximum range": "קצב הפולסים והטווח המרבי",
  "Pulse rate and maximum speed": "קצב הפולסים והמהירות המרבית",
  "Pulses per look": "פולסים בכל מבט",
  "How many pulses (or chirps) the radar collects before it processes them together. That stretch of time is called the coherent processing interval (CPI).":
    "כמה פולסים (או צ׳ירפים) המכ״ם אוסף לפני שהוא מעבד אותם יחד. פרק הזמן הזה נקרא אינטרוול עיבוד קוהרנטי (CPI).",
  "More pulses: finer speed resolution and a stronger combined echo. But each look takes longer, so the radar updates more slowly.":
    "יותר פולסים: רזולוציית מהירות עדינה יותר והד מצטבר חזק יותר. אבל כל מבט נמשך יותר זמן, ולכן המכ״ם מתעדכן לאט יותר.",
  "More chirps, finer speed resolution": "יותר צ׳ירפים, רזולוציית מהירות עדינה יותר",
  "Number of pulses and $\\Delta v$": "מספר הפולסים ו־$\\Delta v$",
  "Adding up pulses (integration)": "סכימת פולסים (אינטגרציה)",
  "Detection threshold": "סף הגילוי",
  "The line a peak must cross to count as a target. CFAR (constant false alarm rate) draws the line automatically: it averages the \"reference cells\" around the cell under test, skips a few \"gap cells\", and multiplies by a bias $\\alpha$.":
    "הקו ששיא צריך לעבור כדי להיחשב מטרה. CFAR (קצב אזעקות שווא קבוע) מצייר את הקו אוטומטית: הוא מחשב ממוצע של \"תאי הייחוס\" סביב התא הנבדק, מדלג על כמה \"תאי מרווח\", ומכפיל בגורם $\\alpha$.",
  "Raise the line and you get fewer false alarms but miss weak targets. Lower it and you catch weak targets but noise spikes start to look like targets too.":
    "מעלים את הקו: יש פחות אזעקות שווא, אבל מחמיצים מטרות חלשות. מורידים אותו: תופסים מטרות חלשות, אבל גם קפיצות רעש מתחילות להיראות כמו מטרות.",
  "Why a fixed line fails, and the CFAR idea": "למה קו קבוע נכשל, והרעיון של CFAR",
  "Gap cells, reference cells and bias": "תאי מרווח, תאי ייחוס וגורם ההכפלה",
  "Turning the knobs": "משחקים עם הכפתורים",
  "Target distance": "מרחק המטרה",
  "How far away the target is. Not something you choose, but it matters hugely: the echo fades with the 4th power of distance. It also widens the angle cell: $\\Delta x \\approx R\\,\\theta_{3\\text{dB}}$.":
    "כמה רחוקה המטרה. זה לא משהו שבוחרים, אבל זה משנה מאוד: ההד נחלש לפי המרחק בחזקת 4. המרחק גם מרחיב את תא הזווית: $\\Delta x \\approx R\\,\\theta_{3\\text{dB}}$.",
  "The wave spreads out": "הגל מתפזר",
  "... and spreads again on the way back": "... ומתפזר שוב בדרך חזרה",
  "A weak echo in the noise": "הד חלש בתוך הרעש",
  "Target size": "גודל המטרה",
  "Radar cross section (RCS): how big the target looks to the radar, in m². It depends on size, shape, material and angle; a stealth jet can look smaller than a bird.":
    "שטח חתך מכ״ם (RCS): כמה גדולה המטרה נראית למכ״ם, במ״ר. הוא תלוי בגודל, בצורה, בחומר ובזווית; מטוס חמקן יכול להיראות קטן יותר מציפור.",
  "Radar cross section": "שטח חתך מכ״ם (RCS)",
  "Beamwidth": "רוחב האלומה",
  "How wide the main beam is, measured where its power has dropped to half (−3 dB).":
    "כמה רחבה האלומה הראשית, במקום שבו ההספק שלה יורד לחצי (−3 dB).",
  "Beamwidth and telling angles apart": "רוחב האלומה והפרדה בין זוויות",
  "What sets the beamwidth": "מה קובע את רוחב האלומה",
  "Grating lobes": "אונות סריג",
  "Full-strength copies of the main beam pointing in wrong directions. They appear when the elements are spaced more than $\\lambda/2$ apart.":
    "העתקים בעוצמה מלאה של האלומה הראשית (grating lobes), שמצביעים לכיוונים לא נכונים. הם מופיעים כשהמרווח בין האלמנטים גדול מ־$\\lambda/2$.",
  "Angle sidelobes": "אונות צד בזווית",
  "Smaller bumps of sensitivity outside the main beam. A strong object off to the side can sneak in through them. A plain (untapered) array has its first sidelobe about 13 dB below the main beam.":
    "בליטות קטנות יותר של רגישות מחוץ לאלומה הראשית (sidelobes). עצם חזק מהצד יכול להתגנב דרכן. במערך פשוט (בלי משקול), אונת הצד הראשונה נמוכה בכ־13 dB מהאלומה הראשית.",
  "Sidelobes": "אונות צד",
  "Sidelobes in the antenna pattern": "אונות צד בעקום הקרינה של האנטנה",
  "How strongly the antenna focuses energy in one direction, compared with spreading it everywhere. It counts twice: once on transmit, once on receive.":
    "כמה חזק האנטנה מרכזת אנרגיה לכיוון אחד, לעומת פיזור לכל הכיוונים (gain). הוא נספר פעמיים: פעם בשידור ופעם בקליטה.",
  "Gain in the radar equation": "ההגבר במשוואת המכ״ם",
  "Gain and effective aperture": "ההגבר והמפתח האפקטיבי",
  "Air & rain loss": "הפסדי אוויר וגשם",
  "Energy soaked up by air, water vapour and rain on the way out and back. It grows with frequency.":
    "אנרגיה שהאוויר, אדי המים והגשם בולעים בדרך הלוך ובדרך חזור. ההפסד גדל עם התדר.",
  "Losses": "הפסדים",
  "Echo strength": "עוצמת ההד",
  "How much energy comes back from the target. This bubble is the radar equation.":
    "כמה אנרגיה חוזרת מהמטרה. הבועה הזאת היא משוואת המכ״ם.",
  "The radar equation": "משוואת המכ״ם",
  "The signal part of SNR": "חלק האות ב־SNR",
  "Noise power": "הספק הרעש",
  "The random hiss the echo has to compete with. Set by temperature, the receiver's noise figure and the bandwidth it listens to.":
    "הרחש האקראי שההד מתחרה בו. קובעים אותו הטמפרטורה, ספרת הרעש של המקלט ורוחב הסרט שהוא מקשיב לו.",
  "Thermal noise": "רעש תרמי",
  "Noise grows with bandwidth": "הרעש גדל עם רוחב הסרט",
  "Small fake \"shoulders\" on either side of a compressed echo. The shoulders of a big target can bury a small target close to it.":
    "\"כתפיים\" קטנות ומזויפות משני צדי הד דחוס. הכתפיים של מטרה גדולה יכולות לקבור מטרה קטנה שקרובה אליה.",
  "Lower sidelobes with Barker codes": "אונות צד נמוכות יותר עם קודי ברקר",
  "Signal-to-noise": "יחס אות לרעש",
  "Echo divided by noise (after processing). The single number that decides whether a target can be seen.":
    "ההד חלקי הרעש (אחרי העיבוד). המספר היחיד שקובע אם אפשר לראות את המטרה.",
  "Above or below the detection line": "מעל קו הגילוי או מתחתיו",
  "Angle resolution": "רזולוציית זווית",
  "The smallest sideways gap between two targets (at the same distance) that the radar can still tell apart. It grows with distance.":
    "המרווח הצידי הקטן ביותר בין שתי מטרות (באותו מרחק) שבו המכ״ם עוד מצליח להפריד ביניהן. הוא גדל עם המרחק.",
  "Angular resolution": "רזולוציה זוויתית",
  "False alarms": "אזעקות שווא",
  "How often the radar \"sees\" a target that is not there: a noise spike, clutter, or something leaking in through a sidelobe.":
    "באיזו תדירות המכ״ם \"רואה\" מטרה שלא קיימת: קפיצת רעש, החזרים מהסביבה (clutter), או משהו שדולף פנימה דרך אונת צד.",
  "Noise spikes vs real targets": "קפיצות רעש מול מטרות אמיתיות",
  "Detection range": "טווח הגילוי",
  "The farthest distance at which a target's echo is still strong enough to be detected.":
    "המרחק הגדול ביותר שבו ההד של מטרה עדיין חזק מספיק כדי לגלות אותה.",
  "Missed targets": "מטרות שהוחמצו",
  "How often a real target goes undetected.": "באיזו תדירות מטרה אמיתית לא מתגלה.",
  "Threshold too high: targets slip under": "סף גבוה מדי: מטרות חומקות מתחתיו",
  "A weak echo below the line": "הד חלש מתחת לקו",
  "Range resolution": "רזולוציית טווח",
  "The smallest gap in distance between two targets that the radar can still tell apart.":
    "הפרש המרחק הקטן ביותר בין שתי מטרות שבו המכ״ם עוד מצליח להפריד ביניהן.",
  "Long echoes pile up, short ones stay apart": "הדים ארוכים נערמים זה על זה, קצרים נשארים נפרדים",
  "Blind range": "טווח עיוור",
  "The zone right in front of a pulsed radar where it cannot see, because it is still transmitting when the echo arrives. FMCW radars send and listen at the same time, so they have almost none.":
    "האזור שממש לפני מכ״ם פולסים, שבו הוא לא רואה כי הוא עדיין משדר כשההד מגיע. מכ״מי FMCW משדרים ומקשיבים בו־זמנית, ולכן כמעט אין להם אזור כזה.",
  "Blind range, and why FMCW avoids it": "טווח עיוור, ואיך FMCW נמנע ממנו",
  "Unambiguous range": "טווח חד־משמעי",
  "The farthest distance the radar can measure without mixing things up. Pulsed radar: the echo must come back before the next pulse leaves. FMCW radar: the beat frequency must stay below what the ADC can sample.":
    "המרחק הגדול ביותר שהמכ״ם יכול למדוד בלי להתבלבל. במכ״ם פולסים: ההד צריך לחזור לפני שהפולס הבא יוצא. במכ״ם FMCW: תדר הפעימה צריך להישאר מתחת למה שה־ADC יכול לדגום.",
  "The range axis of an FMCW radar": "ציר הטווח של מכ״ם FMCW",
  "Max range of a pulsed radar": "הטווח המרבי של מכ״ם פולסים",
  "Unambiguous speed": "מהירות חד־משמעית",
  "The fastest speed the radar can measure before speeds \"wrap around\" and a fast target looks slow (like wagon wheels in old films).":
    "המהירות הגבוהה ביותר שהמכ״ם יכול למדוד לפני שהמהירויות \"מתקפלות\" ומטרה מהירה נראית איטית (כמו גלגלי עגלה בסרטים ישנים).",
  "$v_{\\max}$ of an FMCW radar": "$v_{\\max}$ של מכ״ם FMCW",
  "Maximum speed of a pulsed radar": "המהירות המרבית של מכ״ם פולסים",
  "Speed resolution": "רזולוציית מהירות",
  "The smallest difference in speed between two targets that the radar can still tell apart.":
    "הפרש המהירות הקטן ביותר בין שתי מטרות שבו המכ״ם עוד מצליח להפריד ביניהן.",
  "Velocity resolution": "רזולוציית מהירות",
  "A real chip: $M = 40$, $\\Delta v \\approx 1.2$ m/s":
    "שבב אמיתי: $M = 40$, $\\Delta v \\approx 1.2$ מטר לשנייה",
  "A short pulse blurs the speeds, a long one sharpens them": "פולס קצר מטשטש את המהירויות, פולס ארוך מחדד אותן",
  "Time per look": "זמן לכל מבט",
  "How long the radar needs to collect one full measurement. Shorter means faster updates.":
    "כמה זמן המכ״ם צריך כדי לאסוף מדידה שלמה אחת. זמן קצר יותר פירושו עדכונים מהירים יותר.",
  "The coherent processing interval": "אינטרוול העיבוד הקוהרנטי (CPI)",
  "Two turn signals: why you have to watch longer to be sure":
    "שני מאותתים: למה צריך להסתכל יותר זמן כדי להיות בטוחים",
  "More power out, more echo back: the echo is directly proportional to $P_t$.":
    "יותר הספק החוצה, יותר הד בחזרה: ההד נמצא ביחס ישר ל־$P_t$.",
  "Signal power": "הספק האות",
  "A bigger antenna catches and focuses more energy.": "אנטנה גדולה יותר תופסת ומרכזת יותר אנרגיה.",
  "Effective aperture": "המפתח האפקטיבי",
  "Beamwidth $\\approx \\lambda/D$: double the antenna, halve the beam.":
    "רוחב האלומה הוא $\\approx \\lambda/D$: אנטנה כפולה, חצי אלומה.",
  "Shorter wavelength gives a narrower beam from the same antenna ($\\theta \\approx \\lambda/D$).":
    "אורך גל קצר יותר נותן אלומה צרה יותר מאותה אנטנה ($\\theta \\approx \\lambda/D$).",
  "For the same antenna size, a shorter wavelength gives more gain ($G = 4\\pi A_e/\\lambda^2$).":
    "באותו גודל אנטנה, אורך גל קצר יותר נותן הגבר גדול יותר ($G = 4\\pi A_e/\\lambda^2$).",
  "Higher frequencies are absorbed more by air, water vapour and rain.":
    "האוויר, אדי המים והגשם בולעים יותר בתדרים גבוהים.",
  "$\\Delta v = \\lambda/(2MT_c)$: a shorter wavelength turns the same phase step into a smaller speed, so speeds are measured more finely.":
    "$\\Delta v = \\lambda/(2MT_c)$: אורך גל קצר יותר הופך את אותו צעד פאזה למהירות קטנה יותר, ולכן המהירויות נמדדות בעדינות רבה יותר.",
  "$v_{\\max} = \\lambda/(4T_c)$: with a shorter wavelength the phase spins faster and wraps around at a lower speed.":
    "$v_{\\max} = \\lambda/(4T_c)$: באורך גל קצר יותר הפאזה מסתובבת מהר יותר, ומתקפלת כבר במהירות נמוכה יותר.",
  "Maximum speed": "המהירות המרבית",
  "Gain counts twice, on transmit and on receive: $G^2$ in the radar equation.":
    "ההגבר נספר פעמיים, בשידור ובקליטה: $G^2$ במשוואת המכ״ם.",
  "Two targets inside the same beam blur into one.": "שתי מטרות בתוך אותה אלומה מיטשטשות לאחת.",
  "Turning down the edge elements smooths the pattern and lowers the sidelobes.":
    "החלשת האלמנטים שבקצוות מחליקה את עקום הקרינה ומנמיכה את אונות הצד.",
  "The main beam gets wider, because the edge elements now do less of the focusing.":
    "האלומה הראשית מתרחבת, כי האלמנטים שבקצוות תורמים עכשיו פחות למיקוד.",
  "You give up a little gain, because the edge elements send out less power.":
    "מוותרים על קצת הגבר, כי האלמנטים שבקצוות שולחים פחות הספק.",
  "Tapering in hardware": "משקול בחומרה",
  "A strong object off to the side leaks in through a sidelobe and looks like a target in the beam.":
    "עצם חזק מהצד דולף פנימה דרך אונת צד, ונראה כמו מטרה בתוך האלומה.",
  "Elements more than $\\lambda/2$ apart sample the wave too sparsely, so copies of the beam appear (aliasing, in space).":
    "אלמנטים במרווח של יותר מ־$\\lambda/2$ דוגמים את הגל בדלילות מדי, ולכן מופיעים העתקים של האלומה (קיפול, במרחב).",
  "Grating lobes are aliasing": "אונות סריג הן קיפול (aliasing)",
  "The same number of elements spread wider is a bigger array, so the beam gets narrower.":
    "אותו מספר אלמנטים בפיזור רחב יותר הוא מערך גדול יותר, ולכן האלומה צרה יותר.",
  "A grating lobe is as strong as the main beam: anything it hits shows up in the wrong direction.":
    "אונת סריג חזקה כמו האלומה הראשית: כל מה שהיא פוגעת בו מופיע בכיוון הלא נכון.",
  "A longer pulse puts more energy on the target (energy = power × time).":
    "פולס ארוך יותר שם יותר אנרגיה על המטרה (אנרגיה = הספק × זמן).",
  "For a plain pulse $\\Delta R = c\\tau/2$: echoes from two close targets overlap. Pulse compression breaks this link.":
    "בפולס פשוט $\\Delta R = c\\tau/2$: ההדים משתי מטרות קרובות חופפים. דחיסת פולס שוברת את הקשר הזה.",
  "The radar cannot listen while it is transmitting: the blind zone is $c\\tau/2$.":
    "המכ״ם לא יכול להקשיב בזמן שהוא משדר: האזור העיוור הוא $c\\tau/2$.",
  "$\\Delta R = c/2B$: bandwidth is what really sets range resolution.":
    "$\\Delta R = c/2B$: רוחב הסרט הוא מה שבאמת קובע את רזולוציית הטווח.",
  "A wider receiver lets in more noise ($N = kTB$). But the matched filter gains back exactly as much (processing gain $B\\tau$), so the SNR after processing does not change. That is why this line is dashed and not followed when you turn a knob.":
    "מקלט רחב יותר מכניס יותר רעש ($N = kTB$). אבל המסנן המתואם מחזיר בדיוק אותה כמות (הגבר עיבוד $B\\tau$), ולכן ה־SNR אחרי העיבוד לא משתנה. לכן הקו הזה מקווקו, ולא עוקבים אחריו כשמסובבים כפתור.",
  "The matched filter boosts the signal": "המסנן המתואם מחזק את האות",
  "FMCW: with the same chirp time and ADC, a wider (steeper) chirp gives every target a higher beat frequency, so far targets pass the ADC limit sooner ($R_{\\max} = cT_cf_s/4B$).":
    "FMCW: באותו זמן צ׳ירפ ועם אותו ADC, צ׳ירפ רחב (תלול) יותר נותן לכל מטרה תדר פעימה גבוה יותר, ולכן מטרות רחוקות עוברות את גבול ה־ADC מוקדם יותר ($R_{\\max} = cT_cf_s/4B$).",
  "The matched filter squeezes a long coded pulse into a spike only about $1/B$ wide.":
    "המסנן המתואם דוחס פולס ארוך ומקודד לשיא שרוחבו רק כ־$1/B$.",
  "The squeezed spike has sidelobes: about −13 dB for a plain chirp, −22 dB for a 13-bit Barker code (tapering lowers them further).":
    "לשיא הדחוס יש אונות צד: בערך −13 dB לצ׳ירפ פשוט, −22 dB לקוד ברקר באורך 13 (משקול מנמיך אותן עוד יותר).",
  "A big target's range sidelobes can bury a small target right next to it (the plane and the parachutist).":
    "אונות הצד בטווח של מטרה גדולה יכולות לקבור מטרה קטנה ממש לידה (המטוס והצנחן).",
  "The plane and the parachutist": "המטוס והצנחן",
  "A noisier receiver adds its own hiss on top of the thermal noise.":
    "מקלט רועש יותר מוסיף רחש משלו על הרעש התרמי.",
  "Noise figure": "ספרת הרעש",
  "More noise, smaller ratio.": "יותר רעש, יחס קטן יותר.",
  "Noise": "רעש",
  "Stronger echo, bigger ratio.": "הד חזק יותר, יחס גדול יותר.",
  "The wave spreads out on the way there and again on the way back: $1/R^2 \\times 1/R^2 = 1/R^4$. Twice as far is 16 times weaker.":
    "הגל מתפזר בדרך לשם, ושוב בדרך חזרה: $1/R^2 \\times 1/R^2 = 1/R^4$. במרחק כפול ההד חלש פי 16.",
  "Spreading out": "מתפזר",
  "Coming back": "חוזר",
  "A weak echo": "הד חלש",
  "A target that looks bigger reflects more.": "מטרה שנראית גדולה יותר מחזירה יותר.",
  "Whatever the air soaks up never comes back.": "מה שהאוויר בולע לא חוזר לעולם.",
  "More SNR means the echo stays above the noise farther out. Because of the $R^4$, 16 times more SNR only doubles the range.":
    "יותר SNR פירושו שההד נשאר מעל הרעש גם רחוק יותר. בגלל ה־$R^4$, SNR גדול פי 16 רק מכפיל את הטווח.",
  "The more the echo sticks out of the noise, the less likely it is missed.":
    "ככל שההד בולט יותר מתוך הרעש, כך קטן הסיכוי להחמיץ אותו.",
  "A higher line ignores more noise spikes.": "קו גבוה יותר מתעלם מיותר קפיצות רעש.",
  "Turning the bias": "משנים את גורם ההכפלה",
  "A higher line also lets weak real targets fall under it.":
    "קו גבוה יותר גם נותן למטרות אמיתיות חלשות ליפול מתחתיו.",
  "The echo must come back before the next pulse leaves: $R_{ua} = c/(2\\,\\text{PRF})$. 1 kHz gives 150 km.":
    "ההד צריך לחזור לפני שהפולס הבא יוצא: $R_{ua} = c/(2\\,\\text{PRF})$. קצב של 1 kHz נותן 150 km.",
  "The pulses sample the Doppler shift. Sample faster and higher speeds fit before they wrap around (aliasing).":
    "הפולסים דוגמים את היסט הדופלר. כשדוגמים מהר יותר, נכנסות מהירויות גבוהות יותר לפני שהן מתקפלות (aliasing).",
  "With the same number of pulses, a faster pulse rate means a shorter look, so speeds are measured more coarsely.":
    "באותו מספר פולסים, קצב פולסים מהיר יותר פירושו מבט קצר יותר, ולכן המהירויות נמדדות בצורה גסה יותר.",
  "Pulse rate and $\\Delta v$": "קצב הפולסים ו־$\\Delta v$",
  "Pulses come faster, so $M$ of them take less time.":
    "הפולסים מגיעים מהר יותר, ולכן $M$ פולסים לוקחים פחות זמן.",
  "A longer look gives finer frequency (speed) resolution, just like a longer FFT.":
    "מבט ארוך יותר נותן רזולוציית תדר (מהירות) עדינה יותר, בדיוק כמו FFT ארוך יותר.",
  "More chirps": "יותר צ׳ירפים",
  "More pulses take more time ($T_{\\text{CPI}} = M\\,T_c$).":
    "יותר פולסים לוקחים יותר זמן ($T_{\\text{CPI}} = M\\,T_c$).",
  "Adding up $M$ pulses (integration) raises the SNR, up to $M$ times when done coherently.":
    "סכימה של $M$ פולסים (אינטגרציה) מעלה את ה־SNR, עד פי $M$ כשהיא קוהרנטית.",
  "Pulse integration": "אינטגרציה של פולסים",
  "FMCW: a farther target gives a higher beat frequency, and the ADC must sample at least twice that fast (Nyquist).":
    "FMCW: מטרה רחוקה יותר נותנת תדר פעימה גבוה יותר, וה־ADC חייב לדגום לפחות פי שניים מהר ממנו (נייקוויסט).",
  "Nyquist": "נייקוויסט",
  "Decibels": "דציבלים",
  "Gain, and why we use dB": "הגבר, ולמה משתמשים ב־dB",
  "$20\\log$ for voltage, $10\\log$ for power": "$20\\log$ למתח, $10\\log$ להספק",
  "Complex numbers": "מספרים מרוכבים",
  "What $j$ actually does (whole video)": "מה $j$ עושה באמת (הסרטון כולו)",
  "I/Q sampling": "דגימת I/Q",
  "One sine wave is not enough to know the phase": "גל סינוס אחד לא מספיק כדי לדעת את הפאזה",
  "I and Q give the phase": "I ו־Q נותנים את הפאזה",
  "Sampling & aliasing": "דגימה וקיפול (aliasing)",
  "The golden rule": "כלל הזהב",
  "The FFT, with code": "ה־FFT, עם קוד",
  "What the Fourier transform does: winding a signal around a circle":
    "מה עושה התמרת פורייה: מלפפת אות סביב מעגל",
  "Long signal, sharp peak; short signal, wide peak": "אות ארוך, שיא חד; אות קצר, שיא רחב",
  "Matched filter": "מסנן מתואם",
  "FMCW radar": "מכ״ם FMCW",
  "Block diagram of an FMCW radar": "דיאגרמת בלוקים של מכ״ם FMCW",
  "Phase from chirp to chirp tells speed": "הפאזה מצ׳ירפ לצ׳ירפ מגלה את המהירות",
  "Pulse-Doppler": "פולס־דופלר",
  "Speed from the phase across pulses": "המהירות מתוך הפאזה לאורך הפולסים",
  "Wavelength": "אורך הגל",
  "How long one wave is, from crest to crest. Radio waves travel at the speed of light, so the faster they wiggle, the shorter each wave is: 10 cm at 3 GHz, about 4 mm at the 77 GHz of a car radar. Nature counts sizes in waves. An antenna one metre wide is only 10 waves wide at 3 GHz, but more than 250 waves wide at 77 GHz, so there it points much more sharply.":
    "כמה ארוך גל אחד, מפסגה לפסגה. גלי רדיו נעים במהירות האור, ולכן ככל שהם מתנדנדים מהר יותר, כל גל קצר יותר: 10 cm ב־3 GHz, ובערך 4 mm ב־77 GHz של מכ״ם רכב. הטבע מודד גדלים בגלים. אנטנה ברוחב מטר אחד היא ברוחב 10 גלים בלבד ב־3 GHz, אבל יותר מ־250 גלים ב־77 GHz, ולכן שם היא מכוונת בחדות רבה הרבה יותר.",
  "What a radio wave looks like: circles that flatten out": "איך נראה גל רדיו: מעגלים שהולכים ומשתטחים",
  "Shorter waves, narrower beam": "גלים קצרים יותר, אלומה צרה יותר",
  "Waves adding up": "חיבור של גלים",
  "When two waves meet, they add up (interference). Crest on crest, they are \"in step\" and make a wave twice as tall. Crest on trough, they are \"out of step\" and cancel. An antenna works this way: in one direction all its parts are in step and make a strong beam, in most others they cancel. Nothing is free: the extra power in the beam is missing everywhere else.":
    "כששני גלים נפגשים, הם מתחברים (התאבכות). פסגה על פסגה: הם \"מתואמים\" ויוצרים גל גבוה פי שניים. פסגה על שקע: הם \"הפוכים\" ומבטלים זה את זה. כך עובדת אנטנה: בכיוון אחד כל החלקים שלה מתואמים ויוצרים אלומה חזקה, וברוב הכיוונים האחרים הם מבטלים זה את זה. שום דבר לא בחינם: ההספק הנוסף שבאלומה חסר בכל מקום אחר.",
  "In step they add up, out of step they cancel": "מתואמים מתחברים, הפוכים מבטלים זה את זה",
  "Spreading with distance": "התפזרות עם המרחק",
  "A wave spreads out like the skin of a balloon you blow up: the same energy has to cover a bigger and bigger ball. Twice as far away, the skin is 4 times larger, so every square metre gets 4 times less. The echo spreads out again on its way back, which makes it 4 × 4 = 16 times weaker.":
    "גל מתפזר כמו הגומי של בלון שמנפחים: אותה אנרגיה צריכה לכסות כדור הולך וגדל. במרחק כפול השטח גדול פי 4, ולכן כל מטר רבוע מקבל פי 4 פחות. ההד מתפזר שוב בדרך חזרה, ולכן הוא חלש פי 4 × 4 = 16.",
  "The wave spreads out like a ball": "הגל מתפזר כמו כדור",
  "Bouncing off a target": "החזרה מהמטרה",
  "When the wave hits something, part of it bounces back. How much depends on size, shape and material: a metal plate facing the radar works like a mirror, a slanted one sends the wave somewhere else, and plastic lets most of it through. One number sums it all up, the radar cross section $\\sigma$: how big a metal ball, seen from the front, would give the same echo.":
    "כשהגל פוגע במשהו, חלק ממנו חוזר. כמה? זה תלוי בגודל, בצורה ובחומר: לוח מתכת שפונה אל המכ״ם עובד כמו מראה, לוח נטוי שולח את הגל למקום אחר, ופלסטיק נותן לרובו לעבור. מספר אחד מסכם את הכול, שטח חתך המכ״ם $\\sigma$: כמה גדול כדור מתכת, במבט מלפנים, שהיה נותן אותו הד.",
  "How big a target looks to the radar": "כמה גדולה המטרה נראית למכ״ם",
  "Air and rain loss": "הפסדים באוויר ובגשם",
  "Air is not perfectly clear to radio waves. Oxygen, water vapour and raindrops turn some of the wave into heat or scatter it away, and they take more at higher frequencies. One kilometre of heavy rain lets almost all of a 3 GHz wave through, but less than a tenth of a 77 GHz wave. The echo has to make that trip twice.":
    "האוויר לא שקוף לגמרי לגלי רדיו. חמצן, אדי מים וטיפות גשם הופכים חלק מהגל לחום או מפזרים אותו, ובתדרים גבוהים הם לוקחים יותר. קילומטר אחד של גשם כבד מעביר כמעט את כל הגל ב־3 GHz, אבל פחות מעשירית ממנו ב־77 GHz. ההד צריך לעבור את הדרך הזאת פעמיים.",
  "A lower frequency loses less on the way": "תדר נמוך יותר מאבד פחות בדרך",
  "Heat noise": "רעש חום",
  "In everything that is warm, the electrons jiggle about. In a receiver that gives a faint random hiss (thermal noise), even when nothing is coming in. The warmer it is, and the wider the band of frequencies you listen to, the more hiss. At room temperature, listening to 1 MHz, it is 0.000000000000004 watt. That sounds like nothing, but the echo of a small plane 100 km away can be just as weak.":
    "בכל דבר חם האלקטרונים רוטטים. במקלט זה יוצר רחש אקראי חלש (רעש תרמי), גם כשלא נכנס כלום. ככל שחם יותר, וככל שתחום התדרים שמקשיבים לו רחב יותר, יש יותר רחש. בטמפרטורת החדר, כשמקשיבים ל־1 MHz, מדובר ב־0.000000000000004 ואט. זה נשמע כמו כלום, אבל ההד של מטוס קטן במרחק 100 km יכול להיות חלש באותה מידה.",
  "Warm electrons make noise": "אלקטרונים חמים יוצרים רעש",
  "Doppler shift": "היסט דופלר",
  "A target that comes closer squeezes the waves together, so the echo comes back at a slightly higher frequency. One that flies away stretches them, so it comes back lower, like the horn of a passing train. For a radar the shift counts twice: on the way there and on the way back. It is tiny: at 3 GHz, a target at 10 m/s shifts the echo by 200 Hz out of 3 billion.":
    "מטרה שמתקרבת דוחסת את הגלים, ולכן ההד חוזר בתדר קצת יותר גבוה. מטרה שמתרחקת מותחת אותם, וההד חוזר נמוך יותר, כמו צופר של רכבת חולפת. במכ״ם ההיסט נספר פעמיים: בדרך לשם ובדרך חזרה. הוא זעיר: ב־3 GHz, מטרה במהירות 10 m/s מזיזה את ההד ב־200 Hz מתוך 3 מיליארד.",
  "Like the horn of a passing train": "כמו צופר של רכבת חולפת",
  "A moving target turns the phase": "מטרה נעה מסובבת את הפאזה",
  "With numbers: 10 m/s gives 200 Hz": "במספרים: 10 m/s נותנים 200 Hz",
  "A plane coming closer (this video counts the shift only once)":
    "מטוס שמתקרב (בסרטון הזה ההיסט נספר רק פעם אחת)",
  "Short or sharp, not both": "קצר או חד, לא שניהם",
  "A quick click has no clear tone, a long note does. The same goes for every wave: the shorter it lasts, the more its frequency is smeared out. A radar reads the distance from when the echo arrives, and the speed from its frequency. So one short pulse shows where a target is, one long pulse shows how fast it flies, and no single plain pulse shows both. Better electronics cannot fix this. Radars get around it by sending many short pulses and watching for a long time.":
    "לנקישה מהירה אין צליל ברור, לתו ארוך יש. כך זה בכל גל: ככל שהוא קצר יותר, התדר שלו מרוח יותר. המכ״ם קורא את המרחק לפי הזמן שבו ההד מגיע, ואת המהירות לפי התדר שלו. לכן פולס קצר אחד מראה איפה המטרה, פולס ארוך אחד מראה כמה מהר היא טסה, ושום פולס פשוט אחד לא מראה את שניהם. אלקטרוניקה טובה יותר לא תתקן את זה. מכ״מים עוקפים את הבעיה: הם שולחים הרבה פולסים קצרים ומסתכלים לאורך זמן.",
  "Two turn signals: a short look cannot tell if they match": "שני מאותתים: במבט קצר אי אפשר לדעת אם הם מתואמים",
  "What that means for a radar": "מה זה אומר למכ״ם",
  "Phase shifters": "מזיזי פאזה",
  "In a phased array every element has one. It holds the signal back by a small part of a wave. With the right delay on each element, all the waves are in step in the direction you choose, so the beam points there without anything moving. That takes microseconds; turning a dish takes far longer.":
    "במערך מופע יש אחד לכל אלמנט. הוא מעכב את האות בחלק קטן של גל. עם העיכוב הנכון בכל אלמנט, כל הגלים מתואמים בכיוון שבוחרים, והאלומה מצביעה לשם בלי ששום דבר זז. זה לוקח מיקרו־שניות; לסובב צלחת לוקח הרבה יותר.",
  "Every element needs its own, which is a lot of hardware. And when you steer far to the side, the array looks narrower from there: the beam gets wider and the gain drops, to about half at 60°.":
    "כל אלמנט צריך אחד משלו, וזו הרבה חומרה. וכשמכוונים רחוק הצידה, המערך נראה משם צר יותר: האלומה מתרחבת וההגבר יורד, בערך לחצי ב־60°.",
  "Steering without moving anything": "לכוון בלי להזיז שום דבר",
  "How big must the phase shift be?": "כמה גדולה צריכה להיות הזזת הפאזה?",
  "Power amplifier": "מגבר הספק",
  "The last amplifier before the antenna. It turns the small, clean signal into the strong one the radar sends. Push it too hard and it cannot keep up: the tops of the wave get squashed (compression). At saturation, $P_{\\text{sat}}$, putting more in gives nothing more out.":
    "המגבר האחרון לפני האנטנה. הוא הופך את האות הקטן והנקי לאות החזק שהמכ״ם שולח. כשדוחפים אותו חזק מדי הוא לא עומד בקצב: פסגות הגל נמעכות (דחיסה). ברוויה, $P_{\\text{sat}}$, גם אם מכניסים יותר לא יוצא יותר.",
  "Clean or efficient, not both. Flat out it can turn 60 to 70% of its electricity into radio waves, but squashed ones. Held back to stay clean it is more like 30%, and the rest is heat. A pulsed radar can run flat out, because it does not hide a message in the height of the wave.":
    "נקי או יעיל, לא שניהם. במלוא הכוח הוא הופך 60 עד 70% מהחשמל לגלי רדיו, אבל מעוכים. כשמרסנים אותו כדי שיישאר נקי זה יותר כמו 30%, והשאר הופך לחום. מכ״ם פולסים יכול לעבוד במלוא הכוח, כי הוא לא מחביא מסר בגובה הגל.",
  "What an amplifier does": "מה מגבר עושה",
  "Push it harder and it starts to lag behind": "כשדוחפים חזק יותר הוא מתחיל לפגר",
  "Flat out: saturation, and clean versus efficient": "במלוא הכוח: רוויה, ונקי מול יעיל",
  "Low-noise amplifier": "מגבר דל־רעש (LNA)",
  "The first amplifier behind the antenna. It makes the very weak echo stronger before the rest of the receiver can bury it in noise. The formula shows why the first one matters most: its own noise $F_1$ counts in full, but the noise of everything behind it is divided by its gain $G_1$.":
    "המגבר הראשון אחרי האנטנה. הוא מחזק את ההד החלש מאוד לפני ששאר המקלט קובר אותו ברעש. הנוסחה מראה למה הראשון הוא החשוב ביותר: הרעש שלו עצמו, $F_1$, נספר במלואו, אבל הרעש של כל מה שאחריו מתחלק בהגבר שלו, $G_1$.",
  "It cannot tell echo from noise, so it amplifies both, and it adds a little hiss of its own. It is also delicate: a strong signal can overload it, so there is often a limiter in front to protect it, and that costs a little of the echo.":
    "הוא לא מבדיל בין הד לרעש, ולכן מגביר את שניהם, וגם מוסיף קצת רחש משלו. הוא גם עדין: אות חזק יכול להעמיס עליו יותר מדי, ולכן יש לפניו הרבה פעמים מגביל (limiter) שמגן עליו, וזה עולה בקצת מההד.",
  "Why the first amplifier has to be quiet": "למה המגבר הראשון חייב להיות שקט",
  "Filter": "מסנן",
  "Lets the frequencies you want through and stops the rest. Heat noise is spread evenly over all frequencies, so every bit of the band you shut out is noise you never hear.":
    "מעביר את התדרים שרוצים ועוצר את השאר. רעש החום מפוזר באופן שווה על פני כל התדרים, ולכן כל חלק של הסרט שחוסמים הוא רעש שלא שומעים לעולם.",
  "Too wide and it lets in extra noise. Too narrow and it cuts into the echo itself, because a sharp echo needs a wide band. And no filter has perfectly steep edges: a bit of what is next door always slips through.":
    "רחב מדי, והוא מכניס רעש מיותר. צר מדי, והוא חותך מההד עצמו, כי הד חד צריך סרט רחב. ולאף מסנן אין שוליים תלולים לגמרי: קצת ממה שנמצא ליד תמיד חומק פנימה.",
  "Noise from the wrong side, and the filter that stops it": "רעש מהצד הלא נכון, והמסנן שעוצר אותו",
  "A low-pass filter keeps only the slow part": "מסנן מעביר־נמוכים משאיר רק את החלק האיטי",
  "Coils and capacitors": "סלילים וקבלים",
  "The small parts filters are made of. A capacitor blocks a steady voltage but lets fast changes through. A coil does the opposite: it lets a steady current through and holds back fast changes. Put together, they let one band of frequencies pass. In the formulas, $Z$ is how hard the part makes it for the current, and $\\omega = 2\\pi f$.":
    "החלקים הקטנים שמהם עשויים מסננים. קבל חוסם מתח קבוע אבל מעביר שינויים מהירים. סליל עושה את ההפך: הוא מעביר זרם קבוע ומעכב שינויים מהירים. ביחד הם נותנים לסרט תדרים אחד לעבור. בנוסחאות, $Z$ אומר כמה החלק מקשה על הזרם לעבור, ו־$\\omega = 2\\pi f$.",
  "Real coils and capacitors also have some resistance, so every filter eats a little of the signal. And at very high frequencies even a straight bit of wire acts like a coil, so there the filters are drawn as metal strips on the circuit board.":
    "לסלילים ולקבלים אמיתיים יש גם קצת התנגדות, ולכן כל מסנן אוכל קצת מהאות. ובתדרים גבוהים מאוד אפילו חוט ישר מתנהג כמו סליל, ולכן שם משרטטים את המסננים כפסי מתכת על המעגל המודפס.",
  "A capacitor: steady is blocked, fast gets through": "קבל: מה שקבוע נחסם, מה שמהיר עובר",
  "The formulas for a capacitor and a coil, inside a filter": "הנוסחאות של קבל וסליל, בתוך מסנן",
  "Mixer and I/Q": "מערבל ו־I/Q",
  "A mixer multiplies two signals. Multiply the echo by a copy of what you sent, and out comes the difference between their frequencies, which is slow enough to measure. That difference holds the Doppler shift (and in an FMCW radar also the distance). Do it twice, the second time with a copy that is a quarter wave late, and you get two numbers, I and Q. Together they show which way the phase turns: is the target coming or going?":
    "מערבל (mixer) מכפיל שני אותות. מכפילים את ההד בהעתק של מה ששלחנו, ומקבלים את ההפרש בין התדרים שלהם, שהוא איטי מספיק כדי למדוד אותו. בהפרש הזה נמצא היסט הדופלר (ובמכ״ם FMCW גם המרחק). עושים את זה פעמיים, בפעם השנייה עם העתק שמאחר ברבע גל, ומקבלים שני מספרים, I ו־Q. יחד הם מראים לאן הפאזה מסתובבת: המטרה מתקרבת או מתרחקת?",
  "You also get the sum of the two frequencies, so a filter has to take that out. And a frequency just as far on the other side gives the same difference, so its noise lands on top of your echo unless a filter stops it first.":
    "מקבלים גם את סכום שני התדרים, ולכן מסנן צריך להוציא אותו. ותדר שנמצא באותו מרחק בצד השני נותן אותו הפרש, ולכן הרעש שלו נוחת על ההד, אלא אם מסנן עוצר אותו קודם.",
  "Multiply to subtract": "מכפילים כדי לחסר",
  "Why one number is not enough: I and Q": "למה מספר אחד לא מספיק: I ו־Q",
  "The mixer is the part that multiplies": "המערבל הוא החלק שמכפיל",
  "Signal source": "מקור האות",
  "Makes the wave the radar sends, and sweeps its frequency to make a chirp. Often it is a loop (a PLL): an oscillator you can tune with a voltage is compared with a steady crystal, over and over, and corrected until it runs exactly $N$ times as fast. Change $N$ in small steps and the frequency climbs: a chirp.":
    "יוצר את הגל שהמכ״ם שולח, וסורק את התדר שלו כדי ליצור צ׳ירפ. לרוב זו לולאה (PLL): משווים שוב ושוב מתנד שאפשר לכוונן במתח עם גביש יציב, ומתקנים אותו עד שהוא רץ בדיוק פי $N$ מהר יותר. משנים את $N$ בצעדים קטנים והתדר מטפס: צ׳ירפ.",
  "A sweep that is wide, fast and perfectly straight is hard to make. If it bends, the echo of one target smears out over several distances.":
    "קשה ליצור סריקה רחבה, מהירה וישרה לגמרי. אם היא מתעקמת, ההד של מטרה אחת נמרח על פני כמה מרחקים.",
  "The loop that makes a chirp, part by part": "הלולאה שיוצרת צ׳ירפ, חלק אחר חלק",
  "Sampler (ADC)": "דוגם (ADC)",
  "Measures the voltage many times per second and writes each measurement down as a number (ADC stands for analog-to-digital converter). From here on, the rest of the radar is a computer program. To catch a frequency, it has to measure at least twice in every wave.":
    "מודד את המתח הרבה פעמים בשנייה ורושם כל מדידה כמספר (ADC פירושו ממיר אנלוגי־דיגיטלי). מכאן והלאה, שאר המכ״ם הוא תוכנת מחשב. כדי לתפוס תדר, הוא חייב למדוד לפחות פעמיים בכל גל.",
  "Measure too slowly and fast signals fold back and look like slow ones (aliasing). Faster samplers cost more, use more power and pile up more data.":
    "אם מודדים לאט מדי, אותות מהירים מתקפלים ונראים כמו איטיים (aliasing). דוגמים מהירים יותר עולים יותר, צורכים יותר הספק וצוברים יותר נתונים.",
  "From a smooth wave to a row of numbers": "מגל חלק לשורה של מספרים",
  "Talk/listen switch": "מתג דיבור/האזנה",
  "A pulsed radar talks and listens with the same antenna. This switch first connects the antenna to the transmitter and, once the pulse is out, to the receiver. It also protects the receiver: the pulse going out is enormously stronger than any echo and would destroy it.":
    "מכ״ם פולסים מדבר ומקשיב עם אותה אנטנה. המתג הזה מחבר את האנטנה קודם למשדר, ואחרי שהפולס יצא, למקלט. הוא גם מגן על המקלט: הפולס היוצא חזק לאין ערוך מכל הד, והיה הורס אותו.",
  "While it stands on \"talk\" the radar is deaf, so echoes from close by are lost. It also eats a little of every signal that passes through. An FMCW radar talks and listens at the same time, so it does not need one.":
    "כל עוד הוא על \"דיבור\" המכ״ם חירש, ולכן הדים מקרוב הולכים לאיבוד. הוא גם אוכל קצת מכל אות שעובר דרכו. מכ״ם FMCW מדבר ומקשיב בו־זמנית, ולכן לא צריך אותו.",
  "Deaf while sending: the blind range": "חירש בזמן השידור: הטווח העיוור",
  "The switch and the limiter, first in line": "המתג והמגביל, ראשונים בתור",
  "Beamwidth $\\approx \\lambda/D$: what counts is how many waves wide the antenna is. Half the wavelength, half the beamwidth, with the same antenna.":
    "רוחב האלומה הוא $\\approx \\lambda/D$: מה שקובע הוא כמה גלים נכנסים ברוחב האנטנה. חצי אורך גל, חצי רוחב אלומה, עם אותה אנטנה.",
  "Gain is waves in step: they add up in the direction of the beam and mostly cancel everywhere else.":
    "הגבר הוא גלים מתואמים: הם מתחברים בכיוון האלומה, וברובם מבטלים זה את זה בכל מקום אחר.",
  "The wave thins out on the way there and again on the way back: $1/R^2 \\times 1/R^2 = 1/R^4$. Twice as far is 16 times weaker.":
    "הגל הולך ונחלש בדרך לשם, ושוב בדרך חזרה: $1/R^2 \\times 1/R^2 = 1/R^4$. במרחק כפול הוא חלש פי 16.",
  "Only what bounces back towards the radar becomes echo. Twice the $\\sigma$, twice the echo.":
    "רק מה שחוזר לכיוון המכ״ם הופך להד. פי שניים $\\sigma$, פי שניים הד.",
  "Whatever the air and the rain take, there and back, is missing from the echo.":
    "כל מה שהאוויר והגשם לוקחים, הלוך וחזור, חסר בהד.",
  "$N = kTB$ is the floor. Any real receiver adds its own noise on top of it.":
    "$N = kTB$ הוא הרצפה. כל מקלט אמיתי מוסיף עליה רעש משלו.",
  "The radar checks the Doppler shift once per pulse. A shift of more than half the pulse rate looks like a different, slower one: $v_{\\max} = \\lambda\\,\\text{PRF}/4$.":
    "המכ״ם בודק את היסט הדופלר פעם אחת בכל פולס. היסט של יותר מחצי קצב הפולסים נראה כמו היסט אחר, איטי יותר: $v_{\\max} = \\lambda\\,\\text{PRF}/4$.",
  "Speed is read from a frequency, and a sharp frequency takes time: watch the target for a time $T$ and you get $\\Delta v = \\lambda/(2T)$.":
    "את המהירות קוראים מתוך תדר, ותדר חד דורש זמן: מסתכלים על המטרה במשך זמן $T$ ומקבלים $\\Delta v = \\lambda/(2T)$.",
  "Distance needs something short, and something short needs a wide band of frequencies: $\\Delta R = c/2B$.":
    "מרחק דורש משהו קצר, ומשהו קצר דורש סרט תדרים רחב: $\\Delta R = c/2B$.",
  "You only get the full gain when all the elements are in step. The phase shifters put them in step for the direction you want.":
    "מקבלים את מלוא ההגבר רק כשכל האלמנטים מתואמים. מזיזי הפאזה מתאמים אותם לכיוון שרוצים.",
  "It is the last amplifier before the antenna, so the most it can give is the most the radar can send.":
    "זהו המגבר האחרון לפני האנטנה, ולכן המקסימום שהוא יכול לתת הוא המקסימום שהמכ״ם יכול לשלוח.",
  "It stands first in line, so its own hiss is amplified by everything behind it. A quiet LNA makes a quiet receiver.":
    "הוא ראשון בתור, ולכן הרחש שלו מוגבר על ידי כל מה שאחריו. LNA שקט עושה מקלט שקט.",
  "It sets the $B$ in $N = kT_0FB$: a filter half as wide lets in half the noise.":
    "הוא קובע את ה־$B$ ב־$N = kT_0FB$: מסנן צר פי שניים מכניס חצי מהרעש.",
  "A filter is coils and capacitors put together so that only one band of frequencies gets through.":
    "מסנן הוא סלילים וקבלים שמחוברים כך שרק סרט תדרים אחד עובר.",
  "With I and Q the radar can tell coming from going, so the clear speeds run from $-v_{\\max}$ to $+v_{\\max}$. With only one of the two, both directions look the same.":
    "עם I ו־Q המכ״ם מבדיל בין מתקרב למתרחק, ולכן המהירויות הברורות הן מ־$-v_{\\max}$ עד $+v_{\\max}$. עם אחד מהם בלבד, שני הכיוונים נראים אותו דבר.",
  "The source makes the chirp. The wider it sweeps ($B$), the finer the distance: $\\Delta R = c/2B$.":
    "המקור יוצר את הצ׳ירפ. ככל שהוא סורק תחום רחב יותר ($B$), המרחק נמדד בעדינות רבה יותר: $\\Delta R = c/2B$.",
  "In an FMCW radar a farther target makes a higher beat frequency. The sampler can only follow frequencies up to half its own rate, and that sets the farthest clear distance.":
    "במכ״ם FMCW מטרה רחוקה יותר יוצרת תדר פעימה גבוה יותר. הדוגם יכול לעקוב רק אחרי תדרים עד חצי מהקצב שלו, וזה קובע את המרחק הברור הגדול ביותר.",
  "An echo that comes back before the switch has turned to \"listen\" is lost. With a pulse of 1 µs that is everything closer than 150 m.":
    "הד שחוזר לפני שהמתג עבר ל\"האזנה\" הולך לאיבוד. עם פולס של 1 µs, זה כל מה שקרוב יותר מ־150 m.",
  // ---------- bias tabs and operator.html ----------
  "operator skills →": "מיומנויות מפעיל ←",
  "operator skills": "מיומנויות מפעיל",
  "Operator skills": "מיומנויות מפעיל",
  "playground": "מגרש המשחקים",
  "radar": "מכ״ם",
  "Radar bias": "הטיית מכ״ם",
  "Find the bias": "למצוא את ההטיה",
  "Range bias": "הטיה בטווח",
  "Bearing bias": "הטיה באזימוט",
  "Elevation bias": "הטיה בהגבהה",
  "Range correction": "תיקון טווח",
  "Bearing correction": "תיקון אזימוט",
  "Elevation correction": "תיקון הגבהה",
  "Random error": "שגיאה אקראית",
  "Launches per site": "שיגורים לכל אתר",
  "The bias (the same error every time)": "ההטיה (אותה שגיאה בכל פעם)",
  "Your correction": "התיקון שלכם",
  "new hidden bias": "הטיה נסתרת חדשה",
  "show the answer": "להראות את התשובה",
  "Known launch sites, seen from above": "אתרי שיגור ידועים, במבט מלמעלה",
  "What does a bias do to the launch points the radar reports?": "מה עושה הטיה לנקודות השיגור שהמכ״ם מדווח?",
  "A bias is hidden in this radar. Use the known launch sites to find it, then correct it.":
    "במכ״ם הזה מוסתרת הטיה. השתמשו באתרי השיגור הידועים כדי למצוא אותה, ואז תקנו אותה.",
  "A bias is an error that is the same every time, unlike random error. Here the bearing is off by 0.15°: every arrow points sideways, and the far sites miss the most. The whole picture turns around the radar.":
    "הטיה היא שגיאה שחוזרת זהה בכל פעם, בניגוד לשגיאה אקראית. כאן האזימוט סוטה ב־0.15°: כל החצים מצביעים הצידה, והאתרים הרחוקים מחטיאים הכי הרבה. כל התמונה מסתובבת סביב המכ״ם.",
  "Set the bearing bias back to 0 and move the range bias: now every arrow points toward or away from the radar, about the same length near and far.":
    "החזירו את ההטיה באזימוט ל־0 והזיזו את ההטיה בטווח: עכשיו כל החצים מצביעים אל המכ״ם או ממנו, באורך דומה בקרוב וברחוק.",
  "Try the elevation bias: the radar sees the flight a little too high, so tracing it back down to the ground ends too far out. These misses grow with distance.":
    "נסו את ההטיה בהגבהה: המכ״ם רואה את המעוף קצת גבוה מדי, ולכן כשמשחזרים אותו אחורה עד הקרקע מגיעים רחוק מדי. ההחטאות האלה גדלות עם המרחק.",
  "Raise the random error: each launch now lands somewhere else (red dots). Add launches per site: the average settles down, but on the biased spot, not on the true site. Averaging removes random error, never a bias.":
    "הגדילו את השגיאה האקראית: כל שיגור נוחת עכשיו במקום אחר (נקודות אדומות). הוסיפו שיגורים לכל אתר: הממוצע מתייצב, אבל על הנקודה המוטה, לא על האתר האמיתי. מיצוע מעלים שגיאה אקראית, אף פעם לא הטיה.",
  "Ready? The <a href=\"#find\">Find the bias</a> tab hides a bias for you to find.":
    "מוכנים? בלשונית <a href=\"#find\">למצוא את ההטיה</a> מוסתרת הטיה שתצטרכו למצוא.",
  "Your correction is taken off every measurement. When it equals the hidden bias, the arrows shrink to almost nothing.":
    "התיקון שלכם מופחת מכל מדידה. כשהוא שווה להטיה הנסתרת, החצים מתכווצים כמעט לאפס.",
  "When the average miss is down to what random error alone leaves, you found it. Press \"show the answer\" to check.":
    "כשההחטאה הממוצעת ירדה למה שהשגיאה האקראית לבדה משאירה, מצאתם. לחצו על \"להראות את התשובה\" כדי לבדוק.",
  "Triangles: the known launch sites. Yellow arrows: where the radar says the launches started, on average. Red dots: single launches. Misses are drawn {}× longer, or they would be too small to see.":
    "משולשים: אתרי השיגור הידועים. חצים צהובים: מאיפה לפי המכ״ם יצאו השיגורים, בממוצע. נקודות אדומות: שיגורים בודדים. ההחטאות מצוירות ארוכות פי {}, אחרת היו קטנות מכדי לראות.",
  "Average miss: {} m. Random error alone would leave about {} m.": "החטאה ממוצעת: {} m. שגיאה אקראית לבדה הייתה משאירה בערך {} m.",
  "Found it! What is left is only the random error.": "מצאתם! מה שנשאר הוא רק השגיאה האקראית.",
  "The hidden bias: range {}, bearing {}, elevation {}.": "ההטיה הנסתרת: טווח {}, אזימוט {}, הגבהה {}.",
  "The tree is about how a radar is designed. This page is about what the person at the screen checks and does. One topic at a time.":
    "העץ עוסק באיך מתכננים מכ״ם. הדף הזה עוסק במה שהאדם שמול המסך בודק ועושה. נושא אחד בכל פעם.",
  "Bias and calibration": "הטיה וכיול",
  "A bias is an error that is the same on every measurement: the radar always reads the bearing a little too far clockwise, or the distance a little too long. It comes from small things: north set slightly wrong when the radar was put up, a radar that is not perfectly level, delays in cables and electronics, and air that bends the beam.":
    "הטיה היא שגיאה שזהה בכל מדידה: המכ״ם תמיד קורא את האזימוט קצת יותר מדי עם כיוון השעון, או את המרחק קצת ארוך מדי. היא נובעת מדברים קטנים: צפון שנקבע קצת לא נכון כשהמכ״ם הוצב, מכ״ם שלא מפולס לגמרי, השהיות בכבלים ובאלקטרוניקה, ואוויר שמכופף את האלומה.",
  "Why the operator cares: averaging many measurements cleans up random error, but not a bias, so every launch point the radar reports is off the same way. Launches from sites whose position is known show the bias, and the miss pattern tells which kind it is.":
    "למה זה חשוב למפעיל: מיצוע של מדידות רבות מנקה שגיאה אקראית, אבל לא הטיה, ולכן כל נקודת שיגור שהמכ״ם מדווח זזה באותו אופן. שיגורים מאתרים שמיקומם ידוע חושפים את ההטיה, ודפוס ההחטאות מראה איזה סוג היא.",
  "see what a bias does →": "לראות מה הטיה עושה ←",
  "find a hidden bias →": "למצוא הטיה נסתרת ←",
  "Close-up of one site": "תקריב של אתר אחד",
  "to the radar": "אל המכ״ם",
  "{}, {} from the radar.": "{}, {} מהמכ״ם.",
  "Average miss {} m:": "החטאה ממוצעת {} m:",
  "{} m away from the radar": "{} m הרחק מהמכ״ם",
  "{} m toward the radar": "{} m לכיוון המכ״ם",
  "{} m sideways, clockwise": "{} m הצידה, עם כיוון השעון",
  "{} m sideways, counterclockwise": "{} m הצידה, נגד כיוון השעון",
  "Click a site on the map to look at it here. True scale: one square is 100 m.": "לחצו על אתר במפה כדי לראות אותו כאן. קנה מידה אמיתי: כל משבצת היא 100 m.",
  "Start with the sideways part (orange in the close-up). If it grows from the near site A to the far site E, the bearing is off: move the bearing correction until it is gone everywhere.":
    "התחילו מהחלק שהצידה (כתום בתקריב). אם הוא גדל מהאתר הקרוב A לאתר הרחוק E, האזימוט סוטה: הזיזו את תיקון האזימוט עד שהוא נעלם בכל האתרים.",
  "Now the part toward or away from the radar (blue). About the same at A and at E means range; growing with distance means elevation. Remove it with those two corrections.":
    "עכשיו החלק שאל המכ״ם או ממנו (כחול). בערך אותו דבר ב־A וב־E אומר טווח; גדילה עם המרחק אומרת הגבהה. העלימו אותו בעזרת שני התיקונים האלה.",
  // ---------- bias-deck.html ----------
  "Where bias comes from":
    "מאיפה מגיעה הטיה",
  "← operator skills":
    "→ מיומנויות מפעיל",
  "A bias is a mistake that is the same on every measurement. It never comes from the target: it comes from the radar itself, from where it stands, and from the air. Most biases are tiny, a tenth of a degree or a few metres, but far away a tiny angle becomes a big miss.":
    "הטיה היא טעות שזהה בכל מדידה. היא אף פעם לא באה מהמטרה: היא באה מהמכ״ם עצמו, מהמקום שבו הוא עומד, ומהאוויר. רוב ההטיות זעירות, עשירית מעלה או כמה מטרים, אבל במרחק גדול זווית זעירה הופכת להחטאה גדולה.",
  "Bearing (direction)":
    "אזימוט (כיוון)",
  "North set slightly wrong":
    "צפון שנקבע קצת לא נכון",
  "Every bearing is measured from north. If the radar's north was set a little off when it was put up, every bearing is off by the same amount, and the whole picture turns around the radar.":
    "כל אזימוט נמדד מהצפון. אם הצפון של המכ״ם נקבע קצת לא נכון כשהוא הוצב, כל אזימוט סוטה באותה מידה, וכל התמונה מסתובבת סביב המכ״ם.",
  "Antenna turned on its mount":
    "אנטנה מסובבת על התושבת",
  "If the antenna sits slightly turned on the base it was lined up with, it adds the same turn to every bearing.":
    "אם האנטנה יושבת קצת מסובבת ביחס לבסיס שאליו כוונה, היא מוסיפה את אותו סיבוב לכל אזימוט.",
  "Timing of a turning antenna":
    "תזמון של אנטנה מסתובבת",
  "A turning antenna reports where it was pointing when the echo came back. If that angle is read a little late or early, every bearing shifts.":
    "אנטנה מסתובבת מדווחת לאן היא הצביעה כשההד חזר. אם הזווית הזאת נקראת קצת מאוחר או מוקדם, כל אזימוט זז.",
  "true north":
    "צפון אמיתי",
  "the radar's north":
    "הצפון של המכ״ם",
  "real target":
    "המטרה האמיתית",
  "where it is shown":
    "איפה היא מוצגת",
  "The radar measures every bearing from its own north. If that north is turned, everything it shows is turned by the same angle. (The angle is drawn much larger than in real life.)":
    "המכ״ם מודד כל אזימוט מהצפון שלו. אם הצפון הזה מסובב, כל מה שהוא מציג מסובב באותה זווית. (הזווית מצוירת הרבה יותר גדולה מבמציאות.)",
  "Elevation (up and down)":
    "הגבהה (למעלה ולמטה)",
  "The air bends the beam":
    "האוויר מכופף את האלומה",
  "The air gets thinner with height, so the beam curves slightly down. Targets look a little higher than they are, most of all near the horizon. Radars correct for an average air; on days the air is different, some error is left.":
    "האוויר נעשה דליל יותר עם הגובה, ולכן האלומה מתעקלת מעט כלפי מטה. מטרות נראות קצת גבוהות ממה שהן, בעיקר ליד האופק. מכ״מים מתקנים לפי אוויר ממוצע; בימים שבהם האוויר שונה, נשארת שגיאה.",
  "Echoes off the ground":
    "הדים מהקרקע",
  "At low angles part of the echo bounces off the ground and arrives together with the direct echo. The mix pulls the elevation reading.":
    "בזוויות נמוכות חלק מההד ניתז מהקרקע ומגיע יחד עם ההד הישיר. התערובת מושכת את קריאת ההגבהה.",
  "Antenna tilt":
    "הטיית האנטנה לאחור",
  "The up and down angle is measured from how far the antenna leans back. If that lean is not known exactly, every elevation is off.":
    "זווית ההגבהה נמדדת לפי כמה האנטנה נוטה לאחור. אם הנטייה הזאת לא ידועה בדיוק, כל הגבהה סוטה.",
  "A radar that is not level":
    "מכ״ם שאינו מפולס",
  "If the base leans a little, say toward north: looking north or south the elevation is off; looking east or west the bearing is off, more so the higher the target. The same lean gives a different error in every direction.":
    "אם הבסיס נוטה מעט, נניח לצפון: כשמסתכלים צפונה או דרומה ההגבהה סוטה; כשמסתכלים מזרחה או מערבה האזימוט סוטה, ויותר ככל שהמטרה גבוהה יותר. אותה נטייה נותנת שגיאה שונה בכל כיוון.",
  "Range (distance)":
    "טווח (מרחק)",
  "Delays in cables and electronics":
    "השהיות בכבלים ובאלקטרוניקה",
  "Distance comes from the echo's travel time. Every metre of cable and every part in the receiver adds a little delay. If it is not measured and taken off, every distance comes out too long.":
    "המרחק נקבע לפי זמן המעבר של ההד. כל מטר של כבל וכל רכיב במקלט מוסיפים השהיה קטנה. אם היא לא נמדדת ומופחתת, כל מרחק יוצא ארוך מדי.",
  "The clock":
    "השעון",
  "If the moment the pulse leaves is recorded slightly wrong, every distance shifts by the same amount.":
    "אם הרגע שבו הפולס יוצא נרשם קצת לא נכון, כל מרחק זז באותה מידה.",
  "What changes a bias over time":
    "מה משנה הטיה עם הזמן",
  "Moving the radar":
    "הזזת המכ״ם",
  "A new place means a new north, a new level and a new position. Everything set up before has to be checked again.":
    "מקום חדש פירושו צפון חדש, פילוס חדש ומיקום חדש. את כל מה שכויל קודם צריך לבדוק שוב.",
  "Sun and heat":
    "שמש וחום",
  "Heat bends the antenna and its stand a little during the day, so a bias can change between morning and afternoon.":
    "החום מכופף מעט את האנטנה ואת המעמד שלה במהלך היום, ולכן הטיה יכולה להשתנות בין הבוקר לאחר הצהריים.",
  "Replacing parts":
    "החלפת רכיבים",
  "A new cable or a new circuit card can change the delays, and with them the range bias.":
    "כבל חדש או כרטיס חדש יכולים לשנות את ההשהיות, ואיתן את ההטיה בטווח.",
  "A bias moves every measurement the same way. On the screen nothing looks wrong: the tracks are smooth and believable. That is what makes it dangerous.":
    "הטיה מזיזה כל מדידה באותו אופן. על המסך שום דבר לא נראה לא בסדר: המסלולים חלקים ואמינים. זה מה שהופך אותה למסוכנת.",
  "A range bias is different: the same number of metres near and far, always along the line to the radar.":
    "הטיה בטווח שונה: אותו מספר מטרים בקרוב וברחוק, תמיד לאורך הקו אל המכ״ם.",
  "What goes wrong":
    "מה משתבש",
  "The wrong launch point":
    "נקודת שיגור שגויה",
  "The radar traces a flight back to where it started. With a bias the whole flight is shifted, so the launch point it reports is shifted too. An elevation bias makes the flight look higher, so tracing it back down to the ground ends too far out.":
    "המכ״ם משחזר מעוף אחורה עד המקום שממנו התחיל. עם הטיה כל המעוף מוזז, ולכן גם נקודת השיגור שהוא מדווח מוזזת. הטיה בהגבהה גורמת למעוף להיראות גבוה יותר, ולכן השחזור עד הקרקע מגיע רחוק מדי.",
  "The wrong impact point":
    "נקודת פגיעה שגויה",
  "Tracing the flight forward has the same problem: the predicted impact point is off the same way.":
    "לחיזוי המעוף קדימה יש אותה בעיה: נקודת הפגיעה החזויה סוטה באותו אופן.",
  "Sure of itself, and wrong":
    "בטוח בעצמו, וטועה",
  "More measurements make random errors cancel, so the track looks smoother and more certain. A bias does not cancel. The track is smooth, certain and wrong, and nothing in the track itself shows it.":
    "יותר מדידות גורמות לשגיאות אקראיות להתבטל, ולכן המסלול נראה חלק ובטוח יותר. הטיה לא מתבטלת. המסלול חלק, בטוח וטועה, ושום דבר במסלול עצמו לא מראה את זה.",
  "Two radars disagree":
    "שני מכ״מים לא מסכימים",
  "If two radars watch the same target and one has a bias, each puts it in a slightly different place. The picture can show one target as two, or match the wrong targets together.":
    "אם שני מכ״מים צופים באותה מטרה ולאחד מהם יש הטיה, כל אחד שם אותה במקום קצת אחר. התמונה יכולה להציג מטרה אחת כשתיים, או לחבר יחד את המטרות הלא נכונות.",
  "Handing a target over":
    "העברת מטרה",
  "When a target is passed to another system, it gets this radar's numbers. A bias sends that system to look in the wrong place.":
    "כשמטרה מועברת למערכת אחרת, היא מקבלת את המספרים של המכ״ם הזה. הטיה שולחת את המערכת ההיא לחפש במקום הלא נכון.",
  "How we catch it: known launch sites":
    "איך תופסים אותה: אתרי שיגור ידועים",
  "A biased track looks normal, so the radar cannot find its own bias. We find it with launches from sites whose position we know exactly: we compare the known site with the launch point the radar reports. The difference is the miss.":
    "מסלול מוטה נראה רגיל, ולכן המכ״ם לא יכול למצוא את ההטיה של עצמו. אנחנו מוצאים אותה בעזרת שיגורים מאתרים שמיקומם ידוע לנו בדיוק: משווים את האתר הידוע לנקודת השיגור שהמכ״ם מדווח. ההפרש הוא ההחטאה.",
  "One site is not enough: the miss of one site cannot tell which bias caused it. Several sites, near and far, show a pattern:":
    "אתר אחד לא מספיק: ההחטאה של אתר אחד לא מגלה איזו הטיה גרמה לה. כמה אתרים, קרובים ורחוקים, מראים דפוס:",
  "sideways, growing with distance":
    "הצידה, וגדלה עם המרחק",
  ": bearing bias.":
    ": הטיה באזימוט.",
  "toward or away from the radar, the same near and far":
    "אל המכ״ם או ממנו, אותו דבר בקרוב וברחוק",
  ": range bias.":
    ": הטיה בטווח.",
  "toward or away from the radar, growing with distance":
    "אל המכ״ם או ממנו, וגדלה עם המרחק",
  ": elevation bias.":
    ": הטיה בהגבהה.",
  "Then we correct it, and check on the next launches that the misses have shrunk to only the random error.":
    "ואז מתקנים אותה, ובודקים בשיגורים הבאים שההחטאות הצטמקו לשגיאה האקראית בלבד.",
  "the slides →":
    "המצגת ←",
  "bearing error":
    "שגיאת אזימוט",
  "elevation error":
    "שגיאת הגבהה",
  "measurements averaged":
    "מדידות שמוצעו",
  "Looking north or south, the elevation is off by up to {}°. Looking east or west at {}° elevation, the bearing is off by up to {}°, and at the horizon by nothing.":
    "כשמסתכלים צפונה או דרומה, ההגבהה סוטה עד {}°. כשמסתכלים מזרחה או מערבה בהגבהה של {}°, האזימוט סוטה עד {}°, ובאופק בכלל לא.",
  "farther away":
    "רחוק יותר",
  "closer":
    "קרוב יותר",
  "from here: sure of itself, and wrong":
    "מכאן: בטוח בעצמו, וטועה",
  "seconds of tracking":
    "שניות של מעקב",
  "{} of {} right.":
    "{} מתוך {} נכונות.",
  "How a tiny error, the same on every measurement, moves the launch points a radar reports, where it comes from, and how we find it.":
    "איך טעות זעירה, שזהה בכל מדידה, מזיזה את נקודות השיגור שהמכ״ם מדווח, מאיפה היא מגיעה, ואיך מוצאים אותה.",
  "Start →":
    "להתחיל ←",
  "Use the buttons at the bottom, the arrow keys, or swipe.":
    "השתמשו בכפתורים למטה, במקשי החצים, או החליקו.",
  "real flight":
    "המעוף האמיתי",
  "what the radar reports":
    "מה שהמכ״ם מדווח",
  "A small angle becomes metres":
    "זווית קטנה הופכת למטרים",
  "The radar measures a distance and two angles: bearing (direction) and elevation (up and down). The position is worked out from them, so an angle error moves the point by about distance × angle, across the beam.":
    "המכ״ם מודד מרחק ושתי זוויות: אזימוט (כיוון) והגבהה (למעלה ולמטה). המיקום מחושב מהם, ולכן שגיאת זווית מזיזה את הנקודה בערך במרחק × זווית, לרוחב האלומה.",
  "0.1° ≈ 1.7 m for every km":
    "0.1° ≈ 1.7 m על כל km",
  "Distance to the target":
    "מרחק למטרה",
  "Target elevation":
    "הגבהת המטרה",
  "Sideways miss (bearing)":
    "החטאה הצידה (אזימוט)",
  "Up or down miss (elevation)":
    "החטאה למעלה או למטה (הגבהה)",
  "Seen from above":
    "מבט מלמעלה",
  "Seen from the side":
    "מבט מהצד",
  "The angles are drawn 20 times larger so you can see them. The numbers are true.":
    "הזוויות מצוירות גדולות פי 20 כדי שאפשר יהיה לראות אותן. המספרים אמיתיים.",
  "Random error averages out. Bias does not.":
    "שגיאה אקראית מתמצעת. הטיה לא.",
  "Random error scatters each measurement around a centre. A bias moves the centre itself. Averaging many measurements shrinks the scatter, but the average lands on the biased centre, not on the truth.":
    "שגיאה אקראית מפזרת כל מדידה סביב מרכז. הטיה מזיזה את המרכז עצמו. מיצוע של הרבה מדידות מקטין את הפיזור, אבל הממוצע נוחת על המרכז המוטה, לא על האמת.",
  "Measurements averaged":
    "מדידות שמוצעו",
  "The average misses the truth by":
    "הממוצע מחטיא את האמת ב־",
  "The bias part, which never shrinks":
    "החלק של ההטיה, שאף פעם לא קטן",
  "Where the measurements land. Cross: the truth. Ring: the biased centre. Diamond: their average.":
    "איפה המדידות נוחתות. צלב: האמת. טבעת: המרכז המוטה. מעוין: הממוצע שלהן.",
  "How far the average is from the truth, as more measurements are averaged. Dashed: what it would be with random error only.":
    "כמה רחוק הממוצע מהאמת, ככל שממצעים יותר מדידות. מקווקו: מה שהיה עם שגיאה אקראית בלבד.",
  "How much the base leans":
    "כמה הבסיס נוטה",
  "The error in each direction the radar looks.":
    "השגיאה בכל כיוון שהמכ״ם מסתכל אליו.",
  "Blue: elevation error.":
    "כחול: שגיאת הגבהה.",
  "Orange: bearing error.":
    "כתום: שגיאת אזימוט.",
  "Range bias, and what changes a bias":
    "הטיה בטווח, ומה משנה הטיה",
  "Bearing bias turns the whole picture":
    "הטיה באזימוט מסובבת את כל התמונה",
  "A bearing bias turns every measurement around the radar. The flight keeps its exact shape and still looks perfectly normal, so nothing in the track gives it away. The miss grows with the distance from the radar.":
    "הטיה באזימוט מסובבת כל מדידה סביב המכ״ם. המעוף שומר בדיוק על הצורה שלו ונראה רגיל לגמרי, ולכן שום דבר במסלול לא מסגיר אותה. ההחטאה גדלה עם המרחק מהמכ״ם.",
  "radar near the impact point":
    "מכ״ם ליד נקודת הפגיעה",
  "radar near the launch point":
    "מכ״ם ליד נקודת השיגור",
  "radar to the side":
    "מכ״ם בצד",
  "The launch point moves":
    "נקודת השיגור זזה",
  "The impact point moves":
    "נקודת הפגיעה זזה",
  "The flight is 20 km long. The turn is drawn 20 times larger; the numbers are true.":
    "אורך המעוף 20 km. הסיבוב מצויר גדול פי 20; המספרים אמיתיים.",
  "Seen from above. White: the real ground track. Orange: what the radar reports. Triangle: launch point. Ring: impact point.":
    "מבט מלמעלה. לבן: המסלול האמיתי על הקרקע. כתום: מה שהמכ״ם מדווח. משולש: נקודת שיגור. טבעת: נקודת פגיעה.",
  "Elevation bias lifts the flight":
    "הטיה בהגבהה מרימה את המעוף",
  "An elevation bias makes every point look higher (or lower) by about distance × angle. Near the ground the flight is shallow, so a small height error becomes a long shift along the ground: about height error ÷ the slope of the flight.":
    "הטיה בהגבהה גורמת לכל נקודה להיראות גבוהה (או נמוכה) יותר בערך במרחק × זווית. ליד הקרקע המעוף שטוח, ולכן שגיאת גובה קטנה הופכת להזזה ארוכה לאורך הקרקע: בערך שגיאת הגובה ÷ שיפוע המעוף.",
  "Launch angle":
    "זווית שיגור",
  "Height error near the launch point":
    "שגיאת גובה ליד נקודת השיגור",
  "The launch point moves along the ground":
    "נקודת השיגור זזה לאורך הקרקע",
  "The radar is 2 km past the impact point, 22 km from the launch point. The tilt is drawn 20 times larger; the numbers are true.":
    "המכ״ם נמצא 2 km מעבר לנקודת הפגיעה, 22 km מנקודת השיגור. ההטיה מצוירת גדולה פי 20; המספרים אמיתיים.",
  "Seen from the side. White: the real flight. Orange: what the radar reports, traced down to the ground (dotted).":
    "מבט מהצד. לבן: המעוף האמיתי. כתום: מה שהמכ״ם מדווח, משוחזר עד הקרקע (מנוקד).",
  "Every new measurement makes the tracker more certain: the zone where it thinks the launch point is keeps shrinking. With a bias, the real error stops shrinking at distance × bias. From then on the tracker is sure of itself, and wrong.":
    "כל מדידה חדשה הופכת את העוקב לבטוח יותר: האזור שבו הוא חושב שנקודת השיגור נמצאת ממשיך להצטמק. עם הטיה, השגיאה האמיתית מפסיקה להצטמק במרחק × הטיה. מכאן והלאה העוקב בטוח בעצמו, וטועה.",
  "Launch point 22 km from the radar, two measurements a second. A simplified picture, not a real tracker.":
    "נקודת שיגור 22 km מהמכ״ם, שתי מדידות בשנייה. תמונה מפושטת, לא עוקב אמיתי.",
  "Red: the real launch-point error.":
    "אדום: השגיאה האמיתית בנקודת השיגור.",
  "Blue: the zone the tracker believes in.":
    "כחול: האזור שהעוקב מאמין בו.",
  "Orange dashed: the bias floor.":
    "כתום מקווקו: רצפת ההטיה.",
  "Quick check":
    "בדיקה מהירה",
  "Tap an answer.":
    "הקישו על תשובה.",
  "A bearing bias of 0.1°, a launch site 30 km away. About how far off is the launch point the radar reports?":
    "הטיה של 0.1° באזימוט, אתר שיגור במרחק 30 km. בערך כמה רחוק מהאמת נקודת השיגור שהמכ״ם מדווח?",
  "30 km × 1.7 m per km ≈ 52 m.":
    "30 km × 1.7 m לכל km ≈ 52 m.",
  "The same elevation bias, three launch angles. Whose launch point moves furthest along the ground?":
    "אותה הטיה בהגבהה, שלוש זוויות שיגור. נקודת השיגור של מי זזה הכי רחוק לאורך הקרקע?",
  "steep, 70°":
    "תלול, 70°",
  "medium, 45°":
    "בינוני, 45°",
  "flat, 20°":
    "שטוח, 20°",
  "A flat flight turns a small height error into a long shift along the ground.":
    "מעוף שטוח הופך שגיאת גובה קטנה להזזה ארוכה לאורך הקרקע.",
  "The tracker averages 200 measurements. What happens to a bias?":
    "העוקב ממצע 200 מדידות. מה קורה להטיה?",
  "it shrinks a lot":
    "היא קטנה הרבה",
  "it shrinks a little":
    "היא קטנה קצת",
  "it stays the same":
    "היא נשארת אותו דבר",
  "Averaging only cancels errors that change from one measurement to the next. A bias is the same on all of them.":
    "מיצוע מבטל רק שגיאות שמשתנות ממדידה למדידה. הטיה זהה בכולן.",
  "At the known sites, the misses point sideways and grow with distance. Which bias is it?":
    "באתרים הידועים, ההחטאות פונות הצידה וגדלות עם המרחק. איזו הטיה זו?",
  "bearing":
    "אזימוט",
  "elevation":
    "הגבהה",
  "A bearing bias turns the picture around the radar, so far sites move sideways the most.":
    "הטיה באזימוט מסובבת את התמונה סביב המכ״ם, ולכן אתרים רחוקים זזים הצידה הכי הרבה.",
  "The misses point away from the radar, about the same size near and far. Which bias is it?":
    "ההחטאות פונות הרחק מהמכ״ם, בערך באותו גודל בקרוב וברחוק. איזו הטיה זו?",
  "A range bias adds the same metres to every distance.":
    "הטיה בטווח מוסיפה אותם מטרים לכל מרחק.",
  "What to remember":
    "מה לזכור",
  "Distance multiplies an angle error":
    "המרחק מכפיל שגיאת זווית",
  "Miss ≈ distance × angle. 0.1° costs about 1.7 m for every km.":
    "החטאה ≈ מרחק × זווית. 0.1° עולה בערך 1.7 m על כל km.",
  "Bearing bias turns the picture":
    "הטיה באזימוט מסובבת את התמונה",
  "Everything turns around the radar. The track still looks normal.":
    "הכול מסתובב סביב המכ״ם. המסלול עדיין נראה רגיל.",
  "Elevation bias lifts it":
    "הטיה בהגבהה מרימה אותה",
  "Heights are off by distance × angle, and a shallow flight turns that into a long shift along the ground.":
    "הגבהים סוטים במרחק × זווית, ומעוף שטוח הופך את זה להזזה ארוכה לאורך הקרקע.",
  "Range bias is the same everywhere":
    "הטיה בטווח זהה בכל מקום",
  "The same metres near and far, along the line to the radar.":
    "אותם מטרים בקרוב וברחוק, לאורך הקו אל המכ״ם.",
  "Averaging does not remove it":
    "מיצוע לא מסלק אותה",
  "Random error shrinks; a bias stays, and the tracker becomes sure of a wrong answer.":
    "שגיאה אקראית קטנה; הטיה נשארת, והעוקב נעשה בטוח בתשובה שגויה.",
  "Known launch sites find it":
    "אתרי שיגור ידועים מוצאים אותה",
  "Compare known sites with the launch points the radar reports, read the pattern, correct, and check again.":
    "משווים אתרים ידועים לנקודות השיגור שהמכ״ם מדווח, קוראים את הדפוס, מתקנים, ובודקים שוב.",
  "Simplified physics throughout: flat ground, no air drag. The numbers are examples, not the performance of any real radar.":
    "פיזיקה מפושטת לאורך כל הדרך: קרקע שטוחה, בלי גרר אוויר. המספרים הם דוגמאות, לא הביצועים של מכ״ם אמיתי כלשהו.",
  "← back":
    "→ אחורה",
  "next →":
    "הבא ←",
  "Title":
    "פתיחה",
  "Angles become metres":
    "זוויות הופכות למטרים",
  "Random error and bias":
    "שגיאה אקראית והטיה",
  "Where it comes from: bearing":
    "מאיפה היא מגיעה: אזימוט",
  "Where it comes from: elevation":
    "מאיפה היא מגיעה: הגבהה",
  "Range, and changes over time":
    "טווח, ושינויים לאורך זמן",
  "How we catch it":
    "איך תופסים אותה",
  "The impact point moves along the ground":
    "נקודת הפגיעה זזה לאורך הקרקע",
  "Close-up of the launch point":
    "תקריב של נקודת השיגור",
  "Close-up of the impact point":
    "תקריב של נקודת הפגיעה",
  "The close-ups are true scale, not enlarged: what you see is the real tilt.":
    "התקריבים בקנה מידה אמיתי, לא מוגדלים: מה שרואים הוא ההטיה האמיתית.",
  "the whole flight":
    "כל המעוף",
  "close-ups":
    "תקריבים",
};

// ---------- the code ----------
let RTL = false;
try { RTL = localStorage.radarLang === 'he'; } catch { /* storage switched off: English only */ }

// inside Hebrew, keep a number and its unit (or a few English words) together and left to right: 77 GHz, −13 dB, ±5 m/s.
// \u2066 ... \u2069 are invisible marks that do that. Tags, formulas and &codes; are left alone.
const iso = s => s.replace(/<\/?[a-z][^>]*>|\$[^$]+\$|&\w+;|(?:[±−+<≈] ?)?[\wλτµ°%²](?:(?![,.:] )[ .,:/×=+≈−–'-]{0,3}[\wλτµ°%²])*/gi,
  m => /^(<\/?[a-z]|\$|&)/i.test(m) ? m : `\u2066${m.replace(/ /g, '\u00a0')}\u2069`);   // \u00a0: a space where the line may not break

// _`Blurred by ${x}.` looks up 'Blurred by {}.' ; _('text') looks up the text. In English it gives back what it got.
const _ = (s, ...values) => {
  const key = s.raw ? s.join('{}') : s, he = RTL && HE[key];
  let i = 0;
  const text = s.raw ? (he || key).replace(/\{\}/g, () => values[i++]) : he || key;
  return he ? `\u2067${iso(text)}\u2069` : text;
};

if (RTL) {
  Object.assign(document.documentElement, { lang: 'he', dir: 'rtl' });
  document.head.insertAdjacentHTML('beforeend', `
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre&family=Heebo:wght@400;600&display=swap">
    <style>
      body, svg text, figcaption small { font-family: "Fira Code", Heebo, Arial, sans-serif !important; }
      h1, aside h2, aside h3, #knobs h2, #intro h2, .col, .catch b, figcaption, svg .lab { font-family: KaTeX_Main, "Frank Ruhl Libre", "Times New Roman", serif !important; word-spacing: 0; }
      body { word-spacing: -.2em; }                              /* Fira Code's spaces are too wide for Hebrew */
      #stage, svg, input[type=range] { direction: ltr; }          /* pictures and sliders still run left to right */
      .node, .col { direction: rtl; }
      .katex, .tm { direction: ltr; unicode-bidi: isolate; white-space: nowrap; word-spacing: 0; }
      .tm { margin: 0 0 0 6px; }
      output, .card .v, #now { unicode-bidi: plaintext; text-align: right; }
    </style>`);
  // the data: names, explanations, clip labels, and the words inside formulas
  const formula = f => f.replace(/\\text\{([^}]*)\}/g, (m, w) => HE[w.trim()] ? `\\text{${w.replace(w.trim(), HE[w.trim()])}}` : m);
  for (const x of [...NODES, ...LINKS, ...BASICS]) {
    for (const k of ['name', 'what', 'catch', 'why']) if (x[k]) x[k] = _(x[k]);
    if (x.formula) x.formula = formula(x.formula);
    x.clips = x.clips?.map(([video, from, to, label]) => [video, from, to, _(label)]);
  }
  // the words already on the page
  document.title = _(document.title);
  document.querySelectorAll('[title]').forEach(e => { e.title = _(e.title); });
  for (const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); w.nextNode();) {
    const n = w.currentNode, words = n.data.trim();
    if (words) n.data = n.data.replace(words, () => _(words));
  }
}

// the button, after the links at the top
{
  const b = document.createElement('button'), links = document.querySelectorAll('header > a');
  b.className = links[0].className;
  b.style.cssText = 'background: none; cursor: pointer;';
  b.textContent = RTL ? 'English' : 'עברית';
  b.lang = RTL ? 'en' : 'he';
  b.onclick = () => { keep(); localStorage.radarLang = RTL ? 'en' : 'he'; location.reload(); };   // keep() is in each page
  links[links.length - 1].after(b);
}
