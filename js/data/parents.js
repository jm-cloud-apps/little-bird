// Little Bird: parent journey and tips content.
// Default journey: the app builds a personal timeline from the due date.
// offsetWeeks is relative to the due date: pregnancy weeks are negative (week 8 of pregnancy = -32), birth = 0, after birth positive (2 months old ≈ 8.7 -> use 9).
// General guidance only (AAP/CDC/ACOG style); always follow your own care team's advice.

// range: optional [start, end] window in the same weeks-from-due-date/birth frame as offsetWeeks.
window.JOURNEY_DEFAULTS = [
  { id: "j-confirm", offsetWeeks: -34, range: [-36,-34], phase: "pregnancy", emoji: "💛", title: "Confirm pregnancy & book first prenatal visit", detail: "A home test is very reliable. Call your OB, midwife or family doctor and start a daily prenatal vitamin with folic acid if you haven't already." },
  { id: "j-first-visit", offsetWeeks: -32, range: [-32,-30], phase: "pregnancy", emoji: "🩺", title: "First prenatal visit", detail: "Expect a health history, blood work and a chat about due date, medications and lifestyle. Bring your questions — no question is too small." },
  { id: "j-dating-scan", offsetWeeks: -31, range: [-32,-28], phase: "pregnancy", emoji: "🔍", title: "Dating ultrasound", detail: "An early ultrasound (often 8-12 weeks) confirms the heartbeat and gives the most accurate due date." },
  { id: "j-nipt", offsetWeeks: -30, range: [-30,-27], phase: "pregnancy", emoji: "🧬", title: "Consider NIPT blood screening", detail: "Cell-free DNA screening can be done from 10 weeks to check for common chromosomal conditions. It's optional — ask what's right for you." },
  { id: "j-nt-scan", offsetWeeks: -28, range: [-29,-26], phase: "pregnancy", emoji: "📏", title: "NT scan / first-trimester screening", detail: "Usually between 11 and 14 weeks, this ultrasound measures the fluid at the back of baby's neck as part of screening." },
  { id: "j-announce", offsetWeeks: -27, phase: "pregnancy", emoji: "📣", title: "Share the news (optional)", detail: "Many people wait until after the first trimester, but there's no rule. Share when it feels right for you." },
  { id: "j-registry", offsetWeeks: -24, phase: "pregnancy", emoji: "📝", title: "Start your baby registry", detail: "Focus on the essentials: a safe sleep space, car seat, diapers and feeding supplies. Hand-me-downs are great — except car seats with unknown history." },
  { id: "j-anatomy-scan", offsetWeeks: -20, range: [-22,-18], phase: "pregnancy", emoji: "👶", title: "Anatomy scan", detail: "Around 18-22 weeks, a detailed ultrasound checks baby's growth, organs and the placenta. You can often learn the sex if you want to." },
  { id: "j-self-care-2t", offsetWeeks: -18, phase: "pregnancy", emoji: "🧘", title: "Check in on your own wellbeing", detail: "Gentle movement, good sleep and honest talks with your partner help. Mention any low mood or anxiety at your next visit." },
  { id: "j-leave", offsetWeeks: -15, phase: "pregnancy", emoji: "🗂️", title: "Sort out parental leave paperwork", detail: "Talk to HR about leave, benefits and notice deadlines for both parents. Many programs need forms filed weeks before the due date." },
  { id: "j-glucose", offsetWeeks: -14, range: [-16,-12], phase: "pregnancy", emoji: "🧃", title: "Glucose screening test", detail: "Between 24 and 28 weeks, a sugary drink and blood test screen for gestational diabetes, which is common and manageable." },
  { id: "j-tdap", offsetWeeks: -12, range: [-13,-4], phase: "pregnancy", emoji: "💉", title: "Tdap (whooping cough) vaccine", detail: "Recommended in every pregnancy, ideally 27-36 weeks, so your antibodies protect baby in the first months. Ask about flu and RSV vaccines too." },
  { id: "j-classes", offsetWeeks: -11, range: [-12,-6], phase: "pregnancy", emoji: "🎓", title: "Take childbirth & infant CPR classes", detail: "Classes on labor, breastfeeding, newborn care and infant CPR build confidence. Partners benefit just as much." },
  { id: "j-tour-plan", offsetWeeks: -10, phase: "pregnancy", emoji: "🏥", title: "Tour your birth place & draft a birth plan", detail: "Learn where to go and when. Keep your birth plan short and flexible — preferences for pain relief, support people and newborn care." },
  { id: "j-pediatrician", offsetWeeks: -9, phase: "pregnancy", emoji: "👩‍⚕️", title: "Choose a pediatrician", detail: "Meet a few if you can. Ask about after-hours care, hospital affiliation and their approach to feeding and vaccines." },
  { id: "j-babyproof-basics", offsetWeeks: -7, phase: "pregnancy", emoji: "🔥", title: "Check smoke & CO alarms", detail: "Test smoke and carbon monoxide alarms and set your water heater to 120°F (49°C) or lower before baby arrives." },
  { id: "j-car-seat", offsetWeeks: -6, phase: "pregnancy", emoji: "🚗", title: "Install the car seat", detail: "Install a rear-facing seat and have it checked by a certified technician. You'll need it to drive home from the hospital." },
  { id: "j-hospital-bag", offsetWeeks: -5, range: [-6,-4], phase: "pregnancy", emoji: "🎒", title: "Pack the hospital bag", detail: "Have bags ready by 36 weeks. See the hospital bag checklist in Tips." },
  { id: "j-gbs", offsetWeeks: -4, range: [-4,-3], phase: "pregnancy", emoji: "🧫", title: "Group B strep (GBS) test", detail: "A quick swab at 36-37 weeks. If positive, you'll get antibiotics during labor to protect baby — very common and routine." },
  { id: "j-freeze-meals", offsetWeeks: -3, phase: "pregnancy", emoji: "🍲", title: "Stock the freezer & line up help", detail: "Freeze easy meals and stock snacks. Make a list of friends who offered help and what you'd actually like them to do." },
  { id: "j-due-date", offsetWeeks: 0, range: [-3,2], phase: "birth", emoji: "🐣", title: "Due date — welcome, little one!", detail: "Only a small share of babies arrive on their due date; anywhere from 37 to 42 weeks is normal. Call your provider when labor starts." },
  { id: "j-first-peds", offsetWeeks: 1, range: [0.43,0.71], phase: "baby", emoji: "🩺", title: "First pediatrician visit (3-5 days old)", detail: "Checks weight, feeding and jaundice. It's normal for babies to lose some weight at first and regain it by about 2 weeks." },
  { id: "j-stump", offsetWeeks: 2, range: [1,3], phase: "baby", emoji: "🌱", title: "Umbilical stump falls off", detail: "Usually within 1-3 weeks. Keep it clean and dry; call the doctor if you see redness spreading, pus or a bad smell." },
  { id: "j-2-week", offsetWeeks: 2, phase: "baby", emoji: "⚖️", title: "2-week check-up", detail: "The doctor confirms baby is back to birth weight and feeding well. A great time to ask about sleep, poop and spit-up." },
  { id: "j-mood-check", offsetWeeks: 3, phase: "baby", emoji: "💗", title: "Postpartum mood check-in", detail: "Baby blues usually fade by 2 weeks. If sadness, worry or intrusive thoughts linger or worsen, call your provider — for either parent." },
  { id: "j-1-month", offsetWeeks: 4, phase: "baby", emoji: "📅", title: "1-month well visit", detail: "Growth check and a chance to talk about feeding, tummy time and how you're coping. Some babies get their second hepatitis B dose." },
  { id: "j-postpartum-visit", offsetWeeks: 6, range: [3,12], phase: "baby", emoji: "🌷", title: "Postpartum check-up (~6 weeks)", detail: "Your own visit to check healing, mood, contraception and when to return to exercise and sex. Ideally a first contact happens within 3 weeks." },
  { id: "j-smile", offsetWeeks: 7, range: [6,8], phase: "baby", emoji: "😊", title: "First social smile", detail: "Somewhere around 6-8 weeks, baby smiles back at you. Talk, sing and make faces — it's real connection." },
  { id: "j-2-month", offsetWeeks: 9, phase: "baby", emoji: "💉", title: "2-month well visit & vaccines", detail: "The first big round of routine vaccines. Cuddles, feeding and a dose of infant acetaminophen (if your doctor okays it) help afterwards." },
  { id: "j-date-night", offsetWeeks: 12, phase: "baby", emoji: "🕯️", title: "Plan a date night", detail: "Even an hour out — or a takeout dinner after bedtime — helps you reconnect as partners. A trusted sitter or family member can step in." },
  { id: "j-4-month", offsetWeeks: 17, phase: "baby", emoji: "💉", title: "4-month well visit & vaccines", detail: "Baby may be rolling, laughing and grabbing toys. Expect the second round of vaccines and a check on head control." },
  { id: "j-babyproof", offsetWeeks: 22, phase: "baby", emoji: "🔒", title: "Baby-proof before baby moves", detail: "Anchor furniture and TVs, add outlet covers and gates, and save Poison Control (US: 1-800-222-1222) in your phone." },
  { id: "j-6-month", offsetWeeks: 26, phase: "baby", emoji: "💉", title: "6-month well visit & vaccines", detail: "Third round of vaccines; flu shot is recommended from 6 months. Ask about starting solids and fluoride." },
  { id: "j-solids", offsetWeeks: 26, phase: "baby", emoji: "🥄", title: "Start solid foods (~6 months)", detail: "Look for readiness: sitting with support, good head control, interest in food. Introduce common allergens like peanut early, as advised." },
  { id: "j-crawling", offsetWeeks: 35, range: [30,43], phase: "baby", emoji: "🐛", title: "Crawling (or scooting!)", detail: "Many babies crawl between 7 and 10 months; some skip it entirely. Get down on the floor to spot hazards at their level." },
  { id: "j-9-month", offsetWeeks: 39, phase: "baby", emoji: "🩺", title: "9-month well visit", detail: "Includes a developmental screening. Babies this age may pull to stand, clap and get upset when you leave — all normal." },
  { id: "j-first-words", offsetWeeks: 48, range: [43,61], phase: "baby", emoji: "🗣️", title: "First words", detail: "Many babies say \"mama\" or \"dada\" with meaning around 10-14 months. Narrate your day and read together to grow language." },
  { id: "j-12-month", offsetWeeks: 52, phase: "toddler", emoji: "🎂", title: "First birthday & 12-month visit", detail: "Vaccines including MMR and varicella, plus lead and anemia checks in many places. Whole milk can usually start now. Happy birthday!" },
  { id: "j-dentist", offsetWeeks: 53, phase: "toddler", emoji: "🦷", title: "First dental visit", detail: "Recommended by the first birthday or within 6 months of the first tooth. Brush twice a day with a rice-grain smear of fluoride toothpaste." },
  { id: "j-walking", offsetWeeks: 56, range: [39,78], phase: "toddler", emoji: "👣", title: "First steps", detail: "Most children walk between 9 and 18 months. Barefoot at home helps balance; shoes are just for protection outside." },
  { id: "j-15-month", offsetWeeks: 65, phase: "toddler", emoji: "💉", title: "15-month well visit", detail: "More catch-up vaccines and a check on walking, pointing and a few words." },
  { id: "j-18-month", offsetWeeks: 78, phase: "toddler", emoji: "🩺", title: "18-month well visit", detail: "Includes developmental and autism screening. Toddlers may say 10+ words and point to show you things." },
  { id: "j-24-month", offsetWeeks: 104, phase: "toddler", emoji: "🎈", title: "2nd birthday & 24-month visit", detail: "Another autism screening and growth check. Toddlers can often run, kick a ball and follow two-step instructions." },
  { id: "j-two-words", offsetWeeks: 106, phase: "toddler", emoji: "💬", title: "Two-word phrases", detail: "Around age 2, phrases like \"more milk\" appear. If your child has under 50 words or no phrases by 2, ask about a speech check." },
  { id: "j-potty", offsetWeeks: 117, range: [104,156], phase: "toddler", emoji: "🚽", title: "Watch for potty readiness", detail: "Signs include staying dry for 2 hours, noticing a wet diaper and following simple directions. Most kids are ready between 2 and 3." },
  { id: "j-30-month", offsetWeeks: 130, phase: "toddler", emoji: "🩺", title: "30-month well visit", detail: "Developmental screening and a chat about sleep, behavior, picky eating and preschool plans." },
  { id: "j-preschool", offsetWeeks: 156, phase: "toddler", emoji: "🎒", title: "3rd birthday & preschool readiness", detail: "Many three-year-olds are ready for preschool: they play alongside others, talk in sentences and manage short separations." }
];

window.PARENT_TIPS = [
  {
    id: "hospital-bag",
    title: "Hospital bag checklist",
    emoji: "🎒",
    intro: "Pack by 36 weeks so you can grab and go — keep it simple.",
    tips: [
      "ID, insurance card, hospital paperwork and a copy of your birth plan.",
      "Phone, a long charging cable and headphones.",
      "Comfy robe, nursing bras or loose tops, nonslip socks and slippers.",
      "Loose, high-waisted underwear and a going-home outfit that fits at 6 months pregnant.",
      "Toiletries: lip balm, hair ties, toothbrush, glasses or contacts.",
      "Baby: a going-home outfit, a hat, a blanket and an installed rear-facing car seat.",
      "Snacks and a water bottle with a straw for you and your support person.",
      "Partner bag: change of clothes, pillow, chargers and any medications."
    ]
  },
  {
    id: "sleep",
    title: "Safe sleep",
    emoji: "😴",
    intro: "Safe sleep habits greatly lower the risk of SIDS and sleep-related accidents.",
    tips: [
      "Follow the ABCs: baby sleeps Alone, on their Back, in a Crib or bassinet.",
      "Use a firm, flat mattress with only a fitted sheet — no pillows, blankets, bumpers or toys.",
      "Room-share (not bed-share) ideally for at least the first 6 months.",
      "Never sleep with baby on a couch or armchair — it's especially dangerous.",
      "Use a wearable blanket or sleep sack instead of loose blankets.",
      "Stop swaddling as soon as baby shows signs of trying to roll.",
      "Keep the room at a comfortable temperature; avoid overheating and hats indoors.",
      "Offer a pacifier at sleep time once feeding is going well.",
      "Move baby to a flat sleep space if they fall asleep in a car seat, swing or carrier."
    ]
  },
  {
    id: "feeding",
    title: "Feeding",
    emoji: "🍼",
    intro: "Breast milk, formula or both — a fed, growing baby and a supported parent are what count.",
    tips: [
      "Newborns usually eat 8-12 times in 24 hours, about every 2-3 hours.",
      "Watch early hunger cues: rooting, sucking on hands, lip smacking. Crying is a late cue.",
      "Breastfeeding: aim for a deep latch with baby's mouth wide open; pain past the first seconds isn't normal.",
      "A lactation consultant can help with latch, supply or pain — ask early.",
      "Formula: mix exactly as the label says and never add extra water.",
      "Try paced bottle feeding: hold the bottle level and pause often so baby controls the flow.",
      "Expect about 6+ wet diapers a day after day 5 — a good sign baby is getting enough.",
      "Burp during and after feeds; some spit-up is normal if baby is growing well.",
      "Babies don't need water or juice before 6 months."
    ]
  },
  {
    id: "diapering-bathing",
    title: "Diapering & bathing",
    emoji: "🛁",
    intro: "You'll change thousands of diapers — a few basics make it easy.",
    tips: [
      "Keep one hand on baby at all times on a changing table.",
      "Wipe front to back, and let skin air-dry before a fresh diaper.",
      "Use a thick barrier cream (zinc oxide or petroleum jelly) to prevent and treat diaper rash.",
      "Sponge bathe until the umbilical stump falls off and heals.",
      "Two or three baths a week is plenty for a newborn; daily bathing can dry the skin.",
      "Keep bath water warm, not hot — test with your wrist or elbow.",
      "Never leave baby alone in the bath, even for a second.",
      "First poops are dark and sticky; they turn mustard-yellow (breastfed) or tan (formula)."
    ]
  },
  {
    id: "soothing",
    title: "Soothing a crying baby",
    emoji: "🫶",
    intro: "All babies cry — sometimes a lot — and it isn't a sign you're doing anything wrong.",
    tips: [
      "Check the basics first: hunger, diaper, too hot or cold, needs burping.",
      "Try the 5 S's: Swaddle, Side/stomach hold (while awake), Shush, Swing gently and Suck.",
      "Crying often peaks around 6-8 weeks and eases by 3-4 months — the Period of PURPLE Crying.",
      "Skin-to-skin, a walk outside or a warm bath can reset a fussy baby.",
      "White noise and a dim room help overstimulated babies wind down.",
      "If you feel overwhelmed, put baby down safely in the crib and step away for a few minutes.",
      "Never, ever shake a baby. It can cause lifelong brain injury or death.",
      "Call the doctor if crying sounds different, comes with fever or baby won't feed."
    ]
  },
  {
    id: "postpartum",
    title: "Postpartum recovery & mental health",
    emoji: "🌷",
    intro: "Recovery takes weeks to months — your health matters as much as baby's.",
    tips: [
      "Rest when you can, accept help and eat and drink regularly, especially if nursing.",
      "Bleeding (lochia) can last up to 6 weeks and should slowly lighten.",
      "Baby blues — tearfulness and mood swings — are common and usually fade within 2 weeks.",
      "Postpartum depression lasts longer and feels heavier; it's common and very treatable.",
      "Postpartum anxiety can show up as racing thoughts, constant worry or trouble sleeping even when baby sleeps.",
      "Partners can get postpartum depression too — check in on each other.",
      "Call your provider for heavy bleeding, fever, a painful red breast, leg swelling or a severe headache.",
      "Call 911 for chest pain, trouble breathing, seizures or thoughts of harming yourself or baby.",
      "In the US, the Maternal Mental Health Hotline (1-833-852-6262) is free and open 24/7."
    ]
  },
  {
    id: "partners",
    title: "Partners & support",
    emoji: "🤝",
    intro: "A new baby is a team project — clear roles and kind boundaries help everyone.",
    tips: [
      "Talk before the birth about who handles night feeds, laundry, meals and appointments.",
      "Split nights into shifts so each of you gets one longer stretch of sleep.",
      "The non-birthing partner can own diapers, burping, baths and skin-to-skin.",
      "Agree on visitor rules early: when, how long, and handwashing or vaccines required.",
      "It's okay to say \"not yet\" to visitors — you can share photos instead.",
      "Give helpers specific jobs: a meal, a load of laundry, a dog walk.",
      "Check in daily with a simple \"How are you really doing?\"",
      "Expect some friction; tiredness makes everyone short-tempered. Be generous with each other."
    ]
  },
  {
    id: "safety",
    title: "Baby-proofing & safety",
    emoji: "🔒",
    intro: "Most injuries happen at home, and a few changes prevent most of them.",
    tips: [
      "Keep kids rear-facing in the car seat as long as possible, until they reach the seat's height or weight limit.",
      "No bulky coats in the car seat; buckle snugly and add a blanket over the straps.",
      "Anchor dressers, bookcases and TVs to the wall — tip-overs are a serious hazard.",
      "Set your water heater to 120°F (49°C) or lower to prevent scalds.",
      "Lock up medicines, cleaners, button batteries and magnets, and keep them out of reach.",
      "Save Poison Control in your phone (US: 1-800-222-1222).",
      "Use stair gates at the top and bottom of stairs once baby is mobile.",
      "Install window guards or stops; screens don't stop falls.",
      "Stay within arm's reach near any water — babies can drown in an inch of water."
    ]
  },
  {
    id: "money-admin",
    title: "Money & admin",
    emoji: "💼",
    intro: "A little paperwork now saves stress later.",
    tips: [
      "Register the birth and order a birth certificate; the hospital usually starts the process.",
      "Apply for baby's Social Security number or national ID — often a box on the birth form.",
      "Add baby to your health insurance quickly; in the US you usually have 30 days after birth.",
      "Ask about childcare early — many waitlists are long, so sign up during pregnancy.",
      "Budget for diapers, formula or pump supplies, childcare and any unpaid leave.",
      "Check whether you can use a dependent-care account or child tax benefits.",
      "Update or write a will, name a guardian and review life insurance.",
      "Consider opening an education savings account once things settle."
    ]
  },
  {
    id: "call-doctor",
    title: "When to call the doctor",
    emoji: "📞",
    intro: "Trust your gut — calling to ask is always okay, day or night.",
    tips: [
      "Under 3 months: a rectal temperature of 100.4°F (38°C) or higher needs a call right away.",
      "Fewer than 3-4 wet diapers a day, a dry mouth or a sunken soft spot can mean dehydration.",
      "Yellow skin or eyes that spreads or worsens, especially in the first week.",
      "Trouble breathing: fast breathing, flaring nostrils, grunting or ribs pulling in.",
      "Very sleepy, floppy or hard to wake, or refusing several feeds in a row.",
      "Repeated forceful vomiting, green vomit or blood in poop.",
      "Any fever over 104°F (40°C) at any age, or a fever lasting more than 2-3 days.",
      "Call 911 for blue lips, a seizure, unresponsiveness or after a serious fall or injury."
    ]
  }
];
