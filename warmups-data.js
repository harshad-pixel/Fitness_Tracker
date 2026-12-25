// warmups-data.js
// Global warm-up and stretching routines catalogue. Loaded before exercises.js.
//
// Data shape:
//   id          — unique lowercase-with-hyphens
//   name        — display name
//   when        — 'Before workout' | 'After workout'
//   durationMin — number (minutes)
//   summary     — one-line summary shown on the card
//   purpose     — short explanation of why to use this routine
//   steps       — 5 to 8 objects: { name, detail, cue }
//   tips        — 2 to 3 helpful tips

const WARMUPS = [

  // ── Before workout (3 warm-ups) ──────────────────────────────

  {
    id: 'full-body-warmup',
    name: 'Full Body Warm-up',
    when: 'Before workout',
    durationMin: 6,
    summary: 'Raises heart rate and loosens major joints before any full-body session.',
    purpose: 'Prepares your cardiovascular system, hips, spine, and shoulders for compound lifts with smooth dynamic movement.',
    steps: [
      {
        name: 'Marching in place or light jumping jacks',
        detail: '60 seconds',
        cue: 'Keep a steady, comfortable pace to gently raise body temperature.'
      },
      {
        name: 'Arm circles (forward and backward)',
        detail: '10 each direction',
        cue: 'Start with small circles and gradually widen them while keeping ribs down.'
      },
      {
        name: 'Torso twists',
        detail: '10 each side',
        cue: 'Rotate smoothly through the upper back and let your arms swing naturally.'
      },
      {
        name: 'Bodyweight squats',
        detail: '10 reps',
        cue: 'Lower with control and push your knees out in line with your toes.'
      },
      {
        name: 'Alternating reverse lunges',
        detail: '6 each leg',
        cue: 'Step back softly and keep your torso upright.'
      },
      {
        name: 'Inchworm walkouts',
        detail: '5 reps',
        cue: 'Hinge at the hips, walk hands out to a plank, then walk back slowly.'
      }
    ],
    tips: [
      'Move at a controlled pace — a warm-up should energize you, not tire you out.',
      'Follow this with 1 or 2 light warm-up sets of your first main exercise.'
    ]
  },

  {
    id: 'upper-body-warmup',
    name: 'Upper Body Warm-up',
    when: 'Before workout',
    durationMin: 5,
    summary: 'Warms up the shoulders, upper back, and elbows before pressing or pulling.',
    purpose: 'Improves shoulder blade mobility and blood flow to the rotator cuff, chest, and lats before upper-body training.',
    steps: [
      {
        name: 'Arm swings across chest',
        detail: '12 reps',
        cue: 'Alternate which arm crosses on top and open the chest gently on the swing back.'
      },
      {
        name: 'Shoulder circles',
        detail: '10 forward, 10 backward',
        cue: 'Move through full circles without tensing your neck.'
      },
      {
        name: 'Band pull-aparts or wall slides',
        detail: '12 reps',
        cue: 'Squeeze your shoulder blades together without shrugging up.'
      },
      {
        name: 'Cat-cow thoracic flow',
        detail: '8 slow reps',
        cue: 'Round and arch your upper back smoothly with steady breathing.'
      },
      {
        name: 'Incline or knee push-ups',
        detail: '8 reps',
        cue: 'Keep elbows at about 45 degrees to wake up your chest and triceps.'
      }
    ],
    tips: [
      'Keep movements crisp and pain-free; never force a shoulder into a pinching range.',
      'Spend an extra 30 seconds on band pull-aparts if you sit at a desk all day.'
    ]
  },

  {
    id: 'lower-body-warmup',
    name: 'Lower Body Warm-up',
    when: 'Before workout',
    durationMin: 6,
    summary: 'Opens the hips, wakes up the glutes, and prepares knees and ankles for leg day.',
    purpose: 'Increases hip and ankle range of motion and activates glutes and hamstrings before squats, hinges, or lunges.',
    steps: [
      {
        name: 'Leg swings (front to back)',
        detail: '10 each leg',
        cue: 'Hold a wall or rack for balance and swing smoothly without arching your back.'
      },
      {
        name: 'Leg swings (side to side)',
        detail: '10 each leg',
        cue: 'Keep your torso tall and let the leg move comfortably across your body.'
      },
      {
        name: 'Glute bridges',
        detail: '12 reps',
        cue: 'Drive through your heels and pause for a second at the top.'
      },
      {
        name: 'World’s greatest stretch',
        detail: '5 each side',
        cue: 'Step into a deep lunge, place your inside hand down, and rotate your chest toward the front knee.'
      },
      {
        name: 'Bodyweight squats with pause',
        detail: '8 reps',
        cue: 'Pause for 2 seconds at the bottom to open your hips and ankles.'
      },
      {
        name: 'Calf raises',
        detail: '12 reps',
        cue: 'Lower heels slowly to warm up the ankles and Achilles tendon.'
      }
    ],
    tips: [
      'If your ankles feel stiff, rock gently forward over your toes during the squat pause.',
      'Use light empty-bar or bodyweight sets before loading heavy squats or deadlifts.'
    ]
  },

  // ── After workout (5 stretches / cool-downs) ─────────────────

  {
    id: 'chest-and-shoulder-stretch',
    name: 'Chest and Shoulder Stretch',
    when: 'After workout',
    durationMin: 5,
    summary: 'Releases tightness across the pectorals and front shoulders after pressing.',
    purpose: 'Helps restore comfortable shoulder posture and ease tension built up during bench presses, push-ups, and overhead work.',
    steps: [
      {
        name: 'Doorway chest stretch (left side)',
        detail: 'Hold 25 seconds',
        cue: 'Place your forearm on a doorframe at shoulder height and lean gently forward.'
      },
      {
        name: 'Doorway chest stretch (right side)',
        detail: 'Hold 25 seconds',
        cue: 'Keep your core lightly braced so your lower back does not arch.'
      },
      {
        name: 'Cross-body shoulder stretch (each arm)',
        detail: 'Hold 25 seconds each',
        cue: 'Draw one arm across your chest and keep that shoulder relaxed down.'
      },
      {
        name: 'Behind-the-back chest opener',
        detail: 'Hold 25 seconds',
        cue: 'Clasp hands lightly behind your hips and draw your shoulder blades together.'
      },
      {
        name: 'Overhead tricep and shoulder reach (each side)',
        detail: 'Hold 20 seconds each',
        cue: 'Reach one hand down between your shoulder blades and gently guide the elbow.'
      }
    ],
    tips: [
      'Breathe slowly in through your nose and out through your mouth to help muscles relax.',
      'Aim for a mild, comfortable pull — never force the shoulder joint.'
    ]
  },

  {
    id: 'back-and-lats-stretch',
    name: 'Back and Lats Stretch',
    when: 'After workout',
    durationMin: 5,
    summary: 'Lengthens the lats, upper back, and mid-spine after rowing and pulldowns.',
    purpose: 'Relieves stiffness through the sides of the torso and between the shoulder blades after pulling sessions.',
    steps: [
      {
        name: 'Child’s pose with forward reach',
        detail: 'Hold 30 seconds',
        cue: 'Sit your hips back toward your heels and walk your fingertips forward.'
      },
      {
        name: 'Child’s pose side reach (left)',
        detail: 'Hold 25 seconds',
        cue: 'Walk both hands to the left to feel a gentle stretch down your right lat.'
      },
      {
        name: 'Child’s pose side reach (right)',
        detail: 'Hold 25 seconds',
        cue: 'Walk both hands to the right and breathe into your left ribcage.'
      },
      {
        name: 'Supported lat hang or rack stretch',
        detail: 'Hold 25 seconds',
        cue: 'Hold a sturdy upright at waist height, step back, and let your chest sink gently.'
      },
      {
        name: 'Seated upper-back hug stretch',
        detail: 'Hold 25 seconds',
        cue: 'Wrap your arms around yourself and round your upper back slightly.'
      }
    ],
    tips: [
      'Take deep breaths into your ribcage during side-reach stretches to increase the release.',
      'Keep your neck relaxed and let your head rest comfortably.'
    ]
  },

  {
    id: 'arms-stretch',
    name: 'Arms Stretch',
    when: 'After workout',
    durationMin: 4,
    summary: 'Eases tightness in the biceps, triceps, and forearms after arm or pull days.',
    purpose: 'Reduces post-workout stiffness around the elbows and wrists after curls, pushdowns, and heavy gripping.',
    steps: [
      {
        name: 'Overhead tricep stretch (left)',
        detail: 'Hold 25 seconds',
        cue: 'Keep your ribs down and gently guide the elbow back with your opposite hand.'
      },
      {
        name: 'Overhead tricep stretch (right)',
        detail: 'Hold 25 seconds',
        cue: 'Avoid pushing your head forward; keep your neck neutral.'
      },
      {
        name: 'Wall bicep stretch (each side)',
        detail: 'Hold 25 seconds each',
        cue: 'Place your palm flat on a wall behind you at shoulder height and turn gently away.'
      },
      {
        name: 'Forearm flexor stretch (each arm)',
        detail: 'Hold 20 seconds each',
        cue: 'Extend one arm forward palm-up and gently draw fingers down with the other hand.'
      },
      {
        name: 'Forearm extensor stretch (each arm)',
        detail: 'Hold 20 seconds each',
        cue: 'Extend one arm palm-down and lightly press the back of the hand toward you.'
      }
    ],
    tips: [
      'Keep wrist stretches gentle — forearms are small muscles and respond best to light pressure.',
      'Shake out your hands between holds to stay relaxed.'
    ]
  },

  {
    id: 'legs-and-hips-stretch',
    name: 'Legs and Hips Stretch',
    when: 'After workout',
    durationMin: 7,
    summary: 'Targets quads, hamstrings, glutes, hip flexors, and calves after leg day.',
    purpose: 'Helps lower-body muscles unwind after heavy squats, hinges, and lunges while supporting hip and ankle mobility.',
    steps: [
      {
        name: 'Half-kneeling hip flexor stretch (each side)',
        detail: 'Hold 30 seconds each',
        cue: 'Tuck your pelvis slightly under and shift forward just until you feel the front hip.'
      },
      {
        name: 'Standing or lying quad stretch (each side)',
        detail: 'Hold 25 seconds each',
        cue: 'Bring your heel toward your glute while keeping your knees close together.'
      },
      {
        name: 'Seated or standing hamstring stretch (each side)',
        detail: 'Hold 30 seconds each',
        cue: 'Hinge forward from the hips with a flat back rather than rounding your spine.'
      },
      {
        name: 'Figure-four glute stretch (each side)',
        detail: 'Hold 30 seconds each',
        cue: 'Cross one ankle over the opposite knee and gently draw the supporting thigh in.'
      },
      {
        name: 'Wall calf stretch (each side)',
        detail: 'Hold 25 seconds each',
        cue: 'Press your back heel into the floor with your back leg straight.'
      }
    ],
    tips: [
      'Do not bounce at the end range of a stretch; settle in smoothly and breathe.',
      'Use a towel or strap around your foot if reaching your toes feels strained.'
    ]
  },

  {
    id: 'core-and-lower-back-cooldown',
    name: 'Core and Lower Back Cool-down',
    when: 'After workout',
    durationMin: 5,
    summary: 'Gently decompresses the lower back and relaxes the abs and obliques.',
    purpose: 'Brings your breathing down and eases tension in the trunk and lower spine after core work or heavy compound lifts.',
    steps: [
      {
        name: 'Cobra or sphinx pose',
        detail: 'Hold 25 seconds',
        cue: 'Prop onto your forearms, lift your chest lightly, and keep your glutes relaxed.'
      },
      {
        name: 'Child’s pose',
        detail: 'Hold 30 seconds',
        cue: 'Let your lower back round softly and breathe into your belly.'
      },
      {
        name: 'Supine knee-to-chest hug',
        detail: 'Hold 25 seconds',
        cue: 'Lie on your back and draw both knees gently toward your chest.'
      },
      {
        name: 'Supine spinal twist (left)',
        detail: 'Hold 25 seconds',
        cue: 'Drop both bent knees to the left while keeping both shoulders resting on the floor.'
      },
      {
        name: 'Supine spinal twist (right)',
        detail: 'Hold 25 seconds',
        cue: 'Drop knees to the right and take three slow, deep breaths.'
      }
    ],
    tips: [
      'Keep spinal twists gentle and supported by the floor.',
      'Focus on slow exhales to help your nervous system shift into recovery mode.'
    ]
  }

];
