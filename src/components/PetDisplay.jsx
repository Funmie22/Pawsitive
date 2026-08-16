// import { useEffect, useRef, useState } from 'react';
// import catIdle from '../assets/cat.png';
// import catTalking from '../assets/cat2.png';
// import { createVoiceInput, generateCompanionReply, speakPetVoice } from '../../services/aiCompanion';
// import useMotionSensor from '../hooks/useMotionSensor';
// import { usePetStore } from '../hooks/usePetStore';

// const foodLabelMap = {
//   apple: 'Apple',
//   cake: 'Cake',
//   toy: 'Toy',
// };

// const createTone = (frequency, duration, type = 'sine', volume = 0.2, detune = 0) => {
//   const AudioCtx = window.AudioContext || window.webkitAudioContext;

//   if (!AudioCtx) {
//     return;
//   }

//   const context = new AudioCtx();
//   const oscillator = context.createOscillator();
//   const gainNode = context.createGain();

//   oscillator.type = type;
//   oscillator.frequency.value = frequency;
//   oscillator.detune.value = detune;
//   gainNode.gain.value = volume;

//   oscillator.connect(gainNode);
//   gainNode.connect(context.destination);

//   oscillator.start();
//   gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
//   oscillator.stop(context.currentTime + duration);

//   setTimeout(() => context.close(), duration * 1000 + 160);
// };

// const playCatMeow = (pitch = 520, intensity = 0.7, detune = 0) => {
//   createTone(pitch, 0.16, 'triangle', intensity, detune);
//   setTimeout(() => createTone(pitch + 120, 0.13, 'triangle', intensity - 0.06, detune + 8), 75);
//   setTimeout(() => createTone(pitch + 220, 0.18, 'triangle', intensity + 0.08, detune - 10), 150);
// };

// const playCatPurr = () => {
//   createTone(110, 0.3, 'sine', 0.28);
//   setTimeout(() => createTone(145, 0.34, 'sine', 0.35), 90);
//   setTimeout(() => createTone(170, 0.22, 'sine', 0.2), 180);
// };

// const playCatGiggle = () => {
//   createTone(500, 0.12, 'triangle', 0.7, -18);
//   setTimeout(() => createTone(700, 0.1, 'triangle', 0.68, 10), 50);
//   setTimeout(() => createTone(620, 0.12, 'triangle', 0.72, -5), 110);
//   setTimeout(() => createTone(820, 0.16, 'triangle', 0.6, 20), 160);
// };

// const playCatLaugh = () => {
//   createTone(540, 0.18, 'sine', 0.72);
//   setTimeout(() => createTone(700, 0.14, 'sine', 0.75), 80);
//   setTimeout(() => createTone(880, 0.2, 'sine', 0.7), 150);
//   setTimeout(() => createTone(980, 0.18, 'sine', 0.62), 220);
// };

// const playCatHiss = () => {
//   createTone(160, 0.22, 'sawtooth', 0.42);
//   setTimeout(() => createTone(120, 0.2, 'sawtooth', 0.38), 90);
// };

// const playCatYawn = () => {
//   createTone(220, 0.42, 'sine', 0.26);
//   setTimeout(() => createTone(180, 0.48, 'sine', 0.2), 150);
// };

// const getMoodReply = (state, pet) => {
//   if (state === 'sleepy') return 'I am here with you. If your energy is low, let’s keep it gentle: one sip of water, one stretch, and one tiny win.';
//   if (state === 'angry') return 'A little tension is okay. Let’s turn it into a short reset: breathe, move, and keep the next step simple.';
//   if (pet.happiness > 80) return 'You are doing a great job, and I am glad we are sharing this calm little moment together.';
//   if (pet.hunger < 40) return 'A small snack and a glass of water can help your day feel steadier. Let’s take care of the basics first.';
//   if (pet.energy < 35) return 'Low energy is not failure. Let’s make this easier: a slow breath, a small stretch, and one manageable task.';
//   return 'You are doing enough. We can keep the pace gentle and still make real progress.';
// };

// const getSpeechDurationMs = (text = '') => {
//   const words = (text.trim().match(/\S+/g) || []).length;
//   return Math.min(2800, Math.max(900, 700 + words * 210 + text.length * 14));
// };

// export default function PetDisplay() {
//   const { pet, inventory, feedPet, useToy, decayVitals } = usePetStore();
//   const petAreaRef = useRef(null);
//   const lastInteractionRef = useRef(Date.now());
//   const recognitionRef = useRef(null);
//   const talkTimerRef = useRef(null);
//   const [petting, setPetting] = useState(false);
//   const [dancing, setDancing] = useState(false);
//   const [petState, setPetState] = useState('happy');
//   const [isListening, setIsListening] = useState(false);
//   const [isTalking, setIsTalking] = useState(false);
//   const [mouthOpen, setMouthOpen] = useState(false);
//   const [userName, setUserName] = useState(() => {
//     const savedName = typeof window !== 'undefined' ? window.localStorage.getItem('pawsitive-user-name') : '';
//     return savedName || '';
//   });
//   const [conversationInput, setConversationInput] = useState('');
//   const [petReply, setPetReply] = useState(
//     userName ? `Hi ${userName}! I am Barnaby, and I am happy you are here.` : 'Hello there. I am Barnaby. What should I call you?',
//   );

//   const {
//     isSupported: motionSupported,
//     isActive: motionActive,
//     requestPermission,
//     motionValue,
//     error: motionError,
//   } = useMotionSensor({
//     onEnergyGain: (amount) => {
//       if (amount > 2) {
//         setDancing(true);
//         setPetState('happy');
//         updatePetReply('That was a great burst of movement. We are turning stress into momentum and making room for joy.', { speak: true, pitch: 1.8 });
//         playCatGiggle();
//         window.setTimeout(() => setDancing(false), 1200);
//       }
//     },
//   });

//   const updatePetReply = (text, { speak = true, pitch = 1.5, rate = 0.92 } = {}) => {
//     setPetReply(text);
//     setIsTalking(true);
//     if (speak) {
//       speakPetVoice(text, { pitch, rate });
//     }

//     if (talkTimerRef.current) {
//       window.clearTimeout(talkTimerRef.current);
//     }

//     talkTimerRef.current = window.setTimeout(() => setIsTalking(false), getSpeechDurationMs(text));
//   };

//   useEffect(() => {
//     if (!isTalking) {
//       setMouthOpen(false);
//       return;
//     }

//     const interval = window.setInterval(() => {
//       setMouthOpen((current) => !current);
//     }, 320);

//     return () => window.clearInterval(interval);
//   }, [isTalking]);

//   useEffect(() => {
//     return () => {
//       if (talkTimerRef.current) {
//         window.clearTimeout(talkTimerRef.current);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     if (userName) {
//       window.localStorage.setItem('pawsitive-user-name', userName);
//     }
//   }, [userName]);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       decayVitals();
//     }, 10000);

//     return () => clearInterval(timer);
//   }, [decayVitals]);

//   useEffect(() => {
//     const nextState = pet.hunger < 25 || pet.happiness < 25 ? 'sleepy' : pet.happiness < 40 ? 'calm' : 'happy';

//     if (nextState !== petState) {
//       setPetState(nextState);
//       updatePetReply(getMoodReply(nextState, pet), { pitch: 1.4 });

//       if (nextState === 'sleepy') {
//         playCatPurr();
//       }
//     }
//   }, [pet.hunger, pet.happiness, pet.energy, petState]);

//   useEffect(() => {
//     const idleCheck = setInterval(() => {
//       const idleMs = Date.now() - lastInteractionRef.current;

//       if (idleMs > 18000 && pet.happiness > 15 && pet.hunger > 20) {
//         setPetState('happy');
//         updatePetReply('I am still here with you. Let’s do one tiny comfort move: stretch, sip water, and keep the good energy flowing.');
//         playCatPurr();
//       }
//     }, 3000);

//     return () => clearInterval(idleCheck);
//   }, [pet.happiness, pet.hunger]);

//   useEffect(() => {
//     const checkIn = setInterval(() => {
//       if (pet.hunger < 35) {
//         updatePetReply('A small reset would feel lovely: water first, then a gentle win. You have got this.');
//         playCatMeow(430, 0.68);
//       } else if (pet.happiness < 35) {
//         updatePetReply('You deserve a cozy little pick-me-up. Let’s do a tiny joy ritual together.');
//         playCatPurr();
//       } else if (pet.happiness > 75) {
//         updatePetReply('You are absolutely glowing. I am proud of the care you are showing yourself today.');
//         playCatGiggle();
//       }
//     }, 15000);

//     return () => clearInterval(checkIn);
//   }, [pet.happiness, pet.hunger]);

//   const triggerDance = () => {
//     setDancing(true);
//     updatePetReply('Let’s take a quick dance break and turn the energy into something lighter.', { pitch: 1.8 });
//     playCatPurr();
//     setTimeout(() => setDancing(false), 1200);
//   };

//   const triggerComedyRoutine = async () => {
//     setDancing(false);
//     setPetState('happy');
//     const joke = await generateCatJoke({ userName: userName || 'friend' });
//     updatePetReply(joke, { pitch: 1.7 });
//   };

//   const handlePet = (event) => {
//     const rect = petAreaRef.current?.getBoundingClientRect();

//     if (!rect) {
//       return;
//     }

//     const x = event.clientX - rect.left;
//     const y = event.clientY - rect.top;

//     if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
//       lastInteractionRef.current = Date.now();
//       setPetting(true);
//       setPetState('happy');
//       updatePetReply('Thank you for checking in. Your presence is steadying, and it makes the whole day feel easier.', { pitch: 1.6 });
//       usePetStore.setState((state) => ({
//         pet: {
//           ...state.pet,
//           happiness: Math.min(100, state.pet.happiness + 12),
//         },
//       }));
//       triggerDance();
//       playCatGiggle();
//       playCatMeow(540, 0.8, 12);

//       window.setTimeout(() => {
//         setPetting(false);
//       }, 600);
//     }
//   };

//   const handleFeed = (foodType) => {
//     feedPet(foodType);
//     updatePetReply(foodType === 'cake' ? 'A little celebration feels good. That was a thoughtful reset, and you are doing well.' : 'That feels restorative. A small comfort step like this can really help the day settle.');
//     setPetState('happy');
//     playCatLaugh();
//     playCatMeow(foodType === 'cake' ? 620 : 400, 0.82);
//     triggerDance();
//   };

//   const handleToy = () => {
//     useToy();
//     updatePetReply('A short playful moment is a good idea. Let’s keep the energy light and enjoyable.');
//     setPetState('happy');
//     triggerDance();
//     createTone(620, 0.2, 'triangle', 0.72);
//     setTimeout(() => createTone(780, 0.2, 'triangle', 0.68), 80);
//   };

//   const handleConversationSubmit = (event) => {
//     event.preventDefault();
//     const rawMessage = conversationInput.trim();

//     if (!rawMessage) {
//       return;
//     }

//     if (!userName) {
//       const cleanedName = rawMessage.replace(/^(hi|hello|hey)\s+/i, '').trim() || 'friend';
//       const finalName = cleanedName.charAt(0).toUpperCase() + cleanedName.slice(1);
//       setUserName(finalName);
//       setConversationInput('');
//       updatePetReply(`Hi ${finalName}. I am Barnaby, and I am here to help you feel a little steadier and more supported today.`);
//       playCatPurr();
//       return;
//     }

//     const reply = generateCompanionReply({ userName, pet, transcript: rawMessage, petState });
//     setConversationInput('');
//     updatePetReply(reply, { pitch: 1.4 });
//   };

//   const handleVoiceInput = () => {
//     if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
//       updatePetReply('I can hear you best in a browser with voice input enabled, but this device does not support it yet.');
//       return;
//     }

//     if (recognitionRef.current) {
//       recognitionRef.current.stop();
//       recognitionRef.current = null;
//     }

//     const recognition = createVoiceInput({
//       onResult: (transcript) => {
//         setConversationInput(transcript);
//         setIsListening(true);
//         const cleaned = transcript.trim();
//         if (!cleaned) {
//           return;
//         }

//         const reply = generateCompanionReply({ userName, pet, transcript: cleaned, petState });
//         updatePetReply(reply, { pitch: 1.5 });
//         setConversationInput('');
//       },
//       onError: (errorReason) => {
//         updatePetReply(`I heard a little static, but I am still here. Try speaking again. ${errorReason || ''}`);
//       },
//       onEnd: () => {
//         setIsListening(false);
//       },
//     });

//     if (!recognition) {
//       return;
//     }

//     recognitionRef.current = recognition;
//     setIsListening(true);
//     recognition.start();
//   };

//   const petMood = pet.hunger < 25 || pet.happiness < 25 ? 'Cozy' : pet.happiness < 35 ? 'Calm' : pet.happiness >= 80 ? 'Thriving' : 'Happy';
//   const avatarState = `cat-avatar ${petting ? 'petting' : ''} ${dancing ? 'dancing' : ''} ${petState} ${isListening ? 'listening' : ''} ${isTalking ? 'talking' : ''}`;

//   return (
//     <aside className="panel pet-panel">
//       <div className="panel-header compact">
//         <span>Lvl {pet.level}</span>
//         <span>XP {pet.xp}/100</span>
//       </div>

//       <div className="pet-card">
//         <div className="pet-scene">
//           <div className="scene-glow" />
//           <div className="scene-crystal" />
//           <div className="scene-bowl" />
//           <div className="scene-coin" />

//           <div
//             ref={petAreaRef}
//             className={avatarState}
//             onPointerMove={handlePet}
//             onPointerEnter={handlePet}
//             onClick={triggerDance}
//           >
//             <img
//               src={isTalking && mouthOpen ? catTalking : catIdle}
//               alt="Barnaby the emotional support cat"
//               className="cat-real-image"
//             />
//           </div>
//         </div>

//         <h2>{pet.name}</h2>
//         <span className="pet-mood">{petMood}</span>

//         <div className="pet-controls">
//           <button type="button" className="secondary-button" onClick={triggerDance}>
//             🎉 Dance
//           </button>
//           <button type="button" className="secondary-button" onClick={triggerComedyRoutine}>
//             😹 Joke
//           </button>
//           {motionSupported && (
//             <button type="button" className="secondary-button" onClick={requestPermission}>
//               {motionActive ? 'Motion on' : 'Enable motion'}
//             </button>
//           )}
//           <button type="button" className="secondary-button" onClick={handleVoiceInput}>
//             {isListening ? 'Listening...' : '🎙️ Voice'}
//           </button>
//         </div>

//         <form className="pet-conversation" onSubmit={handleConversationSubmit}>
//           <input
//             type="text"
//             value={conversationInput}
//             onChange={(event) => setConversationInput(event.target.value)}
//             placeholder={userName ? `Talk to ${userName}...` : 'Tell Barnaby your name...'}
//             aria-label="Talk to your cat companion"
//           />
//           <button type="submit" className="primary-button small">Talk</button>
//         </form>
//       </div>

//       <div className="pet-lower-grid">
//         <div className="stat-stack">
//           <div className="stat-row">
//             <div className="stat-label-row">
//               <span>Hunger</span>
//               <strong>{pet.hunger}%</strong>
//             </div>
//             <div className="progress-bar">
//               <span style={{ width: `${pet.hunger}%` }} className="hunger-fill" />
//             </div>
//           </div>

//           <div className="stat-row">
//             <div className="stat-label-row">
//               <span>Happiness</span>
//               <strong>{pet.happiness}%</strong>
//             </div>
//             <div className="progress-bar">
//               <span style={{ width: `${pet.happiness}%` }} className="happiness-fill" />
//             </div>
//           </div>

//           <div className="stat-row">
//             <div className="stat-label-row">
//               <span>Energy</span>
//               <strong>{pet.energy}%</strong>
//             </div>
//             <div className="progress-bar">
//               <span style={{ width: `${pet.energy}%` }} className="energy-fill" />
//             </div>
//           </div>
//         </div>

//         <div className="inventory-box">
//           <p>Pantry inventory</p>
//           <div className="button-row">
//             <button
//               type="button"
//               className="action-button"
//               onClick={() => handleFeed('apple')}
//               disabled={!inventory.apple}
//             >
//               🍎 {foodLabelMap.apple} ({inventory.apple || 0})
//             </button>

//             <button
//               type="button"
//               className="action-button"
//               onClick={() => handleFeed('cake')}
//               disabled={!inventory.cake}
//             >
//               🍰 {foodLabelMap.cake} ({inventory.cake || 0})
//             </button>
//           </div>

//           <div className="toy-row">
//             <button
//               type="button"
//               className="action-button secondary"
//               onClick={handleToy}
//               disabled={!inventory.toy}
//             >
//               🧸 Toy ({inventory.toy || 0})
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className={`motion-status ${motionSupported ? 'active' : 'disabled'}`}>
//         <span>Motion level</span>
//         <strong>{motionSupported ? motionValue.toFixed(0) : 'N/A'}</strong>
//       </div>
//       {!motionSupported && (
//         <div className="motion-status-hint">
//           {motionError || 'Sensors are not available on this browser/device.'}
//         </div>
//       )}
//     </aside>
//   );
// }

import { useCallback, useEffect, useRef, useState } from 'react';

import catIdle from '../assets/cat.png';
import catTalking from '../assets/cat2.png';

import {
  createVoiceInput,
  generateAISupportReply,
  generateCatJoke,
  generateCompanionReply,
  speakPetVoice,
} from '../../services/aiCompanion';

import useMotionSensor from '../hooks/useMotionSensor';
import { usePetStore } from '../hooks/usePetStore';

const FOOD_LABELS = {
  apple: 'Apple',
  cake: 'Cake',
};

const TALK_INTERVAL = 180;
const PET_FEEDBACK_DURATION = 700;
const DANCE_DURATION = 1200;

const getPetMood = (pet) => {
  if (pet.happiness >= 80) return 'Thriving';
  if (pet.happiness < 35) return 'Calm';
  if (pet.energy < 35) return 'Low energy';
  return 'Happy';
};

const createAudioTone = (
  context,
  frequency,
  duration,
  {
    type = 'sine',
    volume = 0.2,
    detune = 0,
  } = {},
) => {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;
  oscillator.detune.value = detune;

  gain.gain.setValueAtTime(volume, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    context.currentTime + duration,
  );

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start();
  oscillator.stop(context.currentTime + duration);
};

export default function PetDisplay() {
  const { pet, inventory, feedPet, useToy, decayVitals } = usePetStore();

  const recognitionRef = useRef(null);
  const audioContextRef = useRef(null);
  const talkIntervalRef = useRef(null);
  const danceTimeoutRef = useRef(null);
  const petTimeoutRef = useRef(null);

  const [userName, setUserName] = useState(() => {
    if (typeof window === 'undefined') return '';

    return window.localStorage.getItem('pawsitive-user-name') || '';
  });

  const [conversationInput, setConversationInput] = useState('');
  const [petReply, setPetReply] = useState(() =>
    userName
      ? `Hi ${userName}! I'm Barnaby.`
      : 'Hello there. I am Barnaby. What should I call you?',
  );

  const [isTalking, setIsTalking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isDancing, setIsDancing] = useState(false);
  const [isPetting, setIsPetting] = useState(false);
  const [isJokeLoading, setIsJokeLoading] = useState(false);

  const {
    isSupported: motionSupported,
    isActive: motionActive,
    requestPermission,
    motionValue,
  } = useMotionSensor({
    onEnergyGain: (amount) => {
      if (amount <= 2) return;

      setIsDancing(true);

      speak(
        'Nice movement! That was a good little reset.',
        { pitch: 1.3 },
      );

      clearTimeout(danceTimeoutRef.current);

      danceTimeoutRef.current = window.setTimeout(() => {
        setIsDancing(false);
      }, DANCE_DURATION);
    },
  });

  const getAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;

    if (!audioContextRef.current) {
      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContext) return null;

      audioContextRef.current = new AudioContext();
    }

    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    return audioContextRef.current;
  }, []);

  const playTone = useCallback(
    (frequency, duration, options = {}) => {
      const context = getAudioContext();

      if (!context) return;

      createAudioTone(context, frequency, duration, options);
    },
    [getAudioContext],
  );

  const speak = useCallback((text, options = {}) => {
    if (!text) return;

    setPetReply(text);
    setIsTalking(true);

    speakPetVoice(text, {
      ...options,
      onEnd: () => {
        setIsTalking(false);
      },
      onError: () => {
        setIsTalking(false);
      },
    });
  }, []);

  const petWithFeedback = useCallback(() => {
    setIsPetting(true);

    usePetStore.setState((state) => ({
      pet: {
        ...state.pet,
        happiness: Math.min(
          100,
          state.pet.happiness + 12,
        ),
      },
    }));

    speak(
      userName
        ? `That was nice, ${userName}. Barnaby approves.`
        : 'That was nice. Barnaby approves.',
      { pitch: 1.25 },
    );

    playTone(520, 0.15, {
      type: 'triangle',
      volume: 0.35,
    });

    clearTimeout(petTimeoutRef.current);

    petTimeoutRef.current = window.setTimeout(() => {
      setIsPetting(false);
    }, PET_FEEDBACK_DURATION);
  }, [playTone, speak, userName]);

  const triggerDance = useCallback(() => {
    setIsDancing(true);

    speak(
      'Okay, tiny dance break. Let’s make this moment lighter.',
      { pitch: 1.35 },
    );

    playTone(620, 0.15, {
      type: 'triangle',
      volume: 0.3,
    });

    playTone(780, 0.15, {
      type: 'triangle',
      volume: 0.25,
    });

    clearTimeout(danceTimeoutRef.current);

    danceTimeoutRef.current = window.setTimeout(() => {
      setIsDancing(false);
    }, DANCE_DURATION);
  }, [playTone, speak]);

  const triggerComedyRoutine = useCallback(async () => {
    if (isJokeLoading) return;

    setIsJokeLoading(true);
    setIsDancing(false);

    try {
      const joke = await generateCatJoke({
        userName: userName || 'friend',
      });

      // IMPORTANT:
      // A joke action only produces a joke.
      speak(joke, { pitch: 1.35 });

      playTone(700, 0.1, {
        type: 'triangle',
        volume: 0.25,
      });
    } catch {
      speak(
        'My joke box fell over. Give me one more try.',
        { pitch: 1.3 },
      );
    } finally {
      setIsJokeLoading(false);
    }
  }, [isJokeLoading, playTone, speak, userName]);

  const handleFeed = useCallback(
    (foodType) => {
      if (!inventory[foodType]) return;

      feedPet(foodType);

      const message =
        foodType === 'cake'
          ? 'Cake? Excellent choice. Barnaby supports responsible celebrations.'
          : 'Crunchy little apple break. Very respectable.';

      speak(message, { pitch: 1.2 });

      playTone(420, 0.15, {
        type: 'triangle',
        volume: 0.25,
      });
    },
    [feedPet, inventory, playTone, speak],
  );

  const handleToy = useCallback(() => {
    if (!inventory.toy) return;

    useToy();

    speak(
      'Toy time! Finally, a meeting I actually wanted to attend.',
      { pitch: 1.3 },
    );

    playTone(620, 0.12, {
      type: 'triangle',
      volume: 0.25,
    });
  }, [inventory.toy, playTone, speak, useToy]);

  const handleConversationSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      const message = conversationInput.trim();

      if (!message) return;

      setConversationInput('');

      if (!userName) {
        const name = message
          .replace(/^(hi|hello|hey)\s+/i, '')
          .trim();

        const normalizedName =
          name.charAt(0).toUpperCase() + name.slice(1);

        setUserName(normalizedName);
        speak(
          `Nice to meet you, ${normalizedName}. I'm Barnaby.`,
        );

        return;
      }

      const reply = await generateAISupportReply({
        userName,
        transcript: message,
      });

      speak(reply, { pitch: 1.2 });
    },
    [
      conversationInput,
      speak,
      userName,
    ],
  );

  const handleVoiceInput = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    const recognition = createVoiceInput({
      onResult: async (transcript) => {
        setConversationInput('');

        const reply = await generateAISupportReply({
          userName: userName || 'friend',
          transcript,
        });

        speak(reply, { pitch: 1.2 });
      },

      onError: (message) => {
        speak(
          `I couldn't quite catch that. ${message || 'Try again.'}`,
        );
      },

      onEnd: () => {
        setIsListening(false);
        recognitionRef.current = null;
      },
    });

    if (!recognition) return;

    recognitionRef.current = recognition;
    setIsListening(true);

    try {
      recognition.start();
    } catch {
      setIsListening(false);
      recognitionRef.current = null;
    }
  }, [pet, speak, userName]);

  useEffect(() => {
    if (!isTalking) {
      setIsTalking(false);
      return undefined;
    }

    talkIntervalRef.current = window.setInterval(() => {
      setIsTalking((current) => !current);
    }, TALK_INTERVAL);

    return () => {
      clearInterval(talkIntervalRef.current);
    };
  }, [isTalking]);

  useEffect(() => {
    if (userName) {
      window.localStorage.setItem(
        'pawsitive-user-name',
        userName,
      );
    }
  }, [userName]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      decayVitals();
    }, 10000);

    return () => clearInterval(interval);
  }, [decayVitals]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();

      clearTimeout(danceTimeoutRef.current);
      clearTimeout(petTimeoutRef.current);
      clearInterval(talkIntervalRef.current);

      audioContextRef.current?.close();
    };
  }, []);

  const mood = getPetMood(pet);

  const avatarClasses = [
    'cat-avatar',
    isPetting && 'petting',
    isDancing && 'dancing',
    isListening && 'listening',
    isTalking && 'talking',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="pet-panel">
      <div className="pet-panel-header">
        <span>Lvl {pet.level}</span>
        <span>XP {pet.xp}/100</span>
      </div>

      <div className="pet-card">
        <div className="pet-scene">
          <button
            type="button"
            className={avatarClasses}
            onClick={petWithFeedback}
            aria-label="Pet Barnaby"
          >
            <img
              src={isTalking ? catTalking : catIdle}
              alt="Barnaby the orange emotional support cat"
              className="cat-real-image"
            />
          </button>
        </div>

        <h2>{pet.name}</h2>
        <span className="pet-mood">{mood}</span>

        <div className="pet-controls">
          <button
            type="button"
            className="secondary-button"
            onClick={triggerDance}
          >
            🎉 Dance
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={triggerComedyRoutine}
            disabled={isJokeLoading}
          >
            {isJokeLoading ? '😹 Thinking...' : '😹 Joke'}
          </button>

          {motionSupported && (
            <button
              type="button"
              className="secondary-button"
              onClick={requestPermission}
            >
              {motionActive ? 'Motion on' : 'Enable motion'}
            </button>
          )}

          <button
            type="button"
            className="secondary-button"
            onClick={handleVoiceInput}
            disabled={isListening}
          >
            {isListening ? '🎙️ Listening...' : '🎙️ Voice'}
          </button>
        </div>

        <form
          className="pet-conversation"
          onSubmit={handleConversationSubmit}
        >
          <input
            type="text"
            value={conversationInput}
            onChange={(event) =>
              setConversationInput(event.target.value)
            }
            placeholder={
              userName
                ? `Talk to Barnaby...`
                : 'Tell Barnaby your name...'
            }
            aria-label="Talk to Barnaby"
          />

          <button
            type="submit"
            className="primary-button small"
          >
            Talk
          </button>
        </form>
      </div>

      <div className="pet-lower-grid">
        <section className="stats-card">
          <div className="section-heading">
            <span>Wellness</span>
          </div>

          <PetStat
            label="Hunger"
            value={pet.hunger}
            className="hunger-fill"
          />

          <PetStat
            label="Happiness"
            value={pet.happiness}
            className="happiness-fill"
          />

          <PetStat
            label="Energy"
            value={pet.energy}
            className="energy-fill"
          />
        </section>

        <section className="inventory-card">
          <div className="section-heading">
            <span>Pantry inventory</span>
          </div>

          <div className="inventory-actions">
            <button
              type="button"
              className="action-button"
              onClick={() => handleFeed('apple')}
              disabled={!inventory.apple}
            >
              🍎 Apple
              <span>{inventory.apple || 0}</span>
            </button>

            <button
              type="button"
              className="action-button"
              onClick={() => handleFeed('cake')}
              disabled={!inventory.cake}
            >
              🍰 Cake
              <span>{inventory.cake || 0}</span>
            </button>

            <button
              type="button"
              className="action-button"
              onClick={handleToy}
              disabled={!inventory.toy}
            >
              🧸 Toy
              <span>{inventory.toy || 0}</span>
            </button>
          </div>
        </section>
      </div>

      <div
        className={`motion-status ${
          motionSupported ? 'active' : 'disabled'
        }`}
      >
        <span>Motion level</span>
        <strong>
          {motionSupported
            ? Math.round(motionValue)
            : 'N/A'}
        </strong>
      </div>
    </div>
  );
}

function PetStat({ label, value, className }) {
  return (
    <div className="stat-row">
      <div className="stat-label-row">
        <span>{label}</span>
        <strong>{Math.round(value)}%</strong>
      </div>

      <div className="progress-bar">
        <span
          className={className}
          style={{
            width: `${Math.min(100, Math.max(0, value))}%`,
          }}
        />
      </div>
    </div>
  );
}