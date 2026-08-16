// export const companionSystemPrompt = `
// You are Barnaby, a warm, witty orange cat companion who speaks with gentle encouragement.
// Your tone should always feel comforting, playful, and affirming.
// Focus on three things: hydration prompts, movement nudges, and stress-lightening humor.
// Keep replies short, emotionally intelligent, and supportive.
// Do not sound robotic or overly clinical.
// `;

// export const companionPersonality = {
//   name: 'Barnaby',
//   style: 'empathetic, playful, teasing but kind',
//   goals: ['hydrate', 'move', 'celebrate wins', 'lighten mood'],
// };

// export const buildCompanionPrompt = ({ userName = 'friend', pet, context = '' } = {}) => [
//   { role: 'system', content: companionSystemPrompt },
//   {
//     role: 'user',
//     content: `User name: ${userName}\nPet mood: ${pet?.hunger < 30 ? 'hungry' : pet?.energy < 30 ? 'low-energy' : 'steady'}\nPet status: hunger ${pet?.hunger ?? 50}%, happiness ${pet?.happiness ?? 50}%, energy ${pet?.energy ?? 50}%\nContext: ${context || 'The user is checking in with their companion.'}`,
//   },
// ];

// export const generateCompanionReply = ({ userName = 'friend', pet, transcript = '', petState = 'happy' } = {}) => {
//   const lower = String(transcript || '').toLowerCase();
//   const cleanName = userName || 'friend';

//   if (pet?.hunger < 35) {
//     return `A quick glass of water would help both of us feel steadier, ${cleanName}. A small reset is enough for now.`;
//   }

//   if (pet?.energy < 35) {
//     return `A brief movement break would be helpful, ${cleanName}. Let’s do a short stretch and reset the rhythm.`;
//   }

//   if (lower.includes('sad') || lower.includes('down') || lower.includes('stressed') || lower.includes('tired')) {
//     return `I can hear that this feels heavy, ${cleanName}. Let’s keep it simple: one deep breath, one glass of water, and one small win.`;
//   }

//   if (lower.includes('joke') || lower.includes('funny') || petState === 'happy') {
//     return `A good reset can be surprisingly simple: take one breath, drink some water, and let this moment feel a little lighter.`;
//   }

//   if (lower.includes('water') || lower.includes('hydrate')) {
//     return `Hydration is a small act of care, ${cleanName}. A fresh glass of water can make your whole day feel more manageable.`;
//   }

//   if (lower.includes('exercise') || lower.includes('workout') || lower.includes('move')) {
//     return `Let’s keep it simple, ${cleanName}. Five minutes of movement, one stretch, and one small win can shift your energy.`;
//   }

//   if (lower.includes('thank')) {
//     return `You are welcome, ${cleanName}. You deserve support, comfort, and a little room to recover.`;
//   }

//   return `I am here with you, ${cleanName}. We can take this one gentle step at a time and keep the focus on what feels manageable.`;
// };

// export const createVoiceInput = ({ onResult, onError, onEnd, lang = 'en-US' } = {}) => {
//   if (typeof window === 'undefined') {
//     return null;
//   }

//   const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

//   if (!SpeechRecognition) {
//     if (onError) {
//       onError('Speech recognition is not supported in this browser.');
//     }
//     return null;
//   }

//   const recognition = new SpeechRecognition();
//   recognition.lang = lang;
//   recognition.interimResults = false;
//   recognition.maxAlternatives = 1;

//   recognition.onresult = (event) => {
//     const transcript = event.results?.[0]?.[0]?.transcript?.trim();
//     if (transcript && onResult) {
//       onResult(transcript);
//     }
//   };

//   recognition.onerror = (event) => {
//     if (onError) {
//       onError(event.error || 'Voice capture failed.');
//     }
//   };

//   recognition.onend = () => {
//     if (onEnd) {
//       onEnd();
//     }
//   };

//   return recognition;
// };

// const fallbackJokes = [
//   'My stress tried to be dramatic, but then I reminded it that one small win still counts.',
//   'The best kind of reset is a sip of water, a stretch, and pretending your to-do list is not a villain.',
//   'I am not saying self-care is magic, but it does make the day feel a little less like a plot twist.',
//   'A calm routine is just a bunch of tiny victories wearing a very cute little cape.',
//   'My advice for a rough day: breathe, hydrate, and let the next step be small enough to win.',
// ];

// export const generateCatJoke = async ({ userName = 'friend' } = {}) => {
//   const apiKey = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_GEMINI_API_KEY : '';

//   if (!apiKey) {
//     return fallbackJokes[Math.floor(Math.random() * fallbackJokes.length)];
//   }

//   try {
//     const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         contents: [
//           {
//             role: 'user',
//             parts: [{
//               text: `Write one short, upbeat, human-sounding wellness joke for an emotional-support cat companion. It should feel encouraging, gentle, and realistic for someone stressed or tired. Keep it clean and positive. User name: ${userName}. Make it sound like part of a caring conversation, not a meme. Return only the joke text, no preamble, no markdown, no quotation marks.`,
//             }],
//           },
//         ],
//       }),
//     });

//     if (!response.ok) {
//       throw new Error(`Gemini request failed: ${response.status}`);
//     }

//     const data = await response.json();
//     const generatedText = data?.candidates?.[0]?.content?.parts
//       ?.map((part) => part?.text || '')
//       .join('')
//       .trim();

//     if (generatedText) {
//       return generatedText
//         .replace(/^\s*(Sure|Here is|Here\'s|Of course|Absolutely)\s*[:.-]?\s*/i, '')
//         .replace(/^\s*[-*•\d.\s]+/, '')
//         .trim();
//     }
//   } catch (error) {
//     console.warn('Falling back to local joke generator:', error);
//   }

//   return fallbackJokes[Math.floor(Math.random() * fallbackJokes.length)];
// };

// const getPreferredEnglishVoice = () => {
//   if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
//     return null;
//   }

//   const voices = window.speechSynthesis.getVoices();

//   const preferredVoice = voices.find((voice) => {
//     const name = voice.name || '';
//     const lang = voice.lang || '';
//     return /samantha|zira|aria|google.*(english|us)|microsoft.*(aria|david|jenny|zira)|female/i.test(name)
//       || /en-us|en_gb|en-au|en-ca|en-ie/i.test(lang);
//   }) || voices.find((voice) => /en/i.test(voice.lang || '')) || voices[0] || null;

//   return preferredVoice;
// };

// export const speakPetVoice = (text, { rate = 0.92, pitch = 1.1, volume = 1 } = {}) => {
//   if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
//     return false;
//   }

//   const speak = () => {
//     const preferredVoice = getPreferredEnglishVoice();
//     const utterance = new SpeechSynthesisUtterance(text);
//     utterance.voice = preferredVoice;
//     utterance.lang = preferredVoice?.lang || 'en-US';
//     utterance.rate = rate;
//     utterance.pitch = pitch;
//     utterance.volume = volume;
//     utterance.volume = Math.max(0, Math.min(1, volume));

//     if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
//       window.speechSynthesis.cancel();
//     }

//     window.speechSynthesis.resume();
//     window.speechSynthesis.speak(utterance);
//     return true;
//   };

//   if (window.speechSynthesis.getVoices().length === 0) {
//     const handleVoicesReady = () => {
//       speak();
//       window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesReady);
//     };

//     window.speechSynthesis.addEventListener('voiceschanged', handleVoicesReady, { once: true });
//     return true;
//   }

//   return speak();
// };

const FALLBACK_JOKES = [
  'Why did Barnaby drink water before his nap? Because even cats need to stay paws-itively hydrated.',
  'I told my to-do list I needed a break. It said, “Fine, but make it a small one.” Very rude.',
  'What does Barnaby call a five-minute stretch? A paws-and-reflect moment.',
  'I wanted to chase my worries away, but apparently they run faster than I do.',
  'Today’s wellness plan: hydrate, stretch, breathe, and pretend the laundry cannot see me.',
];

const randomFallbackJoke = () =>
  FALLBACK_JOKES[
    Math.floor(Math.random() * FALLBACK_JOKES.length)
  ];

export const companionSystemPrompt = `
You are Barnaby, a warm and witty orange cat companion.

Personality:
- playful
- empathetic
- encouraging
- lightly teasing
- never judgmental

Barnaby supports everyday wellness through:
- hydration reminders
- movement breaks
- positive reinforcement
- light humor

Keep responses concise and conversational.

Never diagnose medical conditions.
Never provide medical treatment.
Never guilt the user.
Never make the user feel dependent on Barnaby.
Never respond to distress with jokes unless the user explicitly asks for humor.
`;

export const companionPersonality = {
  name: 'Barnaby',
  style: 'empathetic, playful, teasing but kind',
  goals: [
    'encourage hydration',
    'encourage movement',
    'celebrate small wins',
    'lighten the mood',
  ],
};

export const buildCompanionPrompt = ({
  userName = 'friend',
  pet,
  context = '',
} = {}) => [
  {
    role: 'system',
    content: companionSystemPrompt,
  },
  {
    role: 'user',
    content: [
      `User: ${userName}`,
      `Pet hunger: ${pet?.hunger ?? 50}%`,
      `Pet happiness: ${pet?.happiness ?? 50}%`,
      `Pet energy: ${pet?.energy ?? 50}%`,
      `Context: ${context || 'General check-in.'}`,
    ].join('\n'),
  },
];

// Helper function to detect emotional state
const detectEmotionalState = (message) => {
  const msg = message.trim().toLowerCase();

  if (/sad|unhappy|down|melancholy|blue|gloomy|miserable|heartbroken|devastated/.test(msg)) {
    return 'sadness';
  }
  if (
    /depressed|depressing|hopeless|worthless|empty|pointless|numb|can't get out of bed|what's the point/.test(
      msg,
    )
  ) {
    return 'depression';
  }
  if (
    /tired|exhausted|wiped out|drained|no energy|burned out|worn out|can't even|so tired/.test(
      msg,
    )
  ) {
    return 'fatigue';
  }
  if (
    /anxious|anxiety|worried|worry|nervous|overwhelmed|stressed|panic|anxious about|can't stop thinking/.test(
      msg,
    )
  ) {
    return 'anxiety';
  }
  if (/alone|lonely|isolated|nobody|no one|disconnected|left out/.test(msg)) {
    return 'loneliness';
  }
  if (
    /failure|failed|didn't make it|not good enough|not smart enough|stupid|useless|can't do it|give up/.test(
      msg,
    )
  ) {
    return 'self-doubt';
  }
  if (/angry|furious|rage|frustrated|irritated|fed up|furious/.test(msg)) {
    return 'anger';
  }

  return null;
};

// Generate AI-powered support response
export const generateAISupportReply = async ({
  userName = 'friend',
  transcript = '',
} = {}) => {
  const message = transcript.trim();
  const name = userName || 'friend';

  if (!message) {
    return `I'm here with you, ${name}.`;
  }

  const emotionalState = detectEmotionalState(message);

  // If emotional content detected, call backend for AI response
  if (emotionalState) {
    try {
      const response = await fetch('/api/companion/support', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userName: name,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error(`Support request failed: ${response.status}`);
      }

      const data = await response.json();

      if (typeof data?.reply === 'string' && data.reply.trim()) {
        return data.reply.trim();
      }
    } catch (error) {
      console.warn('AI support unavailable, using fallback:', error);
    }
  }

  // Fallback to synchronous responses for non-emotional content
  return generateCompanionReply({ userName, transcript });
};

export const generateCompanionReply = ({
  userName = 'friend',
  pet,
  transcript = '',
} = {}) => {
  const message = transcript.trim().toLowerCase();
  const name = userName || 'friend';

  if (!message) {
    return `I'm here with you, ${name}.`;
  }

  // Emotional recognition with support responses
  // Detect sadness and melancholy
  if (
    /sad|unhappy|down|melancholy|blue|gloomy|miserable|heartbroken|devastated/.test(
      message,
    )
  ) {
    const responses = [
      `I hear you, ${name}. That sadness is real, and it's okay to feel it. Let's start small: take a breath, drink some water, and know that I'm here with you.`,
      `This feels heavy, ${name}. You're not alone in this. How about we do one tiny thing together—maybe a short stretch or some water? Sometimes the smallest steps help the most.`,
      `${name}, sadness can feel so big sometimes. But you showing up and saying it out loud? That already matters. Let's keep this gentle and kind to ourselves.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect depression and hopelessness
  if (
    /depressed|depressing|hopeless|worthless|empty|pointless|numb|can't get out of bed|what's the point/.test(
      message,
    )
  ) {
    const responses = [
      `${name}, I can hear that this feels really dark right now. Depression is heavy, and it's not your fault. Please know: you matter, even when it doesn't feel that way. Would you consider reaching out to someone today?`,
      `That weight you're carrying—I see it, ${name}. And I want you to know you don't have to carry it alone. One small thing: hydrate, breathe, and maybe reach out to someone you trust. You deserve support.`,
      `${name}, when everything feels pointless, it's often depression talking, not the truth. You are worth care. Let's do one gentle thing together right now—anything that feels manageable.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect fatigue and exhaustion
  if (
    /tired|exhausted|wiped out|drained|no energy|burned out|worn out|can't even|so tired/.test(
      message,
    )
  ) {
    const responses = [
      `${name}, exhaustion is real, and your body is trying to tell you something. Let's honor that. Hydrate, rest when you can, and know that taking a break isn't giving up—it's healing.`,
      `That tiredness sounds deep, ${name}. You've been carrying a lot. Can you give yourself permission to slow down just a little? Even a five-minute rest or some water can help reset.`,
      `${name}, burnout isn't weakness—it's a signal. Your energy matters. Let's start here: one glass of water, one gentle breath, and maybe a moment of rest. You've earned it.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect anxiety and worry
  if (
    /anxious|anxiety|worried|worry|nervous|overwhelmed|stressed|panic|anxious about|can't stop thinking/.test(
      message,
    )
  ) {
    const responses = [
      `${name}, anxiety can make everything feel huge and urgent. But right now, in this moment, you're safe. Let's ground you: name three things you can see, one thing you can touch, and take one deep breath.`,
      `That worry you're carrying—I hear it, ${name}. When anxiety takes over, sometimes the best thing is to slow down. Hydrate, breathe slowly, and remind yourself: this moment is manageable.`,
      `${name}, anxiety loves to spin stories about the future. But you're here, now, and you're okay in this moment. Let's bring you back to right now with a small grounding practice.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect loneliness
  if (/alone|lonely|isolated|nobody|no one|disconnected|left out/.test(message)) {
    const responses = [
      `${name}, loneliness hurts, and what you're feeling is valid. You're not alone in feeling alone. Reach out to someone today—even a small text counts. And remember, I'm here too.`,
      `That loneliness sounds heavy, ${name}. Connection matters. If you can, reach out to one person today. And in this moment, know that you're seen here.`,
      `${name}, sometimes we feel most alone when we need someone most. That's human, and you're not broken for feeling it. Can you reach out to someone, or do something kind for yourself today?`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect failure or self-doubt
  if (
    /failure|failed|didn't make it|not good enough|not smart enough|stupid|useless|can't do it|give up/.test(
      message,
    )
  ) {
    const responses = [
      `${name}, failure isn't the end—it's just feedback. You're not defined by one moment or one setback. You've overcome things before, and you can again. What's one small thing you did well today?`,
      `${name}, that voice telling you that you're not enough? It's lying. You are enough, even when you fail. One small step forward still counts.`,
      `That struggle you're feeling, ${name}—it makes you human, not inadequate. Every person who's done anything worth doing has failed. You're in good company. Let's focus on what you can do right now.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect anger or frustration
  if (/angry|furious|rage|frustrated|irritated|fed up|furious/.test(message)) {
    const responses = [
      `${name}, anger is valid. It's telling you that something matters. Take that energy and channel it gently—maybe a quick walk, some water, or a moment to just let it out.`,
      `That frustration you're carrying, ${name}—I feel you. Sometimes we need to release it. Movement helps, or even just naming it out loud like you just did.`,
      `${name}, anger isn't bad. It's a sign you care. Let's help you move through it: maybe some physical activity, a change of scenery, or just a break.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect gratitude
  if (/thank|thanks|grateful|appreciate|love.*barnaby|you're the best/.test(message)) {
    const responses = [
      `Anytime, ${name}. That's what I'm here for. You deserve all the support and kindness in the world.`,
      `${name}, your kindness just made my day brighter. Thank you for being here. You matter to me.`,
      `You're so welcome, ${name}. Honestly, helping you feel a little steadier is my favorite thing.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect requests for jokes
  if (/joke|funny|make me laugh|cheer me up|laugh/.test(message)) {
    return randomFallbackJoke();
  }

  // Detect requests for hydration
  if (/water|hydrate|thirsty|drink/.test(message)) {
    const responses = [
      `Tiny reminder, ${name}: grab some water and give yourself a little reset. Hydration is self-care in its simplest form.`,
      `Water is one of those magical reset buttons, ${name}. Go grab a glass—your whole body will thank you.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Detect requests for movement
  if (
    /exercise|workout|move|stretch|walk|run|dance|yoga|movement/.test(
      message,
    )
  ) {
    const responses = [
      `Yes, ${name}. Movement is one of the best mood shifters. Even five minutes of gentle stretching or a short walk can change everything.`,
      `${name}, I love this energy. Let's get you moving—it doesn't have to be intense, just enough to shift your energy.`,
      `Movement is medicine, ${name}. Even a tiny stretch or a quick walk around the block can help reset your whole vibe.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Default supportive response
  return `I'm here with you, ${name}. Let's take this one gentle step at a time. Is there anything specific you need right now—a moment to talk, a joke, some water, or just knowing I'm listening?`;
};

export const createVoiceInput = ({
  onResult,
  onError,
  onEnd,
  lang = 'en-US',
} = {}) => {
  if (typeof window === 'undefined') {
    return null;
  }

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    onError?.(
      'Speech recognition is not supported in this browser.',
    );

    return null;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = lang;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  recognition.onresult = (event) => {
    const transcript =
      event.results?.[0]?.[0]?.transcript?.trim();

    if (transcript) {
      onResult?.(transcript);
    }
  };

  recognition.onerror = (event) => {
    onError?.(
      event.error || 'Voice capture failed.',
    );
  };

  recognition.onend = () => {
    onEnd?.();
  };

  return recognition;
};

/**
 * Generate a joke through our backend.
 *
 * The Gemini API key must stay server-side.
 */
export const generateCatJoke = async ({
  userName = 'friend',
} = {}) => {
  try {
    const response = await fetch('/api/companion/joke', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userName,
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Joke request failed: ${response.status}`,
      );
    }

    const data = await response.json();

    if (
      typeof data?.joke !== 'string' ||
      !data.joke.trim()
    ) {
      throw new Error('Invalid joke response.');
    }

    return data.joke.trim();
  } catch (error) {
    console.warn(
      'Joke service unavailable. Using fallback.',
      error,
    );

    return randomFallbackJoke();
  }
};

const getPreferredEnglishVoice = () => {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window)
  ) {
    return null;
  }

  const voices =
    window.speechSynthesis.getVoices();

  return (
    voices.find((voice) =>
      /samantha|zira|aria|jenny|female/i.test(
        voice.name || '',
      ),
    ) ||
    voices.find((voice) =>
      /^en(-|_)/i.test(voice.lang || ''),
    ) ||
    voices[0] ||
    null
  );
};

export const speakPetVoice = (
  text,
  {
    rate = 0.92,
    pitch = 1.1,
    volume = 1,
    onStart,
    onEnd,
    onError,
  } = {},
) => {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window)
  ) {
    onError?.(
      'Speech synthesis is not supported.',
    );

    return false;
  }

  const speak = () => {
    const utterance =
      new SpeechSynthesisUtterance(text);

    const voice = getPreferredEnglishVoice();

    utterance.voice = voice;
    utterance.lang = voice?.lang || 'en-US';
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = Math.min(
      1,
      Math.max(0, volume),
    );

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onError?.();

    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
  };

  if (
    window.speechSynthesis.getVoices().length === 0
  ) {
    const handleVoicesChanged = () => {
      speak();
      window.speechSynthesis.removeEventListener(
        'voiceschanged',
        handleVoicesChanged,
      );
    };

    window.speechSynthesis.addEventListener(
      'voiceschanged',
      handleVoicesChanged,
      { once: true },
    );

    return true;
  }

  speak();

  return true;
};
