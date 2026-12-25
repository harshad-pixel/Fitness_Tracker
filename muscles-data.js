// muscles-data.js
// Global muscle guide catalogue. Loaded before exercises.js.
//
// Data shape:
//   id              — unique lowercase-with-hyphens
//   name            — display name (must match EXERCISES primaryMuscles / secondaryMuscles)
//   group           — 'Chest and Shoulders' | 'Back' | 'Arms' | 'Core' | 'Legs and Glutes'
//   summary         — one-line summary shown on the card
//   function        — what the muscle does
//   everydayExample — everyday movement example
//   tips            — 2 to 3 training tips
//   recovery        — general recovery note (not medical advice)

const MUSCLES = [

  // ── Chest and Shoulders ──────────────────────────────────────

  {
    id: 'chest',
    name: 'Chest',
    group: 'Chest and Shoulders',
    summary: 'Powers horizontal pushing and brings the arms across the front of the body.',
    function: 'The pectoralis major pulls the upper arm forward and across the midline of the chest, and assists with inward arm rotation.',
    everydayExample: 'Pushing open a heavy door or pushing yourself up off the floor.',
    tips: [
      'Keep your shoulder blades gently pulled back and down so the chest does the work instead of the front shoulders.',
      'Use a mix of pressing movements (like bench press) and fly movements for balanced development.',
      'Control the lowering phase for 2 seconds to build strength and protect the shoulder joint.'
    ],
    recovery: 'Typically needs 48 to 72 hours of rest after heavy pressing before training hard again.'
  },
  {
    id: 'upper-chest',
    name: 'Upper chest',
    group: 'Chest and Shoulders',
    summary: 'Lifts the arm forward and up, filling out the area just below the collarbone.',
    function: 'The clavicular head of the pectoralis major raises the upper arm upward and inward toward the collarbone.',
    everydayExample: 'Lifting a heavy box onto a high shelf in front of you.',
    tips: [
      'Use a moderate 30 to 45 degree incline on presses; steeper angles shift work to the shoulders.',
      'Keep elbows slightly tucked at about 45 to 60 degrees rather than flared wide.',
      'Start a chest workout with an incline movement if upper chest is a priority.'
    ],
    recovery: 'Recovers alongside the main chest muscles, usually within 48 to 72 hours after hard sets.'
  },
  {
    id: 'front-shoulders',
    name: 'Front shoulders',
    group: 'Chest and Shoulders',
    summary: 'Raises the arm straight out in front of you and assists in all pressing.',
    function: 'The anterior deltoid flexes the shoulder joint, lifting the arm forward and overhead.',
    everydayExample: 'Reaching forward to place groceries into an overhead cabinet.',
    tips: [
      'Because front shoulders already work hard during chest presses, they rarely need excessive isolation volume.',
      'Keep your ribs down and core braced on overhead presses to avoid arching your lower back.',
      'Use controlled reps without swinging your torso.'
    ],
    recovery: 'Often gets indirect work on chest days, so allow 48 hours between heavy pressing sessions.'
  },
  {
    id: 'side-shoulders',
    name: 'Side shoulders',
    group: 'Chest and Shoulders',
    summary: 'Lifts the arms out to the sides and creates upper-body width.',
    function: 'The lateral deltoid abducts the arm away from the side of the body.',
    everydayExample: 'Raising your arms out to the sides to carry wide bags or balance on a narrow path.',
    tips: [
      'Use lighter weights with strict form on lateral raises rather than swinging heavy dumbbells.',
      'Lead with your elbows and stop around shoulder height to keep tension on the side deltoid.',
      'Slightly leaning forward can help line up the muscle fibers for a smoother pull.'
    ],
    recovery: 'A smaller muscle group that recovers relatively quickly, typically in 24 to 48 hours.'
  },
  {
    id: 'rear-shoulders',
    name: 'Rear shoulders',
    group: 'Chest and Shoulders',
    summary: 'Pulls the arms backward and helps keep posture upright and balanced.',
    function: 'The posterior deltoid extends the arm backward, pulls it out to the side horizontally, and externally rotates the shoulder.',
    everydayExample: 'Pulling back a heavy curtain or reaching behind you to put on a coat.',
    tips: [
      'Pair rear-delt work with pulling days to balance out all the pressing most people do.',
      'Focus on moving the upper arm back rather than squeezing the shoulder blades together too early.',
      'Higher-rep sets (12 to 20 reps) with light to moderate resistance work well.'
    ],
    recovery: 'Recovers in about 24 to 48 hours and responds well to consistent, moderate-load training.'
  },

  // ── Back ─────────────────────────────────────────────────────

  {
    id: 'lats',
    name: 'Lats',
    group: 'Back',
    summary: 'Large fan-shaped back muscles that drive vertical and horizontal pulling.',
    function: 'The latissimus dorsi pulls the upper arm down toward the hips and back behind the torso.',
    everydayExample: 'Pulling yourself up onto a ledge or starting a pull-cord lawnmower.',
    tips: [
      'Think about driving your elbows down toward your pockets rather than pulling with your hands.',
      'Allow a full stretch at the top of pulldowns and pull-ups before initiating the next rep.',
      'Include both vertical pulls (pulldowns) and horizontal rows for complete back development.'
    ],
    recovery: 'As a large muscle group, lats generally benefit from 48 to 72 hours of recovery after heavy pulling.'
  },
  {
    id: 'upper-back',
    name: 'Upper back',
    group: 'Back',
    summary: 'Draws the shoulder blades together and stabilizes the shoulders during lifts.',
    function: 'The rhomboids and middle trapezius retract and stabilize the shoulder blades against the ribcage.',
    everydayExample: 'Pulling a heavy drawer open or rowing a boat.',
    tips: [
      'Pause briefly at the peak of each row to feel the shoulder blades come together.',
      'Keep your neck relaxed and avoid shrugging your shoulders up toward your ears.',
      'Use a variety of grip widths on rows to target different angles of the upper back.'
    ],
    recovery: 'Typically recovers within 48 hours, though heavy deadlifts and rows can add extra fatigue.'
  },
  {
    id: 'lower-back',
    name: 'Lower back',
    group: 'Back',
    summary: 'Supports the spine and helps hinge and straighten the torso under load.',
    function: 'The erector spinae muscles extend and stabilize the spine during bending, lifting, and standing.',
    everydayExample: 'Standing up straight after picking up a laundry basket from the floor.',
    tips: [
      'Brace your core before every hinge or squat so the spine stays neutral rather than rounding.',
      'Increase weights gradually on hinges like Romanian deadlifts so your lower back adapts safely.',
      'Balance heavy lower-back work with core stability exercises like planks.'
    ],
    recovery: 'Can accumulate fatigue slowly from squats and hinges; allow 48 to 72 hours after heavy sessions.'
  },
  {
    id: 'traps',
    name: 'Traps',
    group: 'Back',
    summary: 'Elevates, rotates, and retracts the shoulder blades while supporting heavy carries.',
    function: 'The trapezius spans the neck and mid-back to lift, pull back, and rotate the shoulder blades.',
    everydayExample: 'Carrying heavy grocery bags at your sides or shrugging your shoulders.',
    tips: [
      'Pause at the top of shrugs for a full second instead of bouncing the weight.',
      'Heavy carries and rows already challenge the traps, so a few focused sets are usually enough.',
      'Keep your head neutral and looking forward rather than jutting your chin out.'
    ],
    recovery: 'Recovers in 48 hours, though soreness can linger longer after heavy carries or deadlifts.'
  },

  // ── Arms ─────────────────────────────────────────────────────

  {
    id: 'biceps',
    name: 'Biceps',
    group: 'Arms',
    summary: 'Bends the elbow and rotates the forearm palm-up during pulling and lifting.',
    function: 'The biceps brachii flexes the elbow, supinates the forearm, and assists in raising the shoulder forward.',
    everydayExample: 'Curling a heavy bag of groceries up onto your forearm.',
    tips: [
      'Keep your upper arms pinned near your sides so your shoulders do not swing the weight up.',
      'Lower the weight all the way down with control to train the full range of motion.',
      'Vary your grip (palms up, neutral hammer grip) to train the arm evenly.'
    ],
    recovery: 'Recovers relatively fast, usually in 24 to 48 hours, depending on total pulling volume.'
  },
  {
    id: 'triceps',
    name: 'Triceps',
    group: 'Arms',
    summary: 'Straightens the elbow and makes up roughly two-thirds of upper-arm size.',
    function: 'The triceps brachii extends the elbow joint and assists in pulling the upper arm back.',
    everydayExample: 'Pushing yourself up from the arms of a chair or throwing a ball.',
    tips: [
      'Include both pushdowns and overhead extensions to challenge all three heads of the triceps.',
      'Keep your elbows pointed in a steady direction rather than letting them flare wide.',
      'Lock out gently with control rather than snapping the elbow joint.'
    ],
    recovery: 'Gets plenty of work during chest and shoulder presses, so allow 48 hours between heavy push days.'
  },
  {
    id: 'forearms',
    name: 'Forearms',
    group: 'Arms',
    summary: 'Controls grip strength and wrist movement across nearly every upper-body lift.',
    function: 'The forearm flexors and extensors grip objects, flex and extend the wrist, and rotate the hand.',
    everydayExample: 'Opening a tight jar lid or holding onto a heavy suitcase.',
    tips: [
      'Train grip naturally with heavy rows, pull-ups, and farmer carries before adding extra wrist curls.',
      'Use straps only on your heaviest sets if your grip gives out before your back or legs.',
      'Stretch your wrists gently if your forearms feel tight after pulling sessions.'
    ],
    recovery: 'Used in almost every session, so forearms adapt well to frequent work within 24 to 48 hours.'
  },

  // ── Core ─────────────────────────────────────────────────────

  {
    id: 'abs',
    name: 'Abs',
    group: 'Core',
    summary: 'Flexes the trunk and braces the torso to protect the spine during movement.',
    function: 'The rectus abdominis draws the ribcage toward the pelvis and helps stabilize the torso against arching.',
    everydayExample: 'Sitting up out of bed or bracing your stomach before lifting something heavy.',
    tips: [
      'Exhale as you crunch or brace to engage the abdominal wall more effectively.',
      'Combine anti-extension holds (like planks) with controlled flexion exercises.',
      'Focus on curling the ribcage toward the pelvis rather than pulling on your neck.'
    ],
    recovery: 'Recovers quickly, typically in 24 to 48 hours, and works best with 2 to 4 focused sessions per week.'
  },
  {
    id: 'obliques',
    name: 'Obliques',
    group: 'Core',
    summary: 'Rotates the torso, bends the waist sideways, and resists unwanted twisting.',
    function: 'The internal and external obliques rotate the trunk, side-bend the spine, and stabilize against rotation.',
    everydayExample: 'Twisting to look behind you while backing up a car or carrying one heavy bag.',
    tips: [
      'Include anti-rotation drills (like single-arm carries or Pallof presses) alongside controlled twists.',
      'Move smoothly through rotations without yanking with your arms or momentum.',
      'Keep your hips square when training torso rotation so the waist does the work.'
    ],
    recovery: 'Usually ready again within 24 to 48 hours unless trained with very high volume.'
  },
  {
    id: 'hip-flexors',
    name: 'Hip flexors',
    group: 'Core',
    summary: 'Lifts the knee toward the chest and connects the lower spine to the thigh.',
    function: 'The iliopsoas and rectus femoris flex the hip joint, bringing the thigh upward toward the torso.',
    everydayExample: 'Stepping up onto a high stair or lifting your knee to put on a sock.',
    tips: [
      'Strengthen hip flexors through controlled knee raises rather than rushing leg-raise reps.',
      'If they feel tight from sitting all day, pair light strengthening with gentle hip-opening stretches.',
      'Keep your lower back pressed flat during floor leg raises to avoid over-arching.'
    ],
    recovery: 'Typically recovers in 24 to 48 hours; avoid overdoing high-rep leg raises if they feel tight.'
  },

  // ── Legs and Glutes ──────────────────────────────────────────

  {
    id: 'quads',
    name: 'Quads',
    group: 'Legs and Glutes',
    summary: 'Straightens the knee and powers squatting, lunging, and climbing.',
    function: 'The quadriceps extend the knee joint and help stabilize the kneecap during weight-bearing movement.',
    everydayExample: 'Standing up from a low chair or walking up a flight of stairs.',
    tips: [
      'Control the descent on squats and lunges and push evenly through your whole foot.',
      'Allow your knees to track naturally in line with your toes.',
      'Use a full comfortable depth to get the most out of every rep.'
    ],
    recovery: 'A large, demanding muscle group that usually needs 48 to 72 hours after hard leg training.'
  },
  {
    id: 'hamstrings',
    name: 'Hamstrings',
    group: 'Legs and Glutes',
    summary: 'Bends the knee and extends the hip during hinges, running, and jumping.',
    function: 'The hamstrings flex the knee joint and extend the hip backward when the torso hinges.',
    everydayExample: 'Bending at the hips to pick up something off the ground or slowing down from a jog.',
    tips: [
      'Train both hip hinges (like Romanian deadlifts) and knee curls (like leg curls) for complete coverage.',
      'Push your hips back slowly during hinges until you feel a clear stretch in the back of the thighs.',
      'Avoid rounding your lower back to reach lower; stop when your hips stop moving back.'
    ],
    recovery: 'Eccentric hinge exercises can cause noticeable soreness; allow 48 to 72 hours to recover.'
  },
  {
    id: 'glutes',
    name: 'Glutes',
    group: 'Legs and Glutes',
    summary: 'Drives hip extension, stabilizes the pelvis, and powers lower-body strength.',
    function: 'The gluteus maximus, medius, and minimus extend the hip, rotate the thigh outward, and level the pelvis.',
    everydayExample: 'Climbing stairs, sprinting, or standing up from a deep squat.',
    tips: [
      'Squeeze your glutes at the top of hinges, squats, and bridges without hyperextending your lower back.',
      'Single-leg exercises like lunges challenge pelvic stability and glute medius strength.',
      'Push through your heels and mid-foot to feel the glutes engage.'
    ],
    recovery: 'Large and resilient, typically needing 48 to 72 hours after heavy lower-body sessions.'
  },
  {
    id: 'calves',
    name: 'Calves',
    group: 'Legs and Glutes',
    summary: 'Points the foot downward and propels walking, running, and jumping.',
    function: 'The gastrocnemius and soleus plantarflex the ankle, lifting the heel off the ground.',
    everydayExample: 'Standing on your tiptoes to reach a high shelf or pushing off the ground when walking.',
    tips: [
      'Pause for 1 to 2 seconds at the bottom stretch of each calf raise instead of bouncing.',
      'Rise all the way up onto the balls of your feet and hold briefly at the top.',
      'Include both straight-knee and bent-knee calf raises if equipment allows.'
    ],
    recovery: 'Used constantly in daily walking, so calves generally recover within 24 to 48 hours.'
  }

];
