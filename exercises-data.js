// exercises-data.js
// Global exercise catalogue. Loaded before exercises.js and app.js.
//
// Data shape:
//   id               — unique, lowercase-with-hyphens
//   name             — display name
//   type             — matches the type-tab label
//   equipment        — plain string
//   difficulty       — 'Beginner' | 'Intermediate' | 'Advanced'
//   primaryMuscles   — from the fixed muscle list below
//   secondaryMuscles — from the fixed muscle list below
//   image            — path to first image, or null
//   images           — array of all image paths (may be empty)
//   description      — 1–2 sentences
//   steps            — 4–6 strings
//   tips             — 2–3 strings
//   mistakes         — 2–3 strings
//
// Images are stored at images/exercises/<id>/0.jpg, 1.jpg …
// Exercises with no match keep image: null and images: []
//
// Fixed muscle list:
//   Chest, Upper chest, Lats, Upper back, Lower back, Traps,
//   Front shoulders, Side shoulders, Rear shoulders,
//   Biceps, Triceps, Forearms,
//   Quads, Hamstrings, Glutes, Calves,
//   Abs, Obliques, Hip flexors, Full body

const EXERCISES = [

  // ── Chest (5 exercises) ──────────────────────────────────────

  {
    id: 'barbell-bench-press',
    name: 'Barbell Bench Press',
    type: 'Chest',
    equipment: 'Barbell, flat bench',
    difficulty: 'Intermediate',
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Front shoulders'],
    image: 'images/exercises/barbell-bench-press/0.jpg',
    images: [
      'images/exercises/barbell-bench-press/0.jpg',
      'images/exercises/barbell-bench-press/1.jpg'
    ],
    description: 'The barbell bench press is the most widely used upper-body strength exercise, training the pectorals, triceps and front deltoids under heavy load.',
    steps: [
      'Lie flat on the bench with your eyes directly under the bar.',
      'Grip the bar slightly wider than shoulder-width, thumbs wrapped around it.',
      'Unrack the bar and hold it over your chest with arms straight.',
      'Brace your core and lower the bar under control to your mid-chest.',
      'Press the bar back up in a slight arc until your arms are fully extended.'
    ],
    tips: [
      'Keep your shoulder blades squeezed together and pushed into the bench throughout.',
      'Plant your feet flat on the floor for a stable base.'
    ],
    mistakes: [
      'Bouncing the bar off the chest — lower it with control.',
      'Flaring elbows out to 90°; keep them at roughly 45–75° to protect the shoulder.'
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
    image: 'images/exercises/incline-dumbbell-press/0.jpg',
    images: [
      'images/exercises/incline-dumbbell-press/0.jpg',
      'images/exercises/incline-dumbbell-press/1.jpg'
    ],
    description: 'Performed on an incline bench, this press shifts emphasis to the upper pectorals and lets each arm move independently to correct strength imbalances.',
    steps: [
      'Set the bench to 30–45° and sit with a dumbbell on each knee.',
      'Kick the dumbbells up as you lean back, holding them at shoulder level.',
      'Press the dumbbells up and slightly inward until your arms are straight.',
      'Lower them slowly back to shoulder level with elbows at roughly 60° to your torso.'
    ],
    tips: [
      'Keep your wrists stacked over your elbows throughout.',
      'A 30° incline targets the upper chest more directly than 45°.'
    ],
    mistakes: [
      'Setting the incline too steep, which turns it into a shoulder press.',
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
    image: 'images/exercises/cable-fly/0.jpg',
    images: [
      'images/exercises/cable-fly/0.jpg',
      'images/exercises/cable-fly/1.jpg'
    ],
    description: 'The cable fly provides constant tension on the pectorals throughout the full range of motion, making it an effective isolation or finishing movement.',
    steps: [
      'Set both pulleys at chest height and attach D-handles.',
      'Stand in the centre with one foot slightly forward for balance.',
      'Hold a handle in each hand with palms facing each other, arms slightly bent.',
      'Bring your hands together in a wide arc in front of you.',
      'Squeeze your chest at peak contraction, then return slowly to the start.'
    ],
    tips: [
      'Keep a consistent, soft bend in the elbows throughout — do not press.',
      'Adjust pulley height: low-to-high targets upper chest; high-to-low targets lower chest.'
    ],
    mistakes: [
      'Turning it into a press by bending the elbows too much.',
      'Letting the weight stack crash back — control the eccentric phase.'
    ]
  },

  {
    id: 'push-up',
    name: 'Push-up',
    type: 'Chest',
    equipment: 'None',
    difficulty: 'Beginner',
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Front shoulders', 'Abs'],
    image: null,
    images: [],
    description: 'The push-up trains the chest, triceps and shoulders while requiring core stability, and can be scaled for any level with no equipment.',
    steps: [
      'Start in a high plank with hands slightly wider than shoulder-width.',
      'Keep your body in a straight line from head to heels; brace your core.',
      'Lower your chest toward the floor, elbows at roughly 45° to your sides.',
      'Stop just before your chest touches, then push back up to the start.'
    ],
    tips: [
      'If full push-ups are too hard, begin with knees on the floor.',
      'To increase difficulty, elevate your feet or wear a weighted vest.'
    ],
    mistakes: [
      'Sagging hips, which strains the lower back.',
      'Partial range of motion — aim to get your chest close to the floor each rep.'
    ]
  },

  {
    id: 'dumbbell-pullover',
    name: 'Dumbbell Pullover',
    type: 'Chest',
    equipment: 'Dumbbell, flat bench',
    difficulty: 'Beginner',
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Lats', 'Triceps'],
    image: 'images/exercises/dumbbell-pullover/0.jpg',
    images: [
      'images/exercises/dumbbell-pullover/0.jpg',
      'images/exercises/dumbbell-pullover/1.jpg'
    ],
    description: 'The dumbbell pullover stretches and contracts the chest and lats through a long arc, making it one of the few exercises that hits both muscle groups in a single movement.',
    steps: [
      'Lie across a flat bench with only your upper back supported; feet flat on the floor.',
      'Hold one dumbbell with both hands, arms extended above your chest.',
      'Lower the dumbbell back and down in an arc until your arms are roughly level with your head.',
      'Pull the dumbbell back over your chest to the starting position.',
      'Keep a slight bend in the elbows throughout.'
    ],
    tips: [
      'Focus on feeling a deep stretch in the chest at the bottom of the movement.',
      'Use a moderate weight — this is a stretch-and-contract exercise, not a max-effort lift.'
    ],
    mistakes: [
      'Bending the elbows too much, which shifts load to the triceps instead of the chest.',
      'Lowering the weight so far that the shoulder joint is stressed — stop when you feel a full stretch.'
    ]
  },

  // ── Back (5 exercises) ───────────────────────────────────────

  {
    id: 'pull-up',
    name: 'Pull-up',
    type: 'Back',
    equipment: 'Pull-up bar',
    difficulty: 'Intermediate',
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Rear shoulders', 'Abs'],
    image: null,
    images: [],
    description: 'The pull-up is one of the best upper-body pulling exercises, developing the lats, biceps and rear shoulders simultaneously using only bodyweight.',
    steps: [
      'Hang from a pull-up bar with an overhand grip slightly wider than shoulder-width.',
      'Let your arms fully extend and your shoulders relax slightly at the bottom.',
      'Pull your shoulder blades down and together, then pull your chest toward the bar.',
      'Continue until your chin clears the bar.',
      'Lower yourself under control back to a full hang.'
    ],
    tips: [
      'Think about pulling your elbows down toward your hips rather than pulling with your hands.',
      'Cross your feet behind you to reduce swinging.'
    ],
    mistakes: [
      'Kipping or swinging to get reps — use strict form for strength development.',
      'Not reaching full extension at the bottom, which shortens the range of motion.'
    ]
  },

  {
    id: 'barbell-row',
    name: 'Barbell Bent-over Row',
    type: 'Back',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    primaryMuscles: ['Lats', 'Upper back'],
    secondaryMuscles: ['Biceps', 'Rear shoulders', 'Lower back'],
    image: 'images/exercises/barbell-row/0.jpg',
    images: [
      'images/exercises/barbell-row/0.jpg',
      'images/exercises/barbell-row/1.jpg'
    ],
    description: 'The bent-over row is a cornerstone back exercise that builds thickness across the lats, rhomboids and traps while also demanding significant lower-back and core stability.',
    steps: [
      'Stand with feet hip-width apart and hinge forward until your torso is about 45° to the floor.',
      'Hold the bar with an overhand grip slightly wider than shoulder-width, arms hanging straight down.',
      'Pull the bar toward your lower ribcage, leading with your elbows.',
      'Squeeze your shoulder blades together at the top.',
      'Lower the bar under control back to the start.'
    ],
    tips: [
      'Keep your lower back flat — a rounded spine under a loaded bar is an injury risk.',
      'Pull the bar to your stomach, not your chest, to maximise lat engagement.'
    ],
    mistakes: [
      'Using momentum by jerking the torso upright to swing the bar.',
      'Letting the bar drift away from the body, which reduces lat activation.'
    ]
  },

  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    type: 'Back',
    equipment: 'Cable machine, wide-grip bar',
    difficulty: 'Beginner',
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Rear shoulders', 'Traps'],
    image: 'images/exercises/lat-pulldown/0.jpg',
    images: [
      'images/exercises/lat-pulldown/0.jpg',
      'images/exercises/lat-pulldown/1.jpg'
    ],
    description: 'The lat pulldown mimics the pull-up pattern on a machine, making it ideal for building lat strength before progressing to bodyweight pull-ups or for adding volume after them.',
    steps: [
      'Sit at a lat pulldown machine and secure your thighs under the pad.',
      'Grip the bar wider than shoulder-width with an overhand grip.',
      'Lean back slightly, brace your core and pull the bar down to your upper chest.',
      'Squeeze your shoulder blades together at the bottom.',
      'Extend your arms slowly back to the start under control.'
    ],
    tips: [
      'Initiate the pull by depressing your shoulder blades, not by bending your elbows.',
      'Keep your torso relatively still — excessive leaning back turns it into a row.'
    ],
    mistakes: [
      'Pulling the bar behind the neck, which stresses the cervical spine.',
      'Using too much weight and swinging the torso to generate momentum.'
    ]
  },

  {
    id: 'seated-cable-row',
    name: 'Seated Cable Row',
    type: 'Back',
    equipment: 'Cable machine, close-grip handle',
    difficulty: 'Beginner',
    primaryMuscles: ['Upper back', 'Lats'],
    secondaryMuscles: ['Biceps', 'Rear shoulders'],
    image: 'images/exercises/seated-cable-row/0.jpg',
    images: [
      'images/exercises/seated-cable-row/0.jpg',
      'images/exercises/seated-cable-row/1.jpg'
    ],
    description: 'The seated cable row builds mid-back thickness with constant cable tension, and the close-grip handle allows a full stretch at the front and a strong squeeze at the back.',
    steps: [
      'Sit on the cable row bench with feet on the platform and knees slightly bent.',
      'Reach forward and grip the handle, keeping your back straight.',
      'Row the handle toward your lower abdomen, pulling your elbows past your sides.',
      'Squeeze your shoulder blades together at the finish.',
      'Extend your arms slowly back to the start, allowing your shoulder blades to spread.'
    ],
    tips: [
      'Keep your torso upright throughout — do not rock back to assist the pull.',
      'Allow a full stretch at the front position to work the full range of motion.'
    ],
    mistakes: [
      'Rounding the lower back when reaching forward for the handle.',
      'Pulling with the biceps rather than initiating with the elbows and back.'
    ]
  },

  {
    id: 'dumbbell-single-arm-row',
    name: 'Single-arm Dumbbell Row',
    type: 'Back',
    equipment: 'Dumbbell, flat bench',
    difficulty: 'Beginner',
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Upper back', 'Biceps', 'Rear shoulders'],
    image: 'images/exercises/dumbbell-single-arm-row/0.jpg',
    images: [
      'images/exercises/dumbbell-single-arm-row/0.jpg',
      'images/exercises/dumbbell-single-arm-row/1.jpg'
    ],
    description: 'The single-arm dumbbell row lets you train each side of the back independently, allowing a greater range of motion and helping to correct left-to-right imbalances.',
    steps: [
      'Place one hand and the same-side knee on a flat bench for support.',
      'Hold a dumbbell in your free hand, arm hanging straight down.',
      'Row the dumbbell up toward your hip, leading with your elbow.',
      'At the top, squeeze your lat and hold for a moment.',
      'Lower the dumbbell under control to full arm extension.'
    ],
    tips: [
      'Keep your spine neutral and parallel to the floor throughout.',
      'Focus on driving the elbow back rather than lifting the hand upward.'
    ],
    mistakes: [
      'Rotating the entire torso to swing the dumbbell up instead of using the back.',
      'Not fully extending the arm at the bottom, which reduces lat stretch.'
    ]
  },

  // ── Legs (5 exercises) ───────────────────────────────────────

  {
    id: 'barbell-squat',
    name: 'Barbell Back Squat',
    type: 'Legs',
    equipment: 'Barbell, squat rack',
    difficulty: 'Intermediate',
    primaryMuscles: ['Quads', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Lower back', 'Abs'],
    image: 'images/exercises/barbell-squat/0.jpg',
    images: [
      'images/exercises/barbell-squat/0.jpg',
      'images/exercises/barbell-squat/1.jpg'
    ],
    description: 'The barbell back squat loads the entire lower body and core under heavy axial load, driving strength and muscle across the quads, glutes and hamstrings.',
    steps: [
      'Set the bar at upper-chest height in a squat rack and step under it across your upper traps.',
      'Unrack the bar and step back; feet shoulder-width apart, toes out 15–30°.',
      'Breathe in, brace your core and sit back and down, keeping your chest up.',
      'Descend until your thighs are at least parallel to the floor.',
      'Drive through your heels to stand back up, exhaling at the top.'
    ],
    tips: [
      'Keep your knees tracking over your toes throughout.',
      'Weightlifting shoes or a heel wedge help if ankle mobility limits your depth.'
    ],
    mistakes: [
      'Rounding the lower back at the bottom — stop at the depth where your spine stays neutral.',
      'Letting the knees cave inward, which stresses the ligaments.'
    ]
  },

  {
    id: 'romanian-deadlift',
    name: 'Romanian Deadlift',
    type: 'Legs',
    equipment: 'Barbell or dumbbells',
    difficulty: 'Intermediate',
    primaryMuscles: ['Hamstrings', 'Glutes'],
    secondaryMuscles: ['Lower back', 'Traps', 'Forearms'],
    image: 'images/exercises/romanian-deadlift/0.jpg',
    images: [
      'images/exercises/romanian-deadlift/0.jpg',
      'images/exercises/romanian-deadlift/1.jpg'
    ],
    description: 'The Romanian deadlift trains the hamstrings and glutes through a hip hinge with a strong eccentric stretch, making it one of the best exercises for posterior-chain development.',
    steps: [
      'Stand holding a barbell at hip height with an overhand grip, feet hip-width apart.',
      'Push your hips back while lowering the bar along your legs, keeping your back flat.',
      'Lower until you feel a strong hamstring stretch — typically just below the knee.',
      'Drive your hips forward to return to standing, squeezing your glutes at the top.'
    ],
    tips: [
      'Keep the bar in contact with your legs throughout the entire movement.',
      'Think "hips back" rather than "back down" to maintain the hip hinge pattern.'
    ],
    mistakes: [
      'Rounding the lower back — maintain a neutral spine the entire way down.',
      'Bending the knees excessively, turning it into a conventional deadlift.'
    ]
  },

  {
    id: 'leg-press',
    name: 'Leg Press',
    type: 'Legs',
    equipment: '45° leg press machine',
    difficulty: 'Beginner',
    primaryMuscles: ['Quads', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    image: 'images/exercises/leg-press/0.jpg',
    images: [
      'images/exercises/leg-press/0.jpg',
      'images/exercises/leg-press/1.jpg'
    ],
    description: 'The leg press allows heavy lower-body loading with less spinal demand than the squat, making it useful for adding quad and glute volume or training around a lower-back limitation.',
    steps: [
      'Sit in the leg press machine with your back flat against the pad.',
      'Place your feet shoulder-width apart in the middle of the platform.',
      'Release the safety handles and lower the platform by bending your knees to 90°.',
      'Press the platform back up to near full extension without locking out your knees.',
      'Re-engage the safety handles after your final rep.'
    ],
    tips: [
      'Keep your lower back pressed firmly into the seat throughout.',
      'A higher foot position shifts emphasis to the glutes and hamstrings; lower targets the quads.'
    ],
    mistakes: [
      'Letting your lower back round off the seat at the bottom of the movement.',
      'Locking the knees out at the top, which removes tension and risks joint hyperextension.'
    ]
  },

  {
    id: 'walking-lunge',
    name: 'Walking Lunge',
    type: 'Legs',
    equipment: 'None, or dumbbells for added load',
    difficulty: 'Beginner',
    primaryMuscles: ['Quads', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves', 'Abs'],
    image: 'images/exercises/walking-lunge/0.jpg',
    images: [
      'images/exercises/walking-lunge/0.jpg',
      'images/exercises/walking-lunge/1.jpg'
    ],
    description: 'The walking lunge trains each leg independently through a full range of motion, building quad and glute strength while also challenging balance and hip stability.',
    steps: [
      'Stand tall with feet together and hands on your hips or holding dumbbells.',
      'Step forward with one foot and lower your back knee toward the floor.',
      'Stop when both knees are at roughly 90° and your back knee is just above the ground.',
      'Push through your front heel to bring your rear foot forward into the next step.',
      'Alternate legs for the target number of steps or distance.'
    ],
    tips: [
      'Keep your torso upright — do not lean forward over your front knee.',
      'Take a long enough stride so your front shin stays close to vertical.'
    ],
    mistakes: [
      'Letting the front knee track past the toes, which increases patellar stress.',
      'Dropping the back knee hard onto the floor instead of lowering with control.'
    ]
  },

  {
    id: 'leg-curl',
    name: 'Lying Leg Curl',
    type: 'Legs',
    equipment: 'Lying leg curl machine',
    difficulty: 'Beginner',
    primaryMuscles: ['Hamstrings'],
    secondaryMuscles: ['Calves'],
    image: 'images/exercises/leg-curl/0.jpg',
    images: [
      'images/exercises/leg-curl/0.jpg',
      'images/exercises/leg-curl/1.jpg'
    ],
    description: 'The lying leg curl isolates the hamstrings through knee flexion, providing direct stimulus that compound movements like the squat cannot fully replicate.',
    steps: [
      'Lie face-down on the machine with the pad just below your calves.',
      'Grip the handles and brace your hips into the bench.',
      'Curl your heels toward your glutes as far as the machine allows.',
      'Squeeze the hamstrings at the top for a moment.',
      'Lower the weight slowly back to full extension.'
    ],
    tips: [
      'Point your toes slightly to increase hamstring activation at the top.',
      'Control the eccentric (lowering) phase — it is at least as important as the curl.'
    ],
    mistakes: [
      'Lifting your hips off the pad to get more range, which removes hamstring isolation.',
      'Letting the weight drop instead of controlling the return.'
    ]
  },

  // ── Shoulders (5 exercises) ──────────────────────────────────

  {
    id: 'overhead-press',
    name: 'Barbell Overhead Press',
    type: 'Shoulders',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    primaryMuscles: ['Front shoulders', 'Side shoulders'],
    secondaryMuscles: ['Triceps', 'Upper chest', 'Abs'],
    image: 'images/exercises/overhead-press/0.jpg',
    images: [
      'images/exercises/overhead-press/0.jpg',
      'images/exercises/overhead-press/1.jpg'
    ],
    description: 'The overhead press is the primary measure of upper-body pressing strength, building the front and side deltoids and triceps through a full overhead range of motion.',
    steps: [
      'Hold the barbell at shoulder height with an overhand grip just outside shoulder-width.',
      'Stand with feet hip-width apart, core braced, glutes tight.',
      'Press the bar straight up, moving your head slightly back as the bar passes your face.',
      'Lock out your arms overhead, then lower the bar under control back to your shoulders.'
    ],
    tips: [
      'Keep your ribcage down — do not hyperextend your lower back to get the bar up.',
      'Squeeze your glutes throughout to prevent lower-back arching.'
    ],
    mistakes: [
      'Leaning back excessively, turning the press into an incline movement.',
      'Pressing the bar forward away from the body instead of vertically.'
    ]
  },

  {
    id: 'dumbbell-lateral-raise',
    name: 'Dumbbell Lateral Raise',
    type: 'Shoulders',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    primaryMuscles: ['Side shoulders'],
    secondaryMuscles: ['Front shoulders', 'Traps'],
    image: 'images/exercises/dumbbell-lateral-raise/0.jpg',
    images: [
      'images/exercises/dumbbell-lateral-raise/0.jpg',
      'images/exercises/dumbbell-lateral-raise/1.jpg'
    ],
    description: 'The lateral raise directly targets the side delts, which are largely responsible for shoulder width and are under-stimulated by most pressing exercises.',
    steps: [
      'Stand holding a dumbbell in each hand at your sides, palms facing in.',
      'With a soft bend in your elbows, raise both arms out to the sides.',
      'Lift until your arms are roughly parallel to the floor.',
      'Lower the dumbbells slowly back to your sides.'
    ],
    tips: [
      'Lead with your elbows, not your hands, to keep tension on the side delts.',
      'Use a light enough weight to control the movement — this is not a heavy exercise.'
    ],
    mistakes: [
      'Shrugging your traps to help raise the weights, which shifts load away from the delts.',
      'Swinging the torso or using momentum instead of a strict raise.'
    ]
  },

  {
    id: 'face-pull',
    name: 'Face Pull',
    type: 'Shoulders',
    equipment: 'Cable machine, rope attachment',
    difficulty: 'Beginner',
    primaryMuscles: ['Rear shoulders'],
    secondaryMuscles: ['Upper back', 'Traps'],
    image: 'images/exercises/face-pull/0.jpg',
    images: [
      'images/exercises/face-pull/0.jpg',
      'images/exercises/face-pull/1.jpg'
    ],
    description: 'The face pull targets the rear deltoids and upper back, counterbalancing the pressing work in most programs and improving shoulder health and posture.',
    steps: [
      'Set the cable pulley at upper-chest height and attach a rope.',
      'Grip the rope with both hands, thumbs pointing toward you.',
      'Step back to put tension on the cable, feet shoulder-width apart.',
      'Pull the rope toward your face, separating your hands as you pull.',
      'Finish with your hands beside your ears and elbows flared out, then return slowly.'
    ],
    tips: [
      'Keep your elbows high throughout — at or above shoulder height.',
      'Use a light weight and focus on squeezing the rear delts at the finish.'
    ],
    mistakes: [
      'Pulling to the neck or chest instead of the face, which removes rear-delt engagement.',
      'Using heavy weight that causes you to lean back and turn it into a row.'
    ]
  },

  {
    id: 'arnold-press',
    name: 'Arnold Press',
    type: 'Shoulders',
    equipment: 'Dumbbells',
    difficulty: 'Intermediate',
    primaryMuscles: ['Front shoulders', 'Side shoulders'],
    secondaryMuscles: ['Rear shoulders', 'Triceps'],
    image: 'images/exercises/arnold-press/0.jpg',
    images: [
      'images/exercises/arnold-press/0.jpg',
      'images/exercises/arnold-press/1.jpg'
    ],
    description: 'The Arnold press adds a rotation to the standard dumbbell press, hitting all three heads of the deltoid through a wider arc than a conventional press.',
    steps: [
      'Sit on a bench with back support, holding dumbbells in front of you at shoulder height, palms facing you.',
      'As you press the dumbbells up, rotate your palms outward.',
      'Finish with arms overhead and palms facing away from you.',
      'Reverse the rotation as you lower back to the start.'
    ],
    tips: [
      'The rotation should be smooth and continuous — do not pause mid-movement.',
      'Keep the movement controlled; going too heavy removes the benefit of the rotation.'
    ],
    mistakes: [
      'Rushing the rotation and losing the shoulder activation that makes this exercise distinctive.',
      'Flaring the elbows out too wide at the bottom, which stresses the shoulder joint.'
    ]
  },

  {
    id: 'upright-row',
    name: 'Upright Row',
    type: 'Shoulders',
    equipment: 'Barbell or dumbbells',
    difficulty: 'Intermediate',
    primaryMuscles: ['Side shoulders', 'Traps'],
    secondaryMuscles: ['Front shoulders', 'Biceps'],
    image: 'images/exercises/upright-row/0.jpg',
    images: [
      'images/exercises/upright-row/0.jpg',
      'images/exercises/upright-row/1.jpg'
    ],
    description: 'The upright row builds the side deltoids and upper traps by pulling a barbell or dumbbells vertically from hip height to chin height.',
    steps: [
      'Stand holding a barbell with an overhand grip, hands about shoulder-width apart.',
      'Pull the bar straight up toward your chin, leading with your elbows.',
      'Raise until the bar is at upper-chest height and your elbows are level with or above your hands.',
      'Lower the bar under control back to the start.'
    ],
    tips: [
      'Keep the bar close to your body throughout the entire movement.',
      'A wider grip is more comfortable for the shoulder joint than a very narrow one.'
    ],
    mistakes: [
      'Using a very narrow grip, which can impinge the shoulder at the top.',
      'Pulling the bar above shoulder height, which puts the shoulder in a compromised position.'
    ]
  },

  // ── Arms (5 exercises) ───────────────────────────────────────

  {
    id: 'barbell-curl',
    name: 'Barbell Curl',
    type: 'Arms',
    equipment: 'Barbell or EZ-curl bar',
    difficulty: 'Beginner',
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    image: 'images/exercises/barbell-curl/0.jpg',
    images: [
      'images/exercises/barbell-curl/0.jpg',
      'images/exercises/barbell-curl/1.jpg'
    ],
    description: 'The barbell curl is the most direct bicep exercise, allowing heavier loading than dumbbell variations because both arms work simultaneously.',
    steps: [
      'Stand holding a barbell with an underhand grip, hands shoulder-width apart.',
      'Let the bar hang at arm\'s length in front of your thighs.',
      'Keep your upper arms pinned to your sides and curl the bar up toward your shoulders.',
      'Squeeze your biceps at the top, then lower the bar slowly back to the start.'
    ],
    tips: [
      'Avoid swinging your torso — if you need to rock back, the weight is too heavy.',
      'Full extension at the bottom maximises range of motion and bicep stretch.'
    ],
    mistakes: [
      'Using hip momentum to initiate the curl.',
      'Letting your elbows drift forward at the top, which removes tension from the biceps.'
    ]
  },

  {
    id: 'hammer-curl',
    name: 'Hammer Curl',
    type: 'Arms',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    primaryMuscles: ['Biceps', 'Forearms'],
    secondaryMuscles: ['Front shoulders'],
    image: 'images/exercises/hammer-curl/0.jpg',
    images: [
      'images/exercises/hammer-curl/0.jpg',
      'images/exercises/hammer-curl/1.jpg'
    ],
    description: 'The hammer curl uses a neutral (palms-in) grip to target the brachialis and brachioradialis alongside the biceps, building arm thickness that a standard curl misses.',
    steps: [
      'Stand holding a dumbbell in each hand with palms facing your sides.',
      'Keep your upper arms stationary and curl both dumbbells simultaneously.',
      'Raise until your thumbs are near your shoulders.',
      'Lower under control back to full extension.'
    ],
    tips: [
      'Keep your wrists neutral throughout — do not flex or extend them.',
      'Alternate arms if the simultaneous version feels awkward at heavier weights.'
    ],
    mistakes: [
      'Rotating the wrists into a supinated grip at the top, which turns it into a standard curl.',
      'Swinging the elbows forward to help lift the weight.'
    ]
  },

  {
    id: 'tricep-pushdown',
    name: 'Tricep Pushdown',
    type: 'Arms',
    equipment: 'Cable machine, bar or rope attachment',
    difficulty: 'Beginner',
    primaryMuscles: ['Triceps'],
    secondaryMuscles: ['Forearms'],
    image: 'images/exercises/tricep-pushdown/0.jpg',
    images: [
      'images/exercises/tricep-pushdown/0.jpg',
      'images/exercises/tricep-pushdown/1.jpg'
    ],
    description: 'The tricep pushdown isolates all three heads of the tricep using cable tension, making it one of the most common and effective arm finishing exercises.',
    steps: [
      'Stand at a high cable pulley and grip a straight bar or rope with an overhand grip.',
      'Tuck your elbows to your sides and keep them there throughout.',
      'Push the attachment down until your arms are fully extended.',
      'Squeeze the triceps at the bottom, then return slowly to the start.'
    ],
    tips: [
      'Keep your elbows locked in position at your sides — they should not move.',
      'A rope allows your wrists to rotate outward at the bottom for a stronger contraction.'
    ],
    mistakes: [
      'Leaning forward and using body weight to push the cable down.',
      'Letting the elbows flare out, which turns it into a compound push movement.'
    ]
  },

  {
    id: 'skull-crusher',
    name: 'Skull Crusher',
    type: 'Arms',
    equipment: 'EZ-curl bar or dumbbells, flat bench',
    difficulty: 'Intermediate',
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    image: null,
    images: [],
    description: 'The skull crusher trains the triceps through elbow extension from a lying position, allowing a large range of motion and heavy loading for upper-arm mass.',
    steps: [
      'Lie on a flat bench holding an EZ-curl bar above your chest, arms straight.',
      'Keep your upper arms vertical and lower the bar toward your forehead by bending your elbows.',
      'Stop just before the bar reaches your forehead, then extend your arms back to the start.',
      'Keep your upper arms stationary throughout.'
    ],
    tips: [
      'An EZ-curl bar is easier on the wrists than a straight bar for most people.',
      'Lower the bar toward your forehead, not behind your head, to keep tension on the triceps.'
    ],
    mistakes: [
      'Letting your elbows flare out wide as you lower the bar.',
      'Moving your upper arms instead of only bending and extending at the elbow.'
    ]
  },

  {
    id: 'concentration-curl',
    name: 'Concentration Curl',
    type: 'Arms',
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    primaryMuscles: ['Biceps'],
    secondaryMuscles: [],
    image: 'images/exercises/concentration-curl/0.jpg',
    images: [
      'images/exercises/concentration-curl/0.jpg',
      'images/exercises/concentration-curl/1.jpg'
    ],
    description: 'The concentration curl isolates the bicep by bracing the elbow against the inner thigh, eliminating body swing and maximising the peak contraction.',
    steps: [
      'Sit on a bench with feet wider than shoulder-width, leaning slightly forward.',
      'Hold a dumbbell in one hand and brace the back of your upper arm against your inner thigh.',
      'Curl the dumbbell up toward your shoulder.',
      'Squeeze your bicep hard at the top, then lower under control.',
      'Complete all reps on one arm before switching.'
    ],
    tips: [
      'Turn your wrist slightly outward at the top for a stronger bicep peak contraction.',
      'Go slow — the value of this exercise comes from the isolation, not the weight used.'
    ],
    mistakes: [
      'Moving the elbow off the thigh to help lift heavier weight, which defeats the purpose.',
      'Using a weight so heavy that you cannot control the full range of motion.'
    ]
  },

  // ── Core (5 exercises) ───────────────────────────────────────

  {
    id: 'plank',
    name: 'Plank',
    type: 'Core',
    equipment: 'None',
    difficulty: 'Beginner',
    primaryMuscles: ['Abs'],
    secondaryMuscles: ['Glutes', 'Front shoulders', 'Lower back'],
    image: 'images/exercises/plank/0.jpg',
    images: [
      'images/exercises/plank/0.jpg',
      'images/exercises/plank/1.jpg'
    ],
    description: 'The plank is a static hold that builds endurance in the entire core, training it as a stabiliser — the same role it plays during heavy compound lifts.',
    steps: [
      'Begin face-down, propped on your forearms with elbows directly under your shoulders.',
      'Rise onto your toes so your body forms a straight line from head to heels.',
      'Brace your abs as if bracing for a punch; squeeze your glutes.',
      'Hold the position, breathing steadily, for the target duration.',
      'Lower back down with control.'
    ],
    tips: [
      'Quality beats duration — a 20-second perfect plank beats a 60-second sagging one.',
      'Push your elbows into the floor to increase upper-body engagement.'
    ],
    mistakes: [
      'Letting the hips sag — the most common fault, putting strain on the lower back.',
      'Holding your breath, which elevates blood pressure unnecessarily.'
    ]
  },

  {
    id: 'cable-crunch',
    name: 'Cable Crunch',
    type: 'Core',
    equipment: 'Cable machine, rope attachment',
    difficulty: 'Beginner',
    primaryMuscles: ['Abs'],
    secondaryMuscles: ['Obliques'],
    image: 'images/exercises/cable-crunch/0.jpg',
    images: [
      'images/exercises/cable-crunch/0.jpg',
      'images/exercises/cable-crunch/1.jpg'
    ],
    description: 'The cable crunch allows progressive overload on the abs by using a weighted cable, making it one of the most effective exercises for building ab strength and size.',
    steps: [
      'Kneel in front of a high cable pulley and grip the rope behind your head.',
      'Start with your torso upright and hips pushed back.',
      'Crunch your ribcage down toward your pelvis, rounding your upper back.',
      'Hold the contracted position briefly, then return slowly to the start.',
      'Keep your hips stationary throughout — movement comes only from the spine.'
    ],
    tips: [
      'Think about bringing your elbows to your thighs, not pulling the rope down.',
      'Keep your hips back and stationary to isolate the abs rather than the hip flexors.'
    ],
    mistakes: [
      'Hinging at the hips instead of flexing the spine, which trains hip flexors not abs.',
      'Using too much weight, which causes you to lose control of the movement.'
    ]
  },

  {
    id: 'hanging-leg-raise',
    name: 'Hanging Leg Raise',
    type: 'Core',
    equipment: 'Pull-up bar',
    difficulty: 'Intermediate',
    primaryMuscles: ['Abs', 'Hip flexors'],
    secondaryMuscles: ['Obliques', 'Forearms'],
    image: 'images/exercises/hanging-leg-raise/0.jpg',
    images: [
      'images/exercises/hanging-leg-raise/0.jpg',
      'images/exercises/hanging-leg-raise/1.jpg'
    ],
    description: 'The hanging leg raise trains the lower abs and hip flexors through a full range of motion with the added challenge of body stability while hanging.',
    steps: [
      'Hang from a pull-up bar with an overhand grip, arms straight.',
      'Brace your core and raise your legs by flexing at the hips.',
      'Lift until your legs are parallel to the floor, or higher if you can keep your lower back flat.',
      'Lower your legs slowly under control back to the hanging position.'
    ],
    tips: [
      'Avoid swinging — if you swing, pause at the bottom to stabilise before the next rep.',
      'Bend your knees to make the movement easier, or keep legs straight for more challenge.'
    ],
    mistakes: [
      'Using momentum to swing the legs up instead of using the abs.',
      'Letting the lower back round excessively at the top of the movement.'
    ]
  },

  {
    id: 'russian-twist',
    name: 'Russian Twist',
    type: 'Core',
    equipment: 'None, or a weight plate / medicine ball',
    difficulty: 'Beginner',
    primaryMuscles: ['Obliques'],
    secondaryMuscles: ['Abs'],
    image: 'images/exercises/russian-twist/0.jpg',
    images: [
      'images/exercises/russian-twist/0.jpg',
      'images/exercises/russian-twist/1.jpg'
    ],
    description: 'The Russian twist trains the obliques through rotation, strengthening the muscles responsible for twisting movements in sport and daily life.',
    steps: [
      'Sit on the floor with knees bent and feet flat, leaning back slightly so your torso is at about 45°.',
      'Hold your hands together or grip a weight in front of your chest.',
      'Rotate your torso to the right as far as comfortable, then immediately to the left.',
      'Each rotation to one side counts as one rep.',
      'Keep your feet on the floor or raise them for more difficulty.'
    ],
    tips: [
      'The rotation should come from your spine, not just your arms sweeping side to side.',
      'Move with control — slow rotations are more effective than fast swinging.'
    ],
    mistakes: [
      'Rounding the lower back — maintain a straight spine throughout.',
      'Moving only the arms without actually rotating the torso.'
    ]
  },

  {
    id: 'ab-wheel-rollout',
    name: 'Ab Wheel Rollout',
    type: 'Core',
    equipment: 'Ab wheel',
    difficulty: 'Advanced',
    primaryMuscles: ['Abs'],
    secondaryMuscles: ['Lower back', 'Front shoulders', 'Triceps'],
    image: 'images/exercises/ab-wheel-rollout/0.jpg',
    images: [
      'images/exercises/ab-wheel-rollout/0.jpg',
      'images/exercises/ab-wheel-rollout/1.jpg'
    ],
    description: 'The ab wheel rollout is one of the hardest core exercises, requiring the abs to resist spinal extension under load through a long lever arm.',
    steps: [
      'Kneel on the floor holding the ab wheel with both hands directly below your shoulders.',
      'Brace your core hard and roll the wheel forward, extending your arms and body toward the floor.',
      'Go as far as you can while keeping your lower back flat — do not let it hyperextend.',
      'Contract your abs to pull the wheel back toward your knees.'
    ],
    tips: [
      'Start with short roll-outs until you build enough ab strength to control the full range.',
      'Think of it as a moving plank — the same bracing rules apply throughout.'
    ],
    mistakes: [
      'Letting the lower back sag and hyperextend at the bottom of the rollout.',
      'Using your hip flexors to pull back instead of your abs.'
    ]
  },

  // ── Cardio (5 exercises) ─────────────────────────────────────

  {
    id: 'rowing-machine',
    name: 'Rowing Machine',
    type: 'Cardio',
    equipment: 'Rowing ergometer',
    difficulty: 'Beginner',
    primaryMuscles: ['Full body'],
    secondaryMuscles: ['Lats', 'Quads', 'Abs'],
    image: 'images/exercises/rowing-machine/0.jpg',
    images: [
      'images/exercises/rowing-machine/0.jpg',
      'images/exercises/rowing-machine/1.jpg'
    ],
    description: 'The rowing ergometer is a full-body, low-impact cardio tool that works the legs, back and arms in a single coordinated stroke pattern.',
    steps: [
      'Sit with feet strapped in and shins vertical — this is the catch.',
      'Push through your legs first to drive the seat back.',
      'As your legs near full extension, lean back slightly and pull the handle to your lower ribcage.',
      'Reverse the sequence to return: arms extend, body hinges forward, then legs bend.',
      'Maintain a steady rhythm for the target time or distance.'
    ],
    tips: [
      'The drive sequence is legs → body → arms; the return is arms → body → legs.',
      'A stroke rate of 20–24 spm (strokes per minute) is a good steady-state pace.'
    ],
    mistakes: [
      'Pulling with the arms before the legs have driven back ("shooting the slide").',
      'Rounding the lower back at the catch — keep a neutral spine throughout.'
    ]
  },

  {
    id: 'cycling',
    name: 'Stationary Bike',
    type: 'Cardio',
    equipment: 'Stationary bike or spin bike',
    difficulty: 'Beginner',
    primaryMuscles: ['Quads', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    image: 'images/exercises/cycling/0.jpg',
    images: [
      'images/exercises/cycling/0.jpg',
      'images/exercises/cycling/1.jpg'
    ],
    description: 'Stationary cycling is a low-impact cardio option that trains the lower body and cardiovascular system with minimal joint stress, suitable for all fitness levels.',
    steps: [
      'Adjust the seat so your knee has a slight bend at the bottom of the pedal stroke.',
      'Set the resistance to a level that challenges you without causing you to rock your hips.',
      'Pedal at a smooth cadence (80–100 rpm is a common target for steady-state work).',
      'Keep your upper body relaxed and your core lightly braced.',
      'Maintain the target effort level for the planned duration.'
    ],
    tips: [
      'For steady-state cardio, aim for 60–70% of your max heart rate and hold it.',
      'For interval work, alternate between 20–40 seconds all-out and 60–90 seconds easy.'
    ],
    mistakes: [
      'Setting resistance too low and spinning with no real effort — keep enough load to feel it.',
      'Hunching over the bars and putting weight on your wrists instead of your legs.'
    ]
  },

  {
    id: 'jump-rope',
    name: 'Jump Rope',
    type: 'Cardio',
    equipment: 'Jump rope',
    difficulty: 'Beginner',
    primaryMuscles: ['Full body'],
    secondaryMuscles: ['Calves', 'Abs', 'Front shoulders'],
    image: null,
    images: [],
    description: 'Jump rope is an efficient, portable cardio exercise that improves cardiovascular fitness, coordination and calf strength in a compact space.',
    steps: [
      'Hold one handle in each hand with the rope behind you.',
      'Swing the rope overhead and jump as it reaches your feet, landing softly on the balls of your feet.',
      'Keep jumps small — just enough clearance for the rope.',
      'Maintain a steady rhythm for the planned duration or rep count.'
    ],
    tips: [
      'Keep your elbows close to your sides and rotate the rope from your wrists, not your arms.',
      'Start with 30-second bouts and rest as needed; build up total time over weeks.'
    ],
    mistakes: [
      'Jumping too high, which wastes energy and tires you out quickly.',
      'Looking down at your feet instead of straight ahead, which throws off timing.'
    ]
  },

  {
    id: 'treadmill-intervals',
    name: 'Treadmill Intervals',
    type: 'Cardio',
    equipment: 'Treadmill',
    difficulty: 'Intermediate',
    primaryMuscles: ['Full body'],
    secondaryMuscles: ['Quads', 'Glutes', 'Hamstrings', 'Calves'],
    image: 'images/exercises/treadmill-intervals/0.jpg',
    images: [
      'images/exercises/treadmill-intervals/0.jpg',
      'images/exercises/treadmill-intervals/1.jpg'
    ],
    description: 'Treadmill interval training alternates between high-intensity running and active recovery, delivering greater cardiovascular adaptations in less time than steady-state running.',
    steps: [
      'Warm up with 3–5 minutes of brisk walking or easy jogging.',
      'Increase speed to a hard effort (roughly 80–90% max heart rate) for 20–40 seconds.',
      'Reduce to a slow jog or walk for 60–90 seconds to recover.',
      'Repeat the work-rest cycle for 6–10 rounds.',
      'Cool down with 3–5 minutes of easy walking.'
    ],
    tips: [
      'The "hard" interval should feel like you could not hold a conversation.',
      'Adjust the work-to-rest ratio as your fitness improves, e.g. 30/60 → 40/60 → 40/45.'
    ],
    mistakes: [
      'Skipping the warm-up and jumping straight into hard intervals, which raises injury risk.',
      'Holding the treadmill handrails, which reduces calorie burn and throws off running mechanics.'
    ]
  },

  {
    id: 'stair-climber',
    name: 'Stair Climber',
    type: 'Cardio',
    equipment: 'Stair climber machine',
    difficulty: 'Beginner',
    primaryMuscles: ['Glutes', 'Quads'],
    secondaryMuscles: ['Hamstrings', 'Calves', 'Abs'],
    image: 'images/exercises/stair-climber/0.jpg',
    images: [
      'images/exercises/stair-climber/0.jpg',
      'images/exercises/stair-climber/1.jpg'
    ],
    description: 'The stair climber delivers a low-impact cardiovascular workout with a strong emphasis on the glutes and quads, burning a high number of calories relative to the effort level.',
    steps: [
      'Step onto the machine and set your desired speed.',
      'Place your feet fully on each step — do not stand on your toes.',
      'Keep your torso upright with a slight forward lean from the hips.',
      'Push through each step with your whole foot, driving effort from the glutes.',
      'Maintain the pace for the planned duration.'
    ],
    tips: [
      'Start at a moderate speed you can maintain for the full session before increasing.',
      'Lightly touch the handrails for balance only — do not lean your body weight onto them.'
    ],
    mistakes: [
      'Resting your body weight on the handrails, which dramatically reduces the workout intensity.',
      'Taking very short, rapid steps instead of full steps, which shifts effort away from the glutes.'
    ]
  },

  // ── Other (5 exercises) ──────────────────────────────────────

  {
    id: 'farmers-carry',
    name: "Farmer's Carry",
    type: 'Other',
    equipment: 'Dumbbells, kettlebells, or trap bar',
    difficulty: 'Beginner',
    primaryMuscles: ['Forearms', 'Traps'],
    secondaryMuscles: ['Abs', 'Glutes', 'Front shoulders'],
    image: 'images/exercises/farmers-carry/0.jpg',
    images: [
      'images/exercises/farmers-carry/0.jpg',
      'images/exercises/farmers-carry/1.jpg'
    ],
    description: "The farmer's carry builds grip strength, trap size and core stability by walking a set distance or time while holding heavy implements at your sides.",
    steps: [
      'Stand between two equal-weight implements and hinge to pick them up.',
      'Stand tall with shoulders back and down, arms straight.',
      'Walk forward at a steady pace, taking short controlled steps.',
      'Keep your torso upright and core braced throughout.',
      'Hinge at the hips to set the weights down with control at the end.'
    ],
    tips: [
      'Heavier and shorter carries build grip and trap strength; lighter and longer builds work capacity.',
      'Keep your chin level — looking down causes you to hunch forward.'
    ],
    mistakes: [
      'Leaning to one side when implements are unequal — always use matched weights.',
      'Dropping the weights from standing height instead of lowering them under control.'
    ]
  },

  {
    id: 'kettlebell-swing',
    name: 'Kettlebell Swing',
    type: 'Other',
    equipment: 'Kettlebell',
    difficulty: 'Intermediate',
    primaryMuscles: ['Glutes', 'Hamstrings'],
    secondaryMuscles: ['Lower back', 'Abs', 'Front shoulders'],
    image: 'images/exercises/kettlebell-swing/0.jpg',
    images: [
      'images/exercises/kettlebell-swing/0.jpg',
      'images/exercises/kettlebell-swing/1.jpg'
    ],
    description: 'The kettlebell swing is an explosive hip-hinge movement that trains the posterior chain and cardiovascular system simultaneously, making it one of the most efficient full-body exercises.',
    steps: [
      'Stand with feet shoulder-width apart, kettlebell on the floor just in front of you.',
      'Hinge at the hips to grip the handle and hike the kettlebell back between your legs.',
      'Explosively drive your hips forward to swing the kettlebell up to chest height.',
      'Let the kettlebell fall and hike it back between your legs to start the next rep.',
      'Keep your back flat and your arms relaxed throughout — power comes from the hips.'
    ],
    tips: [
      'Think "hips hinge" not "squat" — the knees bend only slightly during the hip hinge.',
      'Squeeze your glutes hard at the top of the swing to protect the lower back.'
    ],
    mistakes: [
      'Squatting down to meet the kettlebell instead of hinging at the hip.',
      'Using the arms to lift the kettlebell rather than projecting it with hip drive.'
    ]
  },

  {
    id: 'burpee',
    name: 'Burpee',
    type: 'Other',
    equipment: 'None',
    difficulty: 'Intermediate',
    primaryMuscles: ['Full body'],
    secondaryMuscles: ['Chest', 'Quads', 'Abs', 'Front shoulders'],
    image: null,
    images: [],
    description: 'The burpee combines a squat, plank, push-up and jump into one continuous movement, making it an extremely effective conditioning exercise with no equipment required.',
    steps: [
      'Stand with feet shoulder-width apart.',
      'Squat down and place your hands on the floor just outside your feet.',
      'Jump or step your feet back into a high plank position.',
      'Perform one push-up.',
      'Jump or step your feet back to your hands, then explode upward into a jump, reaching your arms overhead.'
    ],
    tips: [
      'Scale the difficulty by stepping in and out instead of jumping, or removing the push-up.',
      'Focus on a consistent pace rather than going all-out from rep one.'
    ],
    mistakes: [
      'Landing the jump with straight legs — keep a slight knee bend to absorb the impact.',
      'Sagging the hips in the plank portion of the movement.'
    ]
  },

  {
    id: 'turkish-get-up',
    name: 'Turkish Get-up',
    type: 'Other',
    equipment: 'Kettlebell or dumbbell',
    difficulty: 'Advanced',
    primaryMuscles: ['Full body'],
    secondaryMuscles: ['Front shoulders', 'Abs', 'Glutes', 'Quads'],
    image: 'images/exercises/turkish-get-up/0.jpg',
    images: [
      'images/exercises/turkish-get-up/0.jpg',
      'images/exercises/turkish-get-up/1.jpg'
    ],
    description: 'The Turkish get-up is a slow, deliberate movement that takes you from lying to standing while holding a weight overhead, training shoulder stability, core strength and total-body coordination.',
    steps: [
      'Lie on your back holding a kettlebell above your right shoulder, right knee bent, left arm out to the side.',
      'Roll onto your left elbow, then press up onto your left hand while keeping the kettlebell locked overhead.',
      'Bridge your hips up and sweep your left leg back into a kneeling position.',
      'From the kneeling position, stand up tall.',
      'Reverse every step back down to the floor under control.',
      'Complete all reps on one side before switching.'
    ],
    tips: [
      'Learn each of the six steps without weight before adding a kettlebell.',
      'Keep your eyes on the kettlebell throughout to help maintain a stable shoulder.'
    ],
    mistakes: [
      'Rushing through the steps — this is a controlled, technical movement, not a fast one.',
      'Letting the shoulder of the working arm shrug upward instead of staying packed down.'
    ]
  },

  {
    id: 'mountain-climber',
    name: 'Mountain Climber',
    type: 'Other',
    equipment: 'None',
    difficulty: 'Beginner',
    primaryMuscles: ['Abs', 'Hip flexors'],
    secondaryMuscles: ['Front shoulders', 'Chest', 'Quads'],
    image: 'images/exercises/mountain-climber/0.jpg',
    images: [
      'images/exercises/mountain-climber/0.jpg',
      'images/exercises/mountain-climber/1.jpg'
    ],
    description: 'Mountain climbers combine a plank hold with alternating knee drives, training the core and hip flexors while also elevating the heart rate for a conditioning effect.',
    steps: [
      'Start in a high plank with hands directly below your shoulders and body in a straight line.',
      'Drive your right knee toward your chest, keeping your hips level.',
      'Return your right foot to the start and immediately drive your left knee in.',
      'Alternate legs at a controlled pace for the target reps or time.'
    ],
    tips: [
      'Keep your hips down — do not let them rise as you bring each knee in.',
      'Brace your core hard throughout to prevent the lower back from sagging.'
    ],
    mistakes: [
      'Letting the hips pike up with each knee drive, which removes core demand.',
      'Looking down at the floor, which puts the neck out of alignment with the spine.'
    ]
  }

];
