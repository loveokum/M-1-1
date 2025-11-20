// KnowledgeCenterData.js
export const TOPICS = [
  {
    id: 'burnout',
    title: 'Burnout',
    summary: 'Long-term exhaustion from chronic stress — often work or caregiving related.',
    severity: 'mild',
    tags: ['stress','work','energy'],
    sections: {
      feels: 'Constant exhaustion, feeling emotionally empty, reduced motivation, and cynicism about work or responsibilities.',
      why: 'Burnout develops when stressors are prolonged and there’s little chance to recover. It’s your system saying you need rest and boundaries.',
      helps: 'Take real breaks, set boundaries, cut back on tasks, ask for help, and practice activities that recharge you. Seek support if it doesn\'t improve.',
      talk: '"I\'ve been feeling very drained and I need to scale back right now. Can we adjust expectations for a while?"',
    },
    lastUpdated: '2025-11-17'
  },
  {
    id: 'panic-attacks',
    title: 'Panic Attacks',
    summary: 'Short, intense episodes of fear with physical symptoms like racing heart and breathlessness.',
    severity: 'moderate',
    tags: ['anxiety','panic'],
    sections: {
      feels: 'A surge of terror, heart racing, sweating, shaking, chest tightness, and a sense of losing control or dying. Peaks in minutes.',
      why: 'The body’s emergency response (fight-or-flight) activates even when there’s no real danger. Stress, surprise, or sensitivity can trigger it.',
      helps: 'Grounding (5-4-3-2-1), slow breathing, sit down in a safe place, and remind yourself it will pass. Practice coping skills when calm.',
      talk: '"Sometimes I have sudden panic attacks. If I get quiet or breathe fast, please give me space and stay calm with me."',
    },
    lastUpdated: '2025-11-17'
  },
  {
    id: 'depression',
    title: 'Depression',
    summary: 'Persistent low mood, lack of interest, and changes in energy or sleep.',
    severity: 'moderate',
    tags: ['mood','sadness'],
    sections: {
      feels: 'Ongoing sadness, low motivation, loss of pleasure, tiredness, and feelings of worthlessness or hopelessness.',
      why: 'A mix of life events, prolonged stress, genetics, and brain chemistry can contribute. It’s a health condition, not weakness.',
      helps: 'Small routines, social support, professional help (therapy/medication), gentle goals, and self-compassion can help recovery.',
      talk: '"I haven\'t been feeling like myself. I might need support or help finding someone to talk to."',
    },
    lastUpdated: '2025-11-17'
  },
  {
    id: 'trauma',
    title: 'Trauma',
    summary: 'Responses after events that overwhelm your sense of safety (accidents, abuse, disasters).',
    severity: 'serious',
    tags: ['safety','ptsd'],
    sections: {
      feels: 'Flashbacks, avoiding reminders, hypervigilance, numbness, mistrust, and trouble sleeping or concentrating.',
      why: 'When an event overwhelms your coping ability, the brain and body stay on alert to try to keep you safe.',
      helps: 'Grounding, predictable routines, safe relationships, and trauma-informed therapy. Stabilize before deep processing.',
      talk: '"I experienced something difficult and it still affects me. I may need patience and help feeling safe."',
    },
    lastUpdated: '2025-11-17'
  },
  {
    id: 'borderline-patterns',
    title: 'Borderline Patterns (BPD traits)',
    summary: 'Intense emotions, fear of abandonment, and quick shifts in mood or self-image.',
    severity: 'moderate',
    tags: ['emotions','relationships'],
    sections: {
      feels: 'Very strong emotions that change quickly, feeling misunderstood, and worrying about being alone or rejected.',
      why: 'Often related to early emotional experiences and a highly sensitive emotional system. It\'s a pattern, not a moral failing.',
      helps: 'Emotion regulation skills (DBT-type approaches), clear boundaries, consistent support, and therapy can improve stability.',
      talk: '"My emotions can feel intense and I may need reassurance. I\'m working on ways to manage them."',
    },
    lastUpdated: '2025-11-17'
  },
  {
    id: 'bipolar-ii',
    title: 'Bipolar II Patterns',
    summary: 'Alternating depressive episodes with hypomanic periods (less intense mania).',
    severity: 'serious',
    tags: ['mood','bipolar'],
    sections: {
      feels: 'Periods of very low mood (depression) and periods of elevated energy, quick thoughts, less need for sleep (hypomania).',
      why: 'Differences in mood regulation in the brain. Life stress, sleep disruption, and genetics often play a role.',
      helps: 'Mood tracking, stable routines and sleep, professional care, and family support. Medication often helps long-term management.',
      talk: '"My mood goes up and down in noticeable ways. Knowing this helps me and others support me better."',
    },
    lastUpdated: '2025-11-17'
  },
  {
    id: 'sleep-disorders',
    title: 'Sleep Disorders',
    summary: 'Difficulty falling or staying asleep, or not feeling rested after sleep.',
    severity: 'mild',
    tags: ['sleep','rest'],
    sections: {
      feels: 'Trouble falling asleep, waking at night, daytime sleepiness, foggy thinking, and mood changes.',
      why: 'Stress, irregular schedules, poor sleep habits, medical conditions, and mental health can all affect sleep.',
      helps: 'Consistent sleep schedule, limit screens before bed, avoid late caffeine, calming rituals, and medical review if severe.',
      talk: '"I\'m having trouble with sleep which is affecting my energy and mood. Can we adjust my schedule?"',
    },
    lastUpdated: '2025-11-17'
  },
  {
    id: 'adhd',
    title: 'ADHD',
    summary: 'Challenges with attention, organizing, and impulse control; can include hyperfocus on certain tasks.',
    severity: 'mild',
    tags: ['attention','neurodiversity'],
    sections: {
      feels: 'Difficulty sustaining attention, forgetfulness, restlessness, impulsivity, and periods of intense focus on some tasks.',
      why: 'Neurodevelopmental differences in attention and self-regulation. It\'s not laziness; it\'s a different way the brain works.',
      helps: 'Break tasks into small steps, use timers and reminders, structure your environment, and seek coaching or medical support if needed.',
      talk: '"I have attention challenges that make some tasks harder. Support and clear instructions help me succeed."',
    },
    lastUpdated: '2025-11-17'
  },
  {
    id: 'grief',
    title: 'Grief',
    summary: 'Natural reaction to loss — emotional waves that change over time.',
    severity: 'mild',
    tags: ['loss','bereavement'],
    sections: {
      feels: 'Deep sadness, waves of intense emotion, numbness, confusion, and changes in sleep or appetite.',
      why: 'Loss of someone or something important leads to an adjustment of identity and everyday life meaning.',
      helps: 'Talk about memories, small comforting routines, allow feelings, and seek support from others or groups.',
      talk: '"I\'m grieving and some days are tough. I appreciate patience and someone to listen."',
    },
    lastUpdated: '2025-11-17'
  }
];