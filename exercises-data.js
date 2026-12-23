// exercises-data.js
// Global exercise catalogue.  Loaded before exercises.js and app.js.
// Each object follows the shape described in the spec:
//   id, name, type, equipment, difficulty,
//   primaryMuscles[], secondaryMuscles[],
//   image (path string or null),
//   description, steps[], tips[], mistakes[]

const EXERCISES = [

  // ── Chest (4 exercises) ──────────────────────────────────────

  {
    id: 'barbell-bench-press',
    name: 'Barbell Bench Press',
    type: 'Chest',
    equipment: 'Barbell, flat bench',
    difficulty: 'Intermediate',
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Front shoulders'],
    image: null,
    description: 'The barbell bench press is the most widely used upper-body strength exercise. Lying on a flat bench, you lower a loaded bar to your chest and press it back up, training the pectorals, triceps and front deltoids under heavy load.',
    steps: [
      'Lie flat on the bench with your eyes directly under the bar.',
      'Grip the bar slightly wider than shoulder-width, thumbs wrapped around it.',
      'Unrack the bar and hold it over your chest with arms straight.',
      'Take a breath, brace your core and lower the bar under control to your mid-chest.',
      'Press the bar back up in a slight arc until your arms are fully extended.',
      'Re-rack or repeat for the target number of reps.'
    ],
    tips: [
      'Keep your shoulder blades squeezed together and pushed into the bench throughout.',
      'Plant your feet flat on the floor for a stable base.',
      'A slight natural arch in the lower back is fine; exaggerated bridging reduces chest range of motion.'
    ],
    mistakes: [
      'Bouncing the bar off the chest — lower it under control.',
      'Flaring elbows out to 90°; keep them at roughly 45–75° to protect the shoulder joint.',
      'Lifting hips off the bench, which turns it into an incline press.'
    ]
  },

  {
    id: 'incline-dumbbell-press',
    name: 'Incline Dumbbell Press',
    type: 'Chest',
    equipment: 'Dumbbells, incline bench (30–45°)',
    difficulty: 'Beginner',
    primaryMuscles: ['Upper chest'],
    secondaryMuscles: ['Triceps', 'Front shoulders'],
    image: null,
    description: 'Performed on an incline bench, this press shifts emphasis to the upper portion of the pectorals. Dumbbells allow each arm to move independently, which can help correct strength imbalances.',
    steps: [
      'Set the bench to a 30–45° incline and sit with a dumbbell on each knee.',
      'Kick the dumbbells up as you lean back, holding them at shoulder level.',
      'Press the dumbbells up and slightly inward until your arms are straight.',
      'Lower them slowly back to shoulder level with elbows at roughly 60° to your torso.',
      'Repeat for the target reps, then lower the dumbbells to your knees before sitting up.'
    ],
    tips: [
      'Keep your wrists stacked over your elbows throughout the movement.',
      'A 30° incline targets the upper chest more directly than 45°.',
      'Pause briefly at the bottom to remove momentum and increase pectoral stretch.'
    ],
    mistakes: [
      'Setting the incline too steep, which turns the exercise into a shoulder press.',
      'Letting the dumbbells drift too far apart at the top, losing tension on the chest.',
      'Using a weight so heavy that you cannot control the descent.'
    ]
  },

  {
    id: 'cable-fly',
    name: 'Cable Fly',
    type: 'Chest',
    equipment: 'Cable machine, D-handles',
    difficulty: 'Beginner',
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front shoulders'],
    image: null,
    description: 'The cable fly provides constant tension on the pectorals throughout the full range of motion — unlike dumbbells, which lose tension at the top. It is commonly used as a finishing or isolation movement after compound pressing.',
    steps: [
      'Set both pulleys at chest height and attach D-handles.',
      'Stand in the centre of the cable machine, one foot slightly in front for balance.',
      'Hold a handle in each hand with palms facing each other, arms slightly bent.',
      'With a slight forward lean, bring your hands together in a wide arc in front of you.',
      'Squeeze your chest at the peak contraction, then return slowly to the start.',
    ],
    tips: [
      'Keep a consistent, soft bend in the elbows — do not straighten or over-bend them.',
      'Think of hugging a large tree: the motion comes from the shoulder joint, not the elbows.',
      'Adjust pulley height: low-to-high targets the upper chest; high-to-low targets the lower chest.'
    ],
    mistakes: [
      'Turning it into a press by bending the elbows too much.',
      'Letting the weight stack crash back — control the eccentric phase.',
      'Leaning so far forward that your lower back rounds under load.'
    ]
  },

  {
    id: 'push-up',
    name: 'Push-up',
    type: 'Chest',
    equipment: 'None',
    difficulty: 'Beginner',
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Front shoulders', 'Core'],
    image: null,
    description: 'The push-up is a fundamental bodyweight exercise that trains the chest, triceps and shoulders while also requiring core stability. It can be scaled up or down in dozens of ways and needs no equipment.',
    steps: [
      'Start in a high plank with hands slightly wider than shoulder-width.',
      'Keep your body in a straight line from head to heels; brace your core.',
      'Lower your chest toward the floor, keeping elbows at roughly 45° to your sides.',
      'Stop just before your chest touches the floor, then push back up to the start.',
      'Breathe in on the way down, out on the way up.'
    ],
    tips: [
      'If full push-ups are too hard, begin with knees on the floor to reduce load.',
      'To increase difficulty, elevate your feet or add a weight plate to your back.',
      'Keep your neck neutral — do not let your head drop or jut forward.'
    ],
    mistakes: [
      'Sagging hips, which puts strain on the lower back.',
      'Partial range of motion — aim to get your chest close to the floor each rep.',
      'Flaring elbows out to 90°, which stresses the shoulder joint.'
    ]
  },

  // ── Back (1 exercise) ────────────────────────────────────────

  {
    id: 'pull-up',
    name: 'Pull-up',
    type: 'Back',
    equipment: 'Pull-up bar',
    difficulty: 'Intermediate',
    primaryMuscles: ['Latissimus dorsi'],
    secondaryMuscles: ['Biceps', 'Rear shoulders', 'Core'],
    image: null,
    description: 'The pull-up is one of the best upper-body pulling exercises. Hanging from a bar and lifting your chin above it develops the lats, biceps and rear shoulder muscles simultaneously.',
    steps: [
      'Hang from a pull-up bar with an overhand grip slightly wider than shoulder-width.',
      'Let your arms fully extend and your shoulders relax slightly at the bottom.',
      'Engage your lats by pulling your shoulder blades down and together.',
      'Pull your chest toward the bar until your chin clears it.',
      'Lower yourself under control back to a full hang.'
    ],
    tips: [
      'Think about pulling your elbows down toward your hips rather than pulling with your hands.',
      'Cross your feet behind you to keep your body stable and reduce swinging.',
      'Use an assisted pull-up machine or resistance band if you cannot do a full rep yet.'
    ],
    mistakes: [
      'Kipping or swinging to get reps — use strict form for strength development.',
      'Not reaching full extension at the bottom, shortening the range of motion.',
      'Shrugging the shoulders up at the top instead of keeping them packed down.'
    ]
  },

  // ── Legs (1 exercise) ────────────────────────────────────────

  {
    id: 'barbell-squat',
    name: 'Barbell Back Squat',
    type: 'Legs',
    equipment: 'Barbell, squat rack',
    difficulty: 'Intermediate',
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Lower back', 'Core'],
    image: null,
    description: 'The barbell back squat is considered the king of lower-body exercises. It loads the entire lower body and core under heavy axial load, driving strength and muscle across the quads, glutes and hamstrings.',
    steps: [
      'Set the bar in a squat rack at upper-chest height and step under it, resting it across your upper traps.',
      'Grip the bar just outside shoulder-width and unrack it, stepping back with two steps.',
      'Stand with feet shoulder-width apart, toes pointed out 15–30°.',
      'Breathe in deeply, brace your core and sit back and down, keeping your chest up.',
      'Descend until your thighs are at least parallel to the floor.',
      'Drive through your heels to stand back up, exhaling at the top.'
    ],
    tips: [
      'Keep your knees tracking over your toes throughout the movement.',
      'A heel wedge or weightlifting shoes help if ankle mobility limits your depth.',
      'Video your side profile occasionally to check that your torso stays relatively upright.'
    ],
    mistakes: [
      'Rounding the lower back (butt wink) at the bottom — stop at the depth where your spine stays neutral.',
      'Letting the knees cave inward, which stresses the ligaments.',
      'Rising onto your toes instead of staying flat-footed.'
    ]
  },

  // ── Shoulders (1 exercise) ───────────────────────────────────

  {
    id: 'overhead-press',
    name: 'Barbell Overhead Press',
    type: 'Shoulders',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    primaryMuscles: ['Front shoulders', 'Lateral shoulders'],
    secondaryMuscles: ['Triceps', 'Upper chest', 'Core'],
    image: null,
    description: 'The overhead press builds strong, broad shoulders and directly measures upper-body pressing strength. It is performed standing or seated, pressing a barbell from shoulder level to full arm extension overhead.',
    steps: [
      'Hold the barbell at shoulder height with an overhand grip just outside shoulder-width.',
      'Stand with feet hip-width apart, core braced, glutes tight.',
      'Press the bar straight up, moving your head slightly back as the bar passes your face.',
      'Once the bar clears your forehead, press it up and slightly back so it ends over the back of your head.',
      'Lower the bar under control back to your shoulders.'
    ],
    tips: [
      'Keep your ribcage down — do not hyperextend the lower back to get the bar up.',
      'The bar path is not perfectly vertical; a small arc around your face is normal and correct.',
      'Squeeze your glutes throughout to prevent lower-back hyperextension.'
    ],
    mistakes: [
      'Leaning back excessively, turning the press into an incline movement.',
      'Pressing the bar forward away from the body instead of vertically.',
      'Using too wide a grip, which limits shoulder mobility at the top.'
    ]
  },

  // ── Arms (1 exercise) ────────────────────────────────────────

  {
    id: 'barbell-curl',
    name: 'Barbell Curl',
    type: 'Arms',
    equipment: 'Barbell or EZ-curl bar',
    difficulty: 'Beginner',
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Brachialis', 'Forearms'],
    image: null,
    description: 'The barbell curl is the most direct bicep exercise. Curling a straight or EZ bar from hip level to shoulder level with both arms simultaneously allows heavier loading than dumbbell variations.',
    steps: [
      'Stand holding a barbell with an underhand grip, hands shoulder-width apart.',
      'Let the bar hang at arm\'s length in front of your thighs.',
      'Keep your upper arms pinned to your sides and curl the bar up toward your shoulders.',
      'Squeeze your biceps hard at the top, then lower the bar slowly back to the start.'
    ],
    tips: [
      'Avoid swinging your torso — if you need to rock back to lift the bar, the weight is too heavy.',
      'An EZ-curl bar reduces wrist strain for many people.',
      'Full extension at the bottom maximises the range of motion and bicep stretch.'
    ],
    mistakes: [
      'Using momentum from the hips to initiate the curl.',
      'Letting your elbows drift forward at the top, which removes tension from the biceps.',
      'Dropping the bar quickly on the way down and missing the eccentric phase.'
    ]
  },

  // ── Core (1 exercise) ────────────────────────────────────────

  {
    id: 'plank',
    name: 'Plank',
    type: 'Core',
    equipment: 'None',
    difficulty: 'Beginner',
    primaryMuscles: ['Transverse abdominis', 'Rectus abdominis'],
    secondaryMuscles: ['Glutes', 'Shoulders', 'Lower back'],
    image: null,
    description: 'The plank is a static hold that builds endurance in the entire core. Unlike crunches it trains the core as a stabiliser — the same role it plays during heavy compound lifts.',
    steps: [
      'Begin face-down, propped on your forearms with elbows directly under your shoulders.',
      'Rise onto your toes so your body forms a straight line from head to heels.',
      'Brace your abs as if bracing for a punch; squeeze your glutes.',
      'Hold the position, breathing steadily, for the target duration.',
      'Lower back down with control.'
    ],
    tips: [
      'Focus on quality over duration: a 20-second perfect plank beats a 60-second sagging one.',
      'Push your elbows into the floor to increase shoulder and upper-back engagement.',
      'Progress to a straight-arm plank, then to added movement (shoulder taps, leg lifts) when the basic hold becomes easy.'
    ],
    mistakes: [
      'Letting the hips sag — the most common form fault, putting strain on the lower back.',
      'Piking the hips high, which removes core demand.',
      'Holding the breath, which elevates blood pressure unnecessarily.'
    ]
  },

  // ── Cardio (1 exercise) ──────────────────────────────────────

  {
    id: 'rowing-machine',
    name: 'Rowing Machine',
    type: 'Cardio',
    equipment: 'Rowing ergometer',
    difficulty: 'Beginner',
    primaryMuscles: ['Cardiovascular system'],
    secondaryMuscles: ['Back', 'Legs', 'Core', 'Arms'],
    image: null,
    description: 'The rowing machine (ergometer) is a full-body cardio tool that works roughly 86% of your muscles in a single stroke. It is low-impact, making it suitable for people with joint issues who cannot run or jump.',
    steps: [
      'Sit on the seat with feet strapped in and shins vertical.',
      'Hinge forward at the hips, arms extended, back straight — this is the catch position.',
      'Push through your legs first to drive the seat back.',
      'As your legs near full extension, lean your torso back slightly (about 10–15°) and pull the handle to your lower ribcage.',
      'Reverse the sequence to return: arms extend, body hinges forward, then legs bend.',
      'Maintain a steady rhythm for the target time or distance.'
    ],
    tips: [
      'The drive sequence is legs → body → arms; the return is arms → body → legs.',
      'Keep your strokes controlled and powerful rather than fast and sloppy.',
      'A stroke rate of 20–24 spm (strokes per minute) is a good steady-state target.'
    ],
    mistakes: [
      'Pulling with the arms before the legs have driven back (called "shooting the slide").',
      'Rounding the lower back at the catch — keep a neutral spine throughout.',
      'Setting the resistance (damper) too high, which slows your stroke and encourages bad form.'
    ]
  },

  // ── Other (1 exercise) ───────────────────────────────────────

  {
    id: 'farmers-carry',
    name: "Farmer's Carry",
    type: 'Other',
    equipment: 'Dumbbells, kettlebells, or trap bar',
    difficulty: 'Beginner',
    primaryMuscles: ['Forearms', 'Traps', 'Core'],
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Shoulders'],
    image: null,
    description: "The farmer's carry involves picking up a heavy load in each hand and walking a set distance or time. It develops grip strength, traps and core stability in a highly functional, real-world pattern.",
    steps: [
      'Stand between two dumbbells or kettlebells of equal weight.',
      'Hinge at the hips and pick them up, standing tall with shoulders back and down.',
      'Walk forward at a steady pace, keeping your torso upright and core braced.',
      'Take short, controlled steps — do not let the weights swing.',
      'At the end of the distance, hinge at the hips to set the weights down with control.'
    ],
    tips: [
      'Heavier and shorter carries build grip and trap strength; lighter and longer builds work capacity.',
      'Keep your chin level — looking down causes you to hunch forward.',
      'If grip fails before the rest of your body, use chalk rather than straps to build real grip strength.'
    ],
    mistakes: [
      'Leaning to one side when one implement is heavier — always use matched weights.',
      'Taking overly long strides, which creates lateral sway.',
      'Dropping the weights from standing height instead of lowering them under control.'
    ]
  }

];
