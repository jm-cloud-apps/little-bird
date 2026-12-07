/* Little Bird — baby & toddler stages (0–36 months).
   Milestones loosely follow CDC "Learn the Signs. Act Early." (2022) and AAP guidance.
   General information only; not a substitute for your pediatrician. */
window.BABY_STAGES = [
  {
    id: "m0",
    month: 0,
    label: "Newborn (0–1 month)",
    emoji: "🐣",
    summary: "Your baby is adjusting to the world: lots of sleep, feeding every few hours, and learning your voice, smell and face.",
    milestones: {
      motor: ["Moves arms and legs in jerky, reflexive ways", "Briefly lifts head during tummy time", "Brings hands near face"],
      language: ["Cries to signal hunger or discomfort", "Startles or quiets at sounds"],
      social: ["Calms when picked up or spoken to", "Looks at faces, especially yours"],
      cognitive: ["Focuses on objects about 20–30 cm away", "Prefers high-contrast patterns"]
    },
    teach: [
      { title: "High-contrast cards", how: "Hold a black-and-white card 20–30 cm from baby's face for a few seconds, then slowly move it side to side.", why: "Builds visual focus and early eye tracking." },
      { title: "Face-to-face talking", how: "Hold baby close, make eye contact and talk softly. Pause as if waiting for a reply.", why: "Faces and voices are baby's first lessons in connection and language." },
      { title: "Tummy time, a little at a time", how: "Lay baby on your chest or a firm mat while awake for 1–3 minutes, a few times a day.", why: "Strengthens neck, shoulders and back for later rolling and sitting." },
      { title: "Sportscast your day", how: "Narrate what you're doing: \"Now I'm changing your diaper. Here comes the clean one!\"", why: "Hearing lots of words, even now, lays the groundwork for vocabulary." },
      { title: "Sing and sway", how: "Sing a lullaby or any song you like while gently rocking baby.", why: "Rhythm and melody soothe baby and tune their ear to language sounds." }
    ],
    tips: [
      "Always place baby on their back to sleep, on a firm flat surface with no pillows, bumpers or blankets.",
      "Feed on demand: usually 8–12 times a day. Count wet diapers (about 6+ a day after day 5).",
      "Skin-to-skin contact helps regulate baby's temperature, heartbeat and calm.",
      "Accept help and sleep when you can. Your recovery matters too."
    ],
    redFlags: [
      "Fever of 38°C (100.4°F) or higher: call your doctor right away at this age.",
      "Feeding poorly, few wet diapers, or very sleepy and hard to wake.",
      "Yellow skin or eyes that is spreading or getting deeper."
    ]
  },
  {
    id: "m1",
    month: 1,
    label: "1 month",
    emoji: "👶",
    summary: "Baby is more alert in short windows and starting to recognize you. Those first social smiles are close.",
    milestones: {
      motor: ["Lifts head briefly during tummy time", "Movements becoming smoother"],
      language: ["Makes small throaty sounds", "Turns toward familiar voices"],
      social: ["Watches your face intently", "May begin to smile in response to you"],
      cognitive: ["Follows a moving object briefly with eyes", "Recognizes a parent's voice and smell"]
    },
    teach: [
      { title: "Slow tracking game", how: "Move a high-contrast card or your face slowly from one side to the other, about 25 cm away.", why: "Strengthens eye muscles and visual tracking." },
      { title: "Copy baby's sounds", how: "When baby coos or grunts, repeat the sound back and wait for another.", why: "This is early serve-and-return, the start of conversation." },
      { title: "Tummy time on your chest", how: "Recline and lay baby on your chest so they lift their head to see your face. Aim for several short sessions daily.", why: "Builds neck strength while keeping baby happy and close." },
      { title: "Gentle touch massage", how: "After a bath, stroke arms, legs and tummy slowly while naming each part.", why: "Builds body awareness and bonding, and helps baby relax." },
      { title: "Read aloud", how: "Read any book, even your own, in a sing-song voice for a few minutes a day.", why: "Starts a daily reading habit and exposes baby to rich language." }
    ],
    tips: [
      "Watch for early hunger cues (rooting, hand-to-mouth) before crying starts.",
      "Fussy evenings are common and often peak around 6 weeks. Swaddling, shushing and swaying can help.",
      "Stop swaddling once baby shows signs of trying to roll.",
      "Always use a rear-facing car seat, installed correctly, for every ride."
    ],
    redFlags: [
      "Doesn't respond to loud sounds or doesn't look at faces.",
      "Very stiff or very floppy body.",
      "Feeling persistently sad, anxious or hopeless yourself: postpartum depression is common and treatable."
    ]
  },
  {
    id: "m2",
    month: 2,
    label: "2 months",
    emoji: "😊",
    summary: "Social smiles arrive! Baby is cooing, watching you closely and holding their head up a bit longer.",
    milestones: {
      motor: ["Holds head up during tummy time", "Moves both arms and legs", "Opens hands briefly"],
      language: ["Coos and makes sounds other than crying", "Reacts to loud sounds"],
      social: ["Smiles when you talk to or smile at them", "Calms when spoken to or picked up"],
      cognitive: ["Watches you as you move", "Looks at a toy for several seconds"]
    },
    teach: [
      { title: "Bright red and primary colors", how: "Show a red ball or bold primary-colored toy 25–30 cm away and move it slowly.", why: "Red is one of the first colors babies see clearly, building color vision." },
      { title: "Smile conversations", how: "Smile, talk, then pause. When baby smiles or coos, respond with delight and talk again.", why: "Serve-and-return builds brain connections for language and trust." },
      { title: "Tummy time with a toy", how: "Place a colorful toy or mirror in front of baby on the mat. Build up to 15–30 minutes total a day.", why: "Motivates head lifting and strengthens the upper body." },
      { title: "Name the faces", how: "Show family photos and say each name: \"That's Grandma!\"", why: "Builds face recognition and early word-to-person links." },
      { title: "Bicycle legs", how: "With baby on their back, gently cycle their legs while singing a counting rhyme.", why: "Builds body awareness, and can ease gas." }
    ],
    tips: [
      "The 2-month checkup includes vaccines. Cuddling or feeding during shots can ease discomfort.",
      "Start a simple bedtime routine: bath, feed, song, bed.",
      "Keep baby's sleep space in your room, ideally for at least the first 6 months.",
      "No honey, water or solids yet: breast milk or formula only."
    ],
    redFlags: [
      "Doesn't smile at people or respond to sounds.",
      "Can't lift head during tummy time.",
      "Doesn't watch things as they move."
    ]
  },
  {
    id: "m3",
    month: 3,
    label: "3 months",
    emoji: "🌼",
    summary: "Baby is discovering their hands, laughing more and pushing up strongly during tummy time.",
    milestones: {
      motor: ["Pushes up on forearms during tummy time", "Brings hands to mouth", "Swipes at dangling toys"],
      language: ["Coos and makes vowel sounds (\"ooh\", \"aah\")", "Turns head toward sounds"],
      social: ["Smiles spontaneously", "Enjoys playing with people"],
      cognitive: ["Follows moving things side to side", "Recognizes familiar people at a distance"]
    },
    teach: [
      { title: "Swipe-and-bat play", how: "Dangle a soft toy or rattle above baby on a play gym, within arm's reach.", why: "Encourages reaching and hand-eye coordination." },
      { title: "Rattle in hand", how: "Place a light rattle in baby's palm and gently shake their hand so it makes noise.", why: "Teaches cause and effect: \"I move, it makes a sound.\"" },
      { title: "Vowel duets", how: "Echo baby's \"ooh\" and \"aah\" back, then add a new sound like \"ba\" and wait.", why: "Grows early sound play that becomes babbling." },
      { title: "Mirror time", how: "Prop a baby-safe mirror in front of baby during tummy time and point: \"Who's that?\"", why: "Faces are fascinating and keep baby lifting their head longer." },
      { title: "Sound hunt", how: "Shake a rattle softly on one side of baby, then the other, and let them find it.", why: "Builds sound localization and attention." }
    ],
    tips: [
      "Babies can't self-soothe reliably yet. Responding to cries builds trust, not bad habits.",
      "Watch for drowsy cues (staring, yawning, rubbing eyes) and lay baby down drowsy but awake.",
      "Never leave baby alone on a bed, couch or changing table: rolling can start any time.",
      "Keep hot drinks and small objects well out of reach."
    ],
    redFlags: [
      "Doesn't follow moving objects with eyes.",
      "Doesn't grasp or hold objects, or one side seems much weaker.",
      "Doesn't smile at people or make cooing sounds."
    ]
  },
  {
    id: "m4",
    month: 4,
    label: "4 months",
    emoji: "🌈",
    summary: "Baby is chuckling, grabbing toys and may begin rolling. Everything goes straight into the mouth.",
    milestones: {
      motor: ["Holds head steady without support", "Holds a toy when you put it in their hand", "Pushes up onto elbows or hands"],
      language: ["Makes cooing sounds back when you talk", "Laughs and chuckles"],
      social: ["Smiles on their own to get your attention", "Looks at you, moves or makes sounds to get attention"],
      cognitive: ["Opens mouth when hungry at the sight of breast or bottle", "Looks at their own hands with interest"]
    },
    teach: [
      { title: "Reach for it", how: "Hold a toy just beyond baby's reach during tummy time so they stretch or shift toward it.", why: "Builds the strength and drive for rolling and crawling." },
      { title: "Rolling practice", how: "Place a toy to one side on the floor and gently guide baby's hip to help them roll toward it.", why: "Teaches the movement pattern for rolling both ways." },
      { title: "Texture toys", how: "Offer toys with different textures (crinkly, soft, bumpy) and name them: \"Bumpy!\"", why: "Builds sensory exploration and descriptive words." },
      { title: "Tickle and laugh games", how: "Play \"This Little Piggy\" or gentle tummy raspberries, pausing before the tickle.", why: "Anticipation builds memory and social joy." },
      { title: "Board book time", how: "Read a sturdy board book with bold pictures daily. Let baby touch and mouth it.", why: "Daily reading builds language and a love of books." }
    ],
    tips: [
      "Many babies have a 4-month sleep regression. Keep routines consistent and it usually passes.",
      "Most babies aren't ready for solids until around 6 months. Ask your doctor about signs of readiness.",
      "Give plenty of supervised floor time instead of long stretches in swings or seats.",
      "No screen time yet, other than video chats with family."
    ],
    redFlags: [
      "Doesn't hold head steady.",
      "Doesn't bring things to mouth or hold toys.",
      "Doesn't coo or make sounds."
    ]
  },
  {
    id: "m5",
    month: 5,
    label: "5 months",
    emoji: "🎈",
    summary: "Baby is rolling, reaching with purpose and showing a real personality. Expect lots of squeals.",
    milestones: {
      motor: ["Rolls from tummy to back", "Reaches for and grabs toys with either hand", "Bears some weight on legs when held"],
      language: ["Squeals, blows raspberries and plays with sounds", "Responds to their name with a look"],
      social: ["Knows familiar people", "Enjoys looking at self in a mirror"],
      cognitive: ["Passes a toy from one hand to the other", "Looks for a dropped toy briefly"]
    },
    teach: [
      { title: "Hand-to-hand transfer", how: "Offer a toy to the hand already holding one, so baby passes the first toy across.", why: "Builds two-hand coordination." },
      { title: "Name game", how: "Call baby's name from different spots in the room and celebrate when they turn.", why: "Strengthens name recognition and listening." },
      { title: "Raspberry back-and-forth", how: "Blow raspberries on your arm, then wait for baby to try. Copy anything they do.", why: "Playful turn-taking with sounds builds speech muscles." },
      { title: "Mirror faces", how: "Sit together in front of a mirror and make happy, surprised and silly faces.", why: "Builds self-awareness and early emotion recognition." },
      { title: "Supported standing bounce", how: "Hold baby under the arms on your lap and let them push and bounce on their feet.", why: "Strengthens legs and builds balance." }
    ],
    tips: [
      "Lower the crib mattress before baby can sit or pull up.",
      "Baby-proof now: cover outlets, anchor furniture, and get on the floor to spot hazards.",
      "Teething may start. Offer a cold (not frozen) teething ring.",
      "Keep reading daily, even if baby just chews the book."
    ],
    redFlags: [
      "Doesn't roll in either direction.",
      "Doesn't reach for things.",
      "Doesn't laugh or make squealing sounds."
    ]
  },
  {
    id: "m6",
    month: 6,
    label: "6 months",
    emoji: "🥄",
    summary: "Babbling, sitting with support and maybe starting solids. Baby is becoming an active explorer.",
    milestones: {
      motor: ["Rolls from tummy to back and back to tummy", "Leans on hands to support self when sitting", "Rocks or pushes up on hands"],
      language: ["Takes turns making sounds with you", "Blows raspberries and squeals", "Strings vowels together (\"ah\", \"eh\")"],
      social: ["Knows familiar people", "Likes to look at self in a mirror", "Laughs"],
      cognitive: ["Puts things in mouth to explore them", "Reaches to grab a toy they want", "Closes lips to show they don't want more food"]
    },
    teach: [
      { title: "Supported sitting play", how: "Sit baby in a nest of cushions or between your legs with toys in front of them.", why: "Builds core balance and frees hands for play." },
      { title: "Babble conversations", how: "When baby says \"ba\" or \"ma\", say it back and add a word: \"Ba! Ball!\"", why: "Connects babble to real words and builds turn-taking." },
      { title: "Drop and find", how: "Let baby drop a toy from a high chair, then say \"Uh-oh! Where did it go?\" and show it.", why: "Starts lessons on cause and effect and object permanence." },
      { title: "Taste words", how: "At meals, name each food and describe it: \"Sweet banana. Soft and mushy.\"", why: "Builds vocabulary alongside new food experiences." },
      { title: "Bang the drum", how: "Give baby a wooden spoon and an upside-down pot or container to bang.", why: "Teaches cause and effect, rhythm and grip strength." },
      { title: "Animal sounds book", how: "Read a board book with animals and make each sound with lots of expression.", why: "Sound play is fun to imitate and boosts listening." }
    ],
    tips: [
      "Around 6 months, start solids when baby sits with support, has head control and shows interest.",
      "Introduce common allergens (peanut, egg) early and one at a time, as your doctor advises.",
      "Offer iron-rich foods like meats, beans or iron-fortified cereal.",
      "Avoid choking hazards: no whole grapes, nuts, popcorn or hard raw veggies."
    ],
    redFlags: [
      "Doesn't try to get things in reach.",
      "Doesn't show affection for caregivers.",
      "Doesn't respond to sounds around them or make vowel sounds."
    ]
  },
  {
    id: "m7",
    month: 7,
    label: "7 months",
    emoji: "🧸",
    summary: "Baby is sitting more steadily, may begin scooting or crawling, and is babbling in chains of sounds.",
    milestones: {
      motor: ["Sits without support for short periods", "Rakes small objects toward self", "May begin to scoot or crawl"],
      language: ["Babbles chains of consonants (\"ba-ba-ba\")", "Responds to \"no\" by pausing briefly"],
      social: ["May show shyness with strangers", "Enjoys social games"],
      cognitive: ["Explores objects by shaking, banging and dropping", "Looks for partly hidden objects"]
    },
    teach: [
      { title: "Hide under a cloth", how: "Hide half a toy under a cloth while baby watches, then ask \"Where is it?\"", why: "Builds object permanence: things still exist when hidden." },
      { title: "Crawling obstacle path", how: "Lay pillows and cushions on the floor and place a favorite toy on the other side.", why: "Motivates crawling and builds strength and problem solving." },
      { title: "In and out", how: "Show baby how to drop blocks into a bowl, then dump them out together.", why: "Teaches in/out concepts and hand control." },
      { title: "Clapping songs", how: "Sing \"Pat-a-Cake\" while gently clapping baby's hands, then pause for them to try.", why: "Builds imitation, rhythm and memory." },
      { title: "Point and name", how: "Carry baby around the house, point at objects and name them: \"Lamp. Window. Dog!\"", why: "Pointing plus naming builds vocabulary and joint attention." }
    ],
    tips: [
      "Use safety gates at the top and bottom of stairs.",
      "Offer finger foods baby can pick up, like soft cooked veggie sticks.",
      "Some separation anxiety is normal. A cheerful, quick goodbye helps.",
      "Keep cords, blind strings and small objects out of reach."
    ],
    redFlags: [
      "Can't sit with help.",
      "Doesn't babble or respond to own name.",
      "Doesn't seem to recognize familiar people."
    ]
  },
  {
    id: "m8",
    month: 8,
    label: "8 months",
    emoji: "🙈",
    summary: "Peekaboo becomes hilarious because baby now knows hidden things still exist. Crawling and pulling up may follow.",
    milestones: {
      motor: ["Sits steadily without support", "Crawls or scoots", "Moves things from one hand to the other"],
      language: ["Makes different sounds like \"mamamama\" and \"babababa\"", "Understands a few familiar words"],
      social: ["Clingy with familiar adults; wary of strangers", "Shows several facial expressions"],
      cognitive: ["Looks for objects when dropped out of sight", "Bangs two things together"]
    },
    teach: [
      { title: "Peekaboo", how: "Cover your face with a cloth, pause, then reveal: \"Peekaboo!\" Let baby pull the cloth off too.", why: "Builds object permanence and eases separation anxiety." },
      { title: "Fully hidden toy", how: "Hide a toy completely under a cup while baby watches and encourage them to lift it.", why: "Strengthens memory and problem solving." },
      { title: "Baby sign language", how: "Use simple signs like \"more\", \"milk\" and \"all done\" every time you say the word.", why: "Gives baby a way to communicate before words, reducing frustration." },
      { title: "Bang two blocks", how: "Hold a block in each hand and bang them together, then give baby two to copy.", why: "Builds imitation and two-hand coordination." },
      { title: "Waving bye-bye", how: "Wave and say \"bye-bye\" every time someone leaves, helping baby wave back.", why: "Teaches gestures, a key step toward language." }
    ],
    tips: [
      "Separation anxiety often peaks now. Practice short separations and always say goodbye.",
      "Let baby practice drinking from an open cup or straw cup with water at meals.",
      "Keep a consistent nap schedule; most babies take 2–3 naps a day.",
      "Store medicines, cleaning products and button batteries locked up high."
    ],
    redFlags: [
      "Doesn't look for things you hide.",
      "Doesn't babble consonant sounds (\"ba\", \"da\", \"ma\").",
      "Doesn't bear weight on legs with support."
    ]
  },
  {
    id: "m9",
    month: 9,
    label: "9 months",
    emoji: "🐛",
    summary: "On the move! Baby is crawling, pulling up, and understands far more words than they can say.",
    milestones: {
      motor: ["Gets to a sitting position by self", "Pulls to stand", "Uses fingers to rake food toward self"],
      language: ["Makes lots of sounds like \"mamama\" and \"bababa\"", "Lifts arms up to be picked up"],
      social: ["Shows several facial expressions (happy, sad, angry, surprised)", "Reacts when you leave", "Smiles or laughs at peekaboo"],
      cognitive: ["Looks for objects when dropped out of sight", "Bangs two things together"]
    },
    teach: [
      { title: "Where did it go?", how: "Hide a toy under one of two cups while baby watches, then let them pick the right one.", why: "Sharpens object permanence and memory." },
      { title: "Pull-to-stand station", how: "Put favorite toys on a sturdy couch or low table so baby pulls up to reach them.", why: "Builds leg strength and balance for cruising and walking." },
      { title: "Pincer pickups", how: "Offer soft puffs or small soft food pieces on the high-chair tray to pick up.", why: "Develops the thumb-finger pincer grasp." },
      { title: "Lift-the-flap books", how: "Read lift-the-flap books and let baby open each flap: \"Who's hiding?\"", why: "Combines object permanence, fine motor skills and language." },
      { title: "Copy me", how: "Do simple actions like patting the table, then wait for baby to copy you.", why: "Imitation is how babies learn almost everything." },
      { title: "Stacking cups", how: "Show baby how to nest cups inside each other and knock down a small tower.", why: "Builds size concepts and cause and effect." }
    ],
    tips: [
      "Offer three meals a day plus breast milk or formula, with family foods cut small and soft.",
      "Let baby self-feed even if it's messy; it builds skills and appetite awareness.",
      "Install window guards and stops; keep furniture away from windows.",
      "Stay with baby during bath time at all times."
    ],
    redFlags: [
      "Doesn't respond to own name.",
      "Doesn't sit or pull up with support.",
      "Doesn't play back-and-forth games or look where you point."
    ]
  },
  {
    id: "m10",
    month: 10,
    label: "10 months",
    emoji: "🚶",
    summary: "Baby may be cruising along furniture, pointing and imitating you. Gestures are exploding.",
    milestones: {
      motor: ["Cruises holding onto furniture", "Picks up small things with thumb and finger"],
      language: ["Uses gestures like waving and pointing", "Responds to simple requests with a gesture"],
      social: ["Plays pat-a-cake and peekaboo", "Hands you toys to share attention"],
      cognitive: ["Explores how things work by pushing, pulling and poking", "Puts objects into a container"]
    },
    teach: [
      { title: "Point and follow", how: "Point at something interesting and say \"Look, a bird!\" Then name what baby points at.", why: "Builds joint attention, a foundation for language." },
      { title: "Push toy walks", how: "Offer a sturdy push walker or a laundry basket to push across the floor.", why: "Builds balance and confidence for first steps." },
      { title: "Container play", how: "Give baby a box with a slot or a bottle and let them drop in large blocks or balls.", why: "Builds fine motor control and in/out concepts." },
      { title: "Simple directions", how: "Ask \"Give me the ball\" with your hand out, then cheer when baby does it.", why: "Builds understanding of words and following directions." },
      { title: "Body parts song", how: "Sing \"Head, Shoulders, Knees and Toes\" while touching each part on baby.", why: "Teaches body part names and listening." }
    ],
    tips: [
      "Barefoot is best for early walking indoors; soft shoes only for outside.",
      "Keep naps consistent; many babies still need two naps.",
      "Use simple, positive redirection instead of \"no\" for exploring: offer something they can touch.",
      "Anchor bookshelves and TVs to the wall: climbing starts soon."
    ],
    redFlags: [
      "Doesn't use gestures like waving or pointing.",
      "Doesn't seem to understand any words like their name or \"no\".",
      "Can't bear weight on legs."
    ]
  },
  {
    id: "m11",
    month: 11,
    label: "11 months",
    emoji: "🎵",
    summary: "Baby is nearly a toddler: standing alone briefly, babbling like conversation and maybe saying a first word.",
    milestones: {
      motor: ["Stands alone for a moment", "Cruises easily along furniture", "Releases objects on purpose"],
      language: ["Babbles with conversation-like tones", "May say \"mama\" or \"dada\" with meaning"],
      social: ["Shows preference for certain people and toys", "Repeats actions that get a laugh"],
      cognitive: ["Finds hidden objects easily", "Uses objects correctly, like holding a phone to ear"]
    },
    teach: [
      { title: "Roll the ball", how: "Sit facing baby with legs apart and roll a ball back and forth, saying \"Your turn, my turn.\"", why: "Teaches turn-taking, tracking and early social play." },
      { title: "Real objects, real names", how: "Let baby hold safe everyday items (spoon, cup, brush) and show how to use each.", why: "Builds functional play and vocabulary." },
      { title: "Daily board books", how: "Read 2–3 short board books a day, pointing to pictures and naming them.", why: "Reading daily is one of the strongest predictors of later language." },
      { title: "Stand and let go", how: "Help baby stand, then let go of one hand, then both, for a second or two, with lots of cheering.", why: "Builds balance and confidence for walking." },
      { title: "Music and dance", how: "Put on music and bounce, sway or clap together; stop the music and freeze.", why: "Builds rhythm, listening and body control." }
    ],
    tips: [
      "Start moving toward family meals: baby eats what you eat, cut small and lower in salt.",
      "Brush teeth twice a day with a rice-grain smear of fluoride toothpaste.",
      "Plan the 12-month checkup and ask about switching to whole cow's milk at 1 year.",
      "Set up a safe \"yes space\" where baby can explore freely."
    ],
    redFlags: [
      "Doesn't babble or use any gestures.",
      "Doesn't stand with support.",
      "Loses skills they once had."
    ]
  },
  {
    id: "m12",
    month: 12,
    label: "12 months",
    emoji: "🎂",
    summary: "Happy first birthday! Baby may take first steps, say a word or two, and wants to explore everything.",
    milestones: {
      motor: ["Pulls up to stand and walks holding furniture", "Drinks from a cup without a lid as you hold it", "Picks things up with thumb and pointer finger"],
      language: ["Waves bye-bye", "Calls a parent \"mama\" or \"dada\" or another special name", "Understands \"no\""],
      social: ["Plays games with you like pat-a-cake"],
      cognitive: ["Puts something in a container, like a block in a cup", "Looks for things they see you hide"]
    },
    teach: [
      { title: "Name body parts", how: "During bath or dressing, touch and name parts: \"Here's your nose! Where's Mommy's nose?\"", why: "Builds vocabulary and body awareness." },
      { title: "Stacking and nesting", how: "Stack 2 blocks or nest cups together, then let baby knock them down and try again.", why: "Builds hand control, size concepts and persistence." },
      { title: "Expand their words", how: "When baby says \"ball\", expand it: \"Yes, a big red ball!\"", why: "Models longer phrases and grows vocabulary." },
      { title: "Animal sounds", how: "Point to animal pictures and ask \"What does the cow say?\", then say \"Moo!\" together.", why: "Sounds are easy first words and fun to imitate." },
      { title: "Walk with me", how: "Hold both of baby's hands from behind or in front and walk together across the room.", why: "Builds balance and leg strength for independent walking." },
      { title: "Keep signing", how: "Keep using signs like \"more\", \"all done\" and \"help\", and add \"please\" and \"eat\".", why: "Signs bridge the gap until spoken words take over." }
    ],
    tips: [
      "Switch from formula to whole cow's milk (about 2 cups a day) if your doctor agrees.",
      "Start moving from bottles to open or straw cups.",
      "Avoid screens other than video chats; play and talk are far better for learning.",
      "Keep the car seat rear-facing as long as possible, up to the seat's limits."
    ],
    redFlags: [
      "Doesn't crawl or stand with support.",
      "Doesn't point, wave or say any single words like \"mama\" or \"dada\".",
      "Doesn't look for things you hide, or loses skills they once had."
    ]
  },
  {
    id: "m15",
    month: 15,
    label: "15 months",
    emoji: "👣",
    summary: "Your toddler is walking, pointing to ask for things, and copying everything you do.",
    milestones: {
      motor: ["Takes a few steps on their own", "Uses fingers to feed self"],
      language: ["Tries to say 1–2 words besides \"mama\" or \"dada\"", "Points to ask for something or get help", "Follows simple directions with a gesture"],
      social: ["Copies other children while playing", "Shows you an object they like", "Hugs a stuffed toy or doll"],
      cognitive: ["Tries to use things the right way, like a phone or book", "Stacks at least two small objects"]
    },
    teach: [
      { title: "Shape sorter", how: "Start with just the circle shape. Show where it goes, then hand it to your toddler.", why: "Builds problem solving, shape recognition and patience." },
      { title: "Simple choices", how: "Offer two options: \"Banana or apple?\" holding one in each hand.", why: "Builds language and gives toddlers a healthy sense of control." },
      { title: "Show and tell walk", how: "On walks, stop at what your toddler points to and name it: \"A dog! The dog is running.\"", why: "Follows their interest, which is when words stick best." },
      { title: "Scribbling", how: "Tape paper to the table and offer chunky crayons. Scribble alongside them.", why: "Builds grip strength and early creativity." },
      { title: "Help me tidy", how: "Sing a clean-up song and hand toys to your toddler to drop in the bin.", why: "Builds following directions and early responsibility." }
    ],
    tips: [
      "Tantrums begin as feelings outrun words. Stay calm, name the feeling and offer comfort.",
      "Offer 3 meals and 2–3 snacks at regular times; let your toddler decide how much to eat.",
      "Most toddlers transition to one nap between 12 and 18 months.",
      "Watch closely near water, stairs, streets and driveways."
    ],
    redFlags: [
      "Doesn't walk or try to take steps.",
      "Doesn't point to show you things.",
      "Has no words, or loses words or skills they had."
    ]
  },
  {
    id: "m18",
    month: 18,
    label: "18 months",
    emoji: "🧩",
    summary: "Walking well, saying several words and starting pretend play. Independence (and \"no!\") is growing.",
    milestones: {
      motor: ["Walks without holding on", "Scribbles", "Drinks from a cup without a lid", "Climbs on and off a couch without help"],
      language: ["Tries to say 3 or more words besides \"mama\" or \"dada\"", "Follows one-step directions without gestures"],
      social: ["Moves away from you but looks back to make sure you're close", "Points to show you something interesting", "Helps you dress by pushing arm through sleeve"],
      cognitive: ["Copies you doing chores, like sweeping", "Plays with toys in a simple way, like pushing a toy car"]
    },
    teach: [
      { title: "Pretend play", how: "Feed a teddy bear with a toy spoon, then hand the spoon over: \"Teddy is hungry!\"", why: "Pretend play builds imagination, language and empathy." },
      { title: "Find the body part", how: "Ask \"Where's your belly? Where are your toes?\" and celebrate each correct point.", why: "Builds vocabulary and listening comprehension." },
      { title: "Simple chores", how: "Let your toddler put socks in the laundry basket or wipe the table with a cloth.", why: "Builds independence, motor skills and pride in helping." },
      { title: "Count the stairs", how: "Count each step out loud as you climb stairs together: \"One, two, three!\"", why: "Introduces number words and one-to-one counting." },
      { title: "Name the feeling", how: "When your toddler is upset, say \"You're sad the park is over\" before redirecting.", why: "Emotion words are the first step toward handling big feelings." },
      { title: "Read and pause", how: "In a familiar book, pause before a key word and let your toddler fill it in.", why: "Builds memory, prediction and word use." }
    ],
    tips: [
      "Offer choices and give warnings before transitions (\"Two more slides, then home\").",
      "If you introduce media after 18 months, choose high-quality shows and watch together.",
      "Keep a consistent bedtime routine; toddlers need 11–14 hours of sleep including a nap.",
      "Praise effort and specific behavior: \"You put the blocks away. Thank you!\""
    ],
    redFlags: [
      "Doesn't point to show things or doesn't walk.",
      "Doesn't know what familiar things are for (cup, spoon, brush).",
      "Doesn't copy others, or has fewer than 6 words. Ask about autism and hearing screening."
    ]
  },
  {
    id: "m21",
    month: 21,
    label: "21 months",
    emoji: "🗣️",
    summary: "Vocabulary is taking off, often a few new words a week. Your toddler wants to do it \"myself\".",
    milestones: {
      motor: ["Runs, though may still be a bit clumsy", "Kicks a ball forward", "Stacks 4 or more blocks"],
      language: ["Uses 10–20+ words", "Names familiar pictures in books", "May begin putting two words together"],
      social: ["Shows defiant behavior at times", "Enjoys playing near other children"],
      cognitive: ["Sorts by shape or color with help", "Follows two-step routines like \"get your shoes and bring them here\""]
    },
    teach: [
      { title: "Color sorting", how: "Give your toddler red and blue blocks and two bowls: \"Red ones here, blue ones here.\"", why: "Builds color recognition and early sorting logic." },
      { title: "Two-word models", how: "Respond to single words with two-word phrases: \"Car.\" \"Yes, blue car!\" \"Car go!\"", why: "Models the next step in sentence building." },
      { title: "Kick and throw", how: "Play outside with a big soft ball: kick it, throw it, chase it together.", why: "Builds coordination, balance and gross motor skills." },
      { title: "Puzzle time", how: "Offer simple knob puzzles with 3–5 pieces and name each picture as it goes in.", why: "Builds problem solving, fine motor skills and vocabulary." },
      { title: "Turn-taking games", how: "Take turns stacking blocks or rolling a car: \"My turn... your turn!\"", why: "Prepares for sharing and playing with others." }
    ],
    tips: [
      "Expect a strong drive for independence. Allow extra time so your toddler can try things themselves.",
      "Keep rules few and simple, and stay consistent.",
      "Offer a variety of foods repeatedly; picky eating is normal and usually passes.",
      "Brush teeth twice daily and schedule a first dental visit if you haven't."
    ],
    redFlags: [
      "Isn't adding new words or understanding simple instructions.",
      "Doesn't walk steadily.",
      "Loses words or skills they had."
    ]
  },
  {
    id: "m24",
    month: 24,
    label: "2 years",
    emoji: "🎉",
    summary: "Two-word phrases, running, and big feelings. Your toddler is learning how the world works through play.",
    milestones: {
      motor: ["Kicks a ball", "Runs", "Walks (not climbs) up a few stairs with or without help", "Eats with a spoon"],
      language: ["Points to things in a book when you ask", "Says at least two words together, like \"more milk\"", "Points to at least two body parts"],
      social: ["Notices when others are hurt or upset", "Looks at your face to see how to react in a new situation"],
      cognitive: ["Holds something in one hand while using the other", "Tries switches, knobs or buttons on a toy", "Plays with more than one toy at the same time"]
    },
    teach: [
      { title: "Open-ended questions", how: "Ask \"What do you see?\" or \"What happens next?\" while reading, instead of yes/no questions.", why: "Encourages longer answers and thinking skills." },
      { title: "Kitchen helper", how: "Let your toddler wash veggies, stir batter or tear lettuce with you.", why: "Builds motor skills, vocabulary and confidence." },
      { title: "Pretend scenarios", how: "Set up a pretend shop, doctor's visit or tea party and play a role together.", why: "Builds imagination, social skills and language." },
      { title: "Colors everywhere", how: "Name colors throughout the day: \"Your red shirt. A yellow bus!\" and ask \"What color is this?\"", why: "Repetition in real life makes color words stick." },
      { title: "Feelings faces", how: "Make happy, sad and angry faces in a mirror and name each feeling together.", why: "Builds emotional vocabulary and empathy." },
      { title: "Sing counting songs", how: "Sing \"Five Little Ducks\" or \"Ten in the Bed\" using fingers to count.", why: "Builds number sense through rhythm and repetition." }
    ],
    tips: [
      "Limit screen time to under 1 hour a day of high-quality content, watched together.",
      "Look for potty readiness cues: staying dry for 2 hours, telling you about a wet diaper, interest in the toilet.",
      "Use \"when/then\" statements: \"When shoes are on, then we go outside.\"",
      "Toddlers can switch to a forward-facing car seat with a harness only after outgrowing rear-facing limits."
    ],
    redFlags: [
      "Doesn't use two-word phrases (like \"drink milk\").",
      "Doesn't copy actions and words or follow simple instructions.",
      "Doesn't walk steadily, or loses skills they once had."
    ]
  },
  {
    id: "m30",
    month: 30,
    label: "2½ years",
    emoji: "🎨",
    summary: "Talking in short sentences, playing pretend, and maybe starting potty training. Curiosity is everywhere.",
    milestones: {
      motor: ["Uses hands to twist things, like doorknobs or lids", "Takes some clothes off by self", "Jumps off the ground with both feet", "Turns book pages one at a time"],
      language: ["Says about 50 words", "Says two or more words together with an action word, like \"doggie run\"", "Names things in a book when you point"],
      social: ["Plays next to other children and sometimes with them", "Shows you what they can do: \"Look at me!\"", "Follows simple routines when told"],
      cognitive: ["Uses things to pretend, like feeding a doll a block", "Shows simple problem-solving skills", "Follows two-step instructions"]
    },
    teach: [
      { title: "Big, little, more, less", how: "Compare things during play: \"This is the big spoon, this is the little one. Which one is bigger?\"", why: "Builds early math and comparison concepts." },
      { title: "Potty practice", how: "If your child shows readiness cues, sit them on the potty at routine times, like after waking or meals.", why: "Builds body awareness and independence without pressure." },
      { title: "Story retelling", how: "After a favorite book, ask \"What happened to the bear?\" and help fill in the story.", why: "Builds memory, sequencing and storytelling skills." },
      { title: "Jump and move", how: "Play jumping games: jump over a line of tape, hop like a frog, stomp like an elephant.", why: "Builds coordination and burns energy in a fun way." },
      { title: "Play dough", how: "Roll, squeeze and cut play dough together, naming shapes and colors you make.", why: "Strengthens hand muscles for future writing." },
      { title: "Calm-down corner", how: "Create a cozy spot with a soft toy and pillow. Practice deep \"smell the flower, blow the candle\" breaths.", why: "Teaches tools for managing big emotions." }
    ],
    tips: [
      "Keep potty training low-pressure; accidents are normal and expected.",
      "Many children still nap once a day; quiet time is fine if they drop the nap.",
      "Offer two acceptable choices to reduce power struggles.",
      "Set up playdates for practice with sharing and taking turns."
    ],
    redFlags: [
      "Has fewer than 50 words or doesn't combine words.",
      "Doesn't play pretend or show interest in other children.",
      "Speech is very hard for family members to understand, or skills are lost."
    ]
  },
  {
    id: "m36",
    month: 36,
    label: "3 years",
    emoji: "🌟",
    summary: "Your preschooler is chatting in sentences, asking \"why?\", playing with friends and growing more independent.",
    milestones: {
      motor: ["Strings items together, like large beads", "Puts on some clothes by self", "Uses a fork"],
      language: ["Talks with you in conversation using at least two back-and-forth exchanges", "Asks \"who\", \"what\", \"where\" or \"why\" questions", "Says first name when asked"],
      social: ["Calms down within 10 minutes after you leave them, like at a childcare drop-off", "Notices other children and joins them to play"],
      cognitive: ["Draws a circle when you show how", "Avoids touching hot objects when warned"]
    },
    teach: [
      { title: "Answer the whys", how: "Answer \"why?\" simply, then turn it back: \"Why do you think the leaves fall?\"", why: "Builds curiosity, reasoning and conversation skills." },
      { title: "Simple board games", how: "Play easy games like Memory or Candy Land, practicing taking turns and losing gracefully.", why: "Teaches turn-taking, rules, counting and patience." },
      { title: "Counting real things", how: "Count snacks, toys or stairs, touching each one: \"One, two, three crackers!\"", why: "Builds one-to-one counting and number sense." },
      { title: "Draw together", how: "Show how to draw a circle, a line and a face, then let them try with chunky crayons.", why: "Builds fine motor control and pre-writing skills." },
      { title: "Emotion check-ins", how: "At bedtime ask \"What made you happy today? Did anything make you sad?\"", why: "Helps your child understand and talk about feelings." },
      { title: "Daily jobs", how: "Give simple chores: setting out napkins, feeding a pet, or matching socks.", why: "Builds responsibility, sorting skills and self-confidence." }
    ],
    tips: [
      "Aim for 10–13 hours of sleep a day, including a nap if they still take one.",
      "Keep screen time under 1 hour a day, high-quality, and watched together when possible.",
      "Use clear, simple rules and logical consequences, staying calm and consistent.",
      "Read together every day; ask questions about pictures and characters."
    ],
    redFlags: [
      "Doesn't speak in sentences or is hard for strangers to understand most of the time.",
      "Doesn't play pretend or with other children.",
      "Drools a lot, falls often, or loses skills they had."
    ]
  }
];
