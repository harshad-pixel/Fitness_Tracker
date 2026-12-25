// plans-data.js
// Global training plan catalogue. Loaded before exercises.js.
//
// Data shape:
//   id          — unique lowercase-with-hyphens
//   name        — display name
//   summary     — 1-2 sentences shown on the card and modal
//   daysPerWeek — number
//   level       — 'Beginner' | 'Intermediate' | 'Advanced'
//   goal        — e.g. 'Muscle gain', 'Strength', 'General fitness'
//   bestFor     — short phrase describing the ideal user
//   color       — CSS gradient string used as the card header background
//   pros        — array of 3 strings
//   cons        — array of 2-3 strings
//   week        — array of 7 objects, Mon–Sun:
//                 { day, focus, exercises: [ { name, sets, reps } ] }
//                 Rest days have focus:"Rest" and exercises:[]

const PLANS = [

  // ── 1. Push Pull Legs – 6 day ────────────────────────────────
  {
    id: 'ppl-6day',
    name: 'Push Pull Legs (6 days)',
    summary: 'Train six days a week by grouping muscles into push, pull and leg sessions, hitting each group twice per week for maximum frequency and volume.',
    daysPerWeek: 6,
    level: 'Intermediate',
    goal: 'Muscle gain',
    bestFor: 'Gym-goers who can train 6 days and want balanced upper/lower development',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    pros: [
      'Each muscle group trained twice per week — optimal frequency for hypertrophy.',
      'Clear session focus makes programming and progression straightforward.',
      'Balanced volume across push, pull and legs prevents common imbalances.'
    ],
    cons: [
      'Six days demands high recovery capacity — insufficient sleep or nutrition will stall progress.',
      'Little flexibility; missing a day breaks the two-day-per-muscle-group rhythm.'
    ],
    week: [
      {
        day: 'Mon', focus: 'Push',
        exercises: [
          { name: 'Barbell Bench Press',       sets: 4, reps: '6-8'   },
          { name: 'Incline Dumbbell Press',     sets: 3, reps: '8-12'  },
          { name: 'Barbell Overhead Press',     sets: 3, reps: '8-10'  },
          { name: 'Dumbbell Lateral Raise',     sets: 3, reps: '12-15' },
          { name: 'Tricep Pushdown',            sets: 3, reps: '12-15' },
          { name: 'Skull Crusher',              sets: 3, reps: '10-12' }
        ]
      },
      {
        day: 'Tue', focus: 'Pull',
        exercises: [
          { name: 'Pull-up',                    sets: 4, reps: '6-8'   },
          { name: 'Barbell Bent-over Row',      sets: 4, reps: '6-8'   },
          { name: 'Seated Cable Row',           sets: 3, reps: '10-12' },
          { name: 'Lat Pulldown',               sets: 3, reps: '10-12' },
          { name: 'Face Pull',                  sets: 3, reps: '15'    },
          { name: 'Barbell Curl',               sets: 3, reps: '10-12' }
        ]
      },
      {
        day: 'Wed', focus: 'Legs',
        exercises: [
          { name: 'Barbell Back Squat',         sets: 4, reps: '6-8'   },
          { name: 'Romanian Deadlift',          sets: 3, reps: '8-10'  },
          { name: 'Leg Press',                  sets: 3, reps: '10-12' },
          { name: 'Walking Lunge',              sets: 3, reps: '12 each'},
          { name: 'Lying Leg Curl',             sets: 3, reps: '12-15' }
        ]
      },
      {
        day: 'Thu', focus: 'Push',
        exercises: [
          { name: 'Incline Dumbbell Press',     sets: 4, reps: '8-12'  },
          { name: 'Cable Fly',                  sets: 3, reps: '12-15' },
          { name: 'Arnold Press',               sets: 3, reps: '10-12' },
          { name: 'Dumbbell Lateral Raise',     sets: 3, reps: '15'    },
          { name: 'Tricep Pushdown',            sets: 3, reps: '15'    },
          { name: 'Dumbbell Pullover',          sets: 3, reps: '12'    }
        ]
      },
      {
        day: 'Fri', focus: 'Pull',
        exercises: [
          { name: 'Lat Pulldown',               sets: 4, reps: '8-10'  },
          { name: 'Single-arm Dumbbell Row',    sets: 3, reps: '10-12' },
          { name: 'Seated Cable Row',           sets: 3, reps: '12'    },
          { name: 'Face Pull',                  sets: 3, reps: '15'    },
          { name: 'Hammer Curl',                sets: 3, reps: '12-15' },
          { name: 'Concentration Curl',         sets: 3, reps: '12-15' }
        ]
      },
      {
        day: 'Sat', focus: 'Legs',
        exercises: [
          { name: 'Romanian Deadlift',          sets: 4, reps: '8-10'  },
          { name: 'Leg Press',                  sets: 4, reps: '10-12' },
          { name: 'Walking Lunge',              sets: 3, reps: '12 each'},
          { name: 'Lying Leg Curl',             sets: 3, reps: '12-15' },
          { name: 'Plank',                      sets: 3, reps: '45 sec' }
        ]
      },
      {
        day: 'Sun', focus: 'Rest', exercises: []
      }
    ]
  },

  // ── 2. Bro Split – 5 day ─────────────────────────────────────
  {
    id: 'bro-split-5day',
    name: 'Bro Split (5 days)',
    summary: 'Dedicate each day to a single muscle group — Chest, Back, Shoulders, Arms, Legs — for maximum volume and focus per session.',
    daysPerWeek: 5,
    level: 'Intermediate',
    goal: 'Muscle gain',
    bestFor: 'Lifters who enjoy high-volume single-muscle sessions and have 5 days available',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    pros: [
      'High per-session volume per muscle group allows thorough development.',
      'Simple to follow — one muscle group per day, no overlap to manage.',
      'Easy to add or remove exercises without disrupting other days.'
    ],
    cons: [
      'Each muscle is only trained once per week — lower frequency than the research-backed optimal.',
      'Missing a single session means that muscle group misses its weekly work entirely.',
      'Arm day can feel redundant if chest and back days already provide significant indirect stimulus.'
    ],
    week: [
      {
        day: 'Mon', focus: 'Chest',
        exercises: [
          { name: 'Barbell Bench Press',        sets: 4, reps: '6-10'  },
          { name: 'Incline Dumbbell Press',     sets: 4, reps: '8-12'  },
          { name: 'Cable Fly',                  sets: 3, reps: '12-15' },
          { name: 'Dumbbell Pullover',          sets: 3, reps: '12-15' },
          { name: 'Push-up',                    sets: 3, reps: '15-20' }
        ]
      },
      {
        day: 'Tue', focus: 'Back',
        exercises: [
          { name: 'Pull-up',                    sets: 4, reps: '6-8'   },
          { name: 'Barbell Bent-over Row',      sets: 4, reps: '6-10'  },
          { name: 'Lat Pulldown',               sets: 3, reps: '10-12' },
          { name: 'Seated Cable Row',           sets: 3, reps: '10-12' },
          { name: 'Single-arm Dumbbell Row',    sets: 3, reps: '12 each'},
          { name: 'Face Pull',                  sets: 3, reps: '15'    }
        ]
      },
      {
        day: 'Wed', focus: 'Rest', exercises: []
      },
      {
        day: 'Thu', focus: 'Shoulders',
        exercises: [
          { name: 'Barbell Overhead Press',     sets: 4, reps: '6-10'  },
          { name: 'Arnold Press',               sets: 3, reps: '10-12' },
          { name: 'Dumbbell Lateral Raise',     sets: 4, reps: '12-15' },
          { name: 'Upright Row',                sets: 3, reps: '10-12' },
          { name: 'Face Pull',                  sets: 3, reps: '15'    }
        ]
      },
      {
        day: 'Fri', focus: 'Arms',
        exercises: [
          { name: 'Barbell Curl',               sets: 4, reps: '8-12'  },
          { name: 'Hammer Curl',                sets: 3, reps: '10-12' },
          { name: 'Concentration Curl',         sets: 3, reps: '12-15' },
          { name: 'Skull Crusher',              sets: 4, reps: '8-12'  },
          { name: 'Tricep Pushdown',            sets: 3, reps: '12-15' }
        ]
      },
      {
        day: 'Sat', focus: 'Legs',
        exercises: [
          { name: 'Barbell Back Squat',         sets: 4, reps: '6-10'  },
          { name: 'Romanian Deadlift',          sets: 4, reps: '8-10'  },
          { name: 'Leg Press',                  sets: 3, reps: '10-12' },
          { name: 'Walking Lunge',              sets: 3, reps: '12 each'},
          { name: 'Lying Leg Curl',             sets: 3, reps: '12-15' },
          { name: 'Plank',                      sets: 3, reps: '45 sec' }
        ]
      },
      {
        day: 'Sun', focus: 'Rest', exercises: []
      }
    ]
  },

  // ── 3. Upper / Lower – 4 day ─────────────────────────────────
  {
    id: 'upper-lower-4day',
    name: 'Upper / Lower (4 days)',
    summary: 'Alternate upper-body and lower-body days four times per week, hitting each muscle group twice with built-in recovery days between sessions.',
    daysPerWeek: 4,
    level: 'Intermediate',
    goal: 'Strength and muscle gain',
    bestFor: 'Lifters who want a structured two-frequency program with manageable session length',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    pros: [
      'Two-per-week frequency for every muscle group balances volume and recovery well.',
      'Four days per week is sustainable long-term for most people with busy schedules.',
      'Natural pairing of upper and lower allows one half to recover while the other trains.'
    ],
    cons: [
      'Upper-body sessions can run long if not managed, as many muscles share the day.',
      'Less flexibility in exercise choice compared to body-part splits.'
    ],
    week: [
      {
        day: 'Mon', focus: 'Upper (strength)',
        exercises: [
          { name: 'Barbell Bench Press',        sets: 4, reps: '5-8'   },
          { name: 'Barbell Bent-over Row',      sets: 4, reps: '5-8'   },
          { name: 'Barbell Overhead Press',     sets: 3, reps: '6-8'   },
          { name: 'Pull-up',                    sets: 3, reps: '6-8'   },
          { name: 'Skull Crusher',              sets: 3, reps: '8-10'  },
          { name: 'Barbell Curl',               sets: 3, reps: '8-10'  }
        ]
      },
      {
        day: 'Tue', focus: 'Lower (strength)',
        exercises: [
          { name: 'Barbell Back Squat',         sets: 4, reps: '5-8'   },
          { name: 'Romanian Deadlift',          sets: 4, reps: '6-8'   },
          { name: 'Leg Press',                  sets: 3, reps: '8-10'  },
          { name: 'Lying Leg Curl',             sets: 3, reps: '10-12' },
          { name: 'Plank',                      sets: 3, reps: '45 sec' }
        ]
      },
      {
        day: 'Wed', focus: 'Rest', exercises: []
      },
      {
        day: 'Thu', focus: 'Upper (hypertrophy)',
        exercises: [
          { name: 'Incline Dumbbell Press',     sets: 4, reps: '10-12' },
          { name: 'Lat Pulldown',               sets: 4, reps: '10-12' },
          { name: 'Arnold Press',               sets: 3, reps: '10-12' },
          { name: 'Seated Cable Row',           sets: 3, reps: '12'    },
          { name: 'Tricep Pushdown',            sets: 3, reps: '12-15' },
          { name: 'Hammer Curl',                sets: 3, reps: '12-15' },
          { name: 'Face Pull',                  sets: 3, reps: '15'    }
        ]
      },
      {
        day: 'Fri', focus: 'Lower (hypertrophy)',
        exercises: [
          { name: 'Romanian Deadlift',          sets: 4, reps: '10-12' },
          { name: 'Leg Press',                  sets: 4, reps: '12-15' },
          { name: 'Walking Lunge',              sets: 3, reps: '12 each'},
          { name: 'Lying Leg Curl',             sets: 3, reps: '12-15' },
          { name: 'Russian Twist',              sets: 3, reps: '20'    }
        ]
      },
      {
        day: 'Sat', focus: 'Rest', exercises: []
      },
      {
        day: 'Sun', focus: 'Rest', exercises: []
      }
    ]
  },

  // ── 4. Full Body – 3 day ─────────────────────────────────────
  {
    id: 'full-body-3day',
    name: 'Full Body (3 days)',
    summary: 'Train your entire body in every session, three times per week, for high muscle-group frequency with generous recovery time between workouts.',
    daysPerWeek: 3,
    level: 'Beginner',
    goal: 'General fitness',
    bestFor: 'Beginners and lifters with limited training days who want efficient whole-body stimulus',
    color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    pros: [
      'Every muscle trained three times per week — excellent frequency for beginners and intermediates.',
      'Short sessions fit easily into a busy schedule with four full rest days.',
      'Missed sessions matter less because the next full-body workout picks up the slack.'
    ],
    cons: [
      'Per-session volume per muscle group is limited, which can restrict hypertrophy at advanced levels.',
      'Managing fatigue across all muscle groups in one session requires careful exercise selection.'
    ],
    week: [
      {
        day: 'Mon', focus: 'Full Body A',
        exercises: [
          { name: 'Barbell Back Squat',         sets: 3, reps: '8-10'  },
          { name: 'Barbell Bench Press',        sets: 3, reps: '8-10'  },
          { name: 'Barbell Bent-over Row',      sets: 3, reps: '8-10'  },
          { name: 'Barbell Overhead Press',     sets: 3, reps: '10-12' },
          { name: 'Plank',                      sets: 3, reps: '30 sec' }
        ]
      },
      {
        day: 'Tue', focus: 'Rest', exercises: []
      },
      {
        day: 'Wed', focus: 'Full Body B',
        exercises: [
          { name: 'Romanian Deadlift',          sets: 3, reps: '8-10'  },
          { name: 'Incline Dumbbell Press',     sets: 3, reps: '10-12' },
          { name: 'Lat Pulldown',               sets: 3, reps: '10-12' },
          { name: 'Dumbbell Lateral Raise',     sets: 3, reps: '12-15' },
          { name: 'Hanging Leg Raise',          sets: 3, reps: '12'    }
        ]
      },
      {
        day: 'Thu', focus: 'Rest', exercises: []
      },
      {
        day: 'Fri', focus: 'Full Body C',
        exercises: [
          { name: 'Leg Press',                  sets: 3, reps: '10-12' },
          { name: 'Cable Fly',                  sets: 3, reps: '12-15' },
          { name: 'Seated Cable Row',           sets: 3, reps: '10-12' },
          { name: 'Arnold Press',               sets: 3, reps: '10-12' },
          { name: 'Barbell Curl',               sets: 3, reps: '10-12' },
          { name: 'Tricep Pushdown',            sets: 3, reps: '12-15' }
        ]
      },
      {
        day: 'Sat', focus: 'Rest', exercises: []
      },
      {
        day: 'Sun', focus: 'Rest', exercises: []
      }
    ]
  },

  // ── 5. Arnold Split – 6 day ──────────────────────────────────
  {
    id: 'arnold-split-6day',
    name: 'Arnold Split (6 days)',
    summary: 'Train chest with back, shoulders with arms, and legs on alternating days — the split made famous by Arnold Schwarzenegger that pairs antagonist muscles for massive pump and volume.',
    daysPerWeek: 6,
    level: 'Advanced',
    goal: 'Muscle gain',
    bestFor: 'Advanced lifters with high recovery capacity looking for a high-volume classic bodybuilding program',
    color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    pros: [
      'Pairing chest with back and shoulders with arms allows one to rest while the other works.',
      'High weekly volume and twice-per-week frequency drives significant hypertrophy.',
      'Classic program with a proven track record across decades of competitive bodybuilding.'
    ],
    cons: [
      'Six days per week is demanding and requires excellent sleep, nutrition and stress management.',
      'Very high volume per session — sessions can easily exceed 90 minutes without strict discipline.',
      'Not suitable for beginners; the volume will cause excessive fatigue without an adequate training base.'
    ],
    week: [
      {
        day: 'Mon', focus: 'Chest and Back',
        exercises: [
          { name: 'Barbell Bench Press',        sets: 4, reps: '8-10'  },
          { name: 'Barbell Bent-over Row',      sets: 4, reps: '8-10'  },
          { name: 'Incline Dumbbell Press',     sets: 3, reps: '10-12' },
          { name: 'Pull-up',                    sets: 3, reps: '8-10'  },
          { name: 'Cable Fly',                  sets: 3, reps: '12-15' },
          { name: 'Seated Cable Row',           sets: 3, reps: '12'    }
        ]
      },
      {
        day: 'Tue', focus: 'Shoulders and Arms',
        exercises: [
          { name: 'Barbell Overhead Press',     sets: 4, reps: '8-10'  },
          { name: 'Barbell Curl',               sets: 3, reps: '8-12'  },
          { name: 'Skull Crusher',              sets: 3, reps: '8-12'  },
          { name: 'Dumbbell Lateral Raise',     sets: 3, reps: '12-15' },
          { name: 'Hammer Curl',                sets: 3, reps: '12'    },
          { name: 'Tricep Pushdown',            sets: 3, reps: '12-15' }
        ]
      },
      {
        day: 'Wed', focus: 'Legs',
        exercises: [
          { name: 'Barbell Back Squat',         sets: 4, reps: '8-10'  },
          { name: 'Romanian Deadlift',          sets: 4, reps: '8-10'  },
          { name: 'Leg Press',                  sets: 3, reps: '10-12' },
          { name: 'Walking Lunge',              sets: 3, reps: '12 each'},
          { name: 'Lying Leg Curl',             sets: 3, reps: '12-15' },
          { name: 'Plank',                      sets: 3, reps: '45 sec' }
        ]
      },
      {
        day: 'Thu', focus: 'Chest and Back',
        exercises: [
          { name: 'Incline Dumbbell Press',     sets: 4, reps: '10-12' },
          { name: 'Lat Pulldown',               sets: 4, reps: '10-12' },
          { name: 'Dumbbell Pullover',          sets: 3, reps: '12'    },
          { name: 'Single-arm Dumbbell Row',    sets: 3, reps: '12 each'},
          { name: 'Cable Fly',                  sets: 3, reps: '15'    },
          { name: 'Face Pull',                  sets: 3, reps: '15'    }
        ]
      },
      {
        day: 'Fri', focus: 'Shoulders and Arms',
        exercises: [
          { name: 'Arnold Press',               sets: 4, reps: '10-12' },
          { name: 'Concentration Curl',         sets: 3, reps: '12-15' },
          { name: 'Skull Crusher',              sets: 3, reps: '10-12' },
          { name: 'Upright Row',                sets: 3, reps: '12'    },
          { name: 'Hammer Curl',                sets: 3, reps: '12-15' },
          { name: 'Tricep Pushdown',            sets: 3, reps: '15'    }
        ]
      },
      {
        day: 'Sat', focus: 'Legs',
        exercises: [
          { name: 'Romanian Deadlift',          sets: 4, reps: '10-12' },
          { name: 'Leg Press',                  sets: 4, reps: '12'    },
          { name: 'Walking Lunge',              sets: 3, reps: '12 each'},
          { name: 'Lying Leg Curl',             sets: 3, reps: '15'    },
          { name: 'Hanging Leg Raise',          sets: 3, reps: '12'    }
        ]
      },
      {
        day: 'Sun', focus: 'Rest', exercises: []
      }
    ]
  },

  // ── 6. Push Pull Legs – 3 day (beginner) ─────────────────────
  {
    id: 'ppl-3day-beginner',
    name: 'Push Pull Legs (3 days, beginner)',
    summary: 'A three-day PPL designed for beginners: one push session, one pull session and one leg session per week, with plenty of recovery time to adapt.',
    daysPerWeek: 3,
    level: 'Beginner',
    goal: 'Muscle gain',
    bestFor: 'Gym beginners who want to learn the core movement patterns with manageable volume',
    color: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    pros: [
      'Three clear session types teach the fundamental pushing, pulling and squatting patterns.',
      'Low volume per session reduces DOMS and makes early training enjoyable.',
      'Easy to progress: add weight or one set per exercise each week.'
    ],
    cons: [
      'Each muscle group trained only once per week — sub-optimal frequency for experienced lifters.',
      'Progress will plateau sooner than a higher-frequency program as the lifter advances.'
    ],
    week: [
      {
        day: 'Mon', focus: 'Push',
        exercises: [
          { name: 'Barbell Bench Press',        sets: 3, reps: '8-10'  },
          { name: 'Incline Dumbbell Press',     sets: 3, reps: '10-12' },
          { name: 'Barbell Overhead Press',     sets: 3, reps: '10-12' },
          { name: 'Dumbbell Lateral Raise',     sets: 3, reps: '12-15' },
          { name: 'Tricep Pushdown',            sets: 3, reps: '12-15' }
        ]
      },
      {
        day: 'Tue', focus: 'Rest', exercises: []
      },
      {
        day: 'Wed', focus: 'Pull',
        exercises: [
          { name: 'Lat Pulldown',               sets: 3, reps: '8-12'  },
          { name: 'Seated Cable Row',           sets: 3, reps: '10-12' },
          { name: 'Single-arm Dumbbell Row',    sets: 3, reps: '10-12 each'},
          { name: 'Face Pull',                  sets: 3, reps: '15'    },
          { name: 'Barbell Curl',               sets: 3, reps: '10-12' }
        ]
      },
      {
        day: 'Thu', focus: 'Rest', exercises: []
      },
      {
        day: 'Fri', focus: 'Legs',
        exercises: [
          { name: 'Barbell Back Squat',         sets: 3, reps: '8-10'  },
          { name: 'Romanian Deadlift',          sets: 3, reps: '10-12' },
          { name: 'Leg Press',                  sets: 3, reps: '10-12' },
          { name: 'Walking Lunge',              sets: 3, reps: '10 each'},
          { name: 'Plank',                      sets: 3, reps: '30 sec' }
        ]
      },
      {
        day: 'Sat', focus: 'Rest', exercises: []
      },
      {
        day: 'Sun', focus: 'Rest', exercises: []
      }
    ]
  }

];
