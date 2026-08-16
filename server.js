import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

const FALLBACK_JOKES = [
  'Why did Barnaby drink water before his nap? Because even cats need to stay paws-itively hydrated.',
  'I told my to-do list I needed a break. It said, “Fine, but make it a small one.” Very rude.',
  'What does Barnaby call a five-minute stretch? A paws-and-reflect moment.',
  'I wanted to chase my worries away, but apparently they run faster than I do.',
  'Today’s wellness plan: hydrate, stretch, breathe, and pretend the laundry cannot see me.',
];

const randomFallbackJoke = () => FALLBACK_JOKES[Math.floor(Math.random() * FALLBACK_JOKES.length)];

app.use(cors());
app.use(express.json());

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({
      joke: randomFallbackJoke(),
      error: 'Malformed JSON payload.',
    });
  }

  return res.status(500).json({
    joke: randomFallbackJoke(),
    error: 'Internal server error.',
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Pawsitive API is running' });
});

app.post('/api/companion/joke', async (req, res) => {
  const { userName = 'friend' } = req.body || {};
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.json({ joke: randomFallbackJoke() });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.7-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Write one short, upbeat, human-sounding wellness joke for an emotional-support cat companion. Keep it clean, gentle, and encouraging. User name: ${userName}. Make it feel like a caring conversation, not a meme. Return only the joke text, no preamble, no markdown, no quotation marks.`,
                },
              ],
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Gemini request failed: ${response.status} ${text}`);
    }

    const data = await response.json();
    const generatedText = data?.candidates?.[0]?.content?.parts
      ?.map((part) => part?.text || '')
      .join('')
      .trim();

    if (generatedText) {
      return res.json({
        joke: generatedText
          .replace(/^\s*(Sure|Here is|Here's|Of course|Absolutely)\s*[:.-]?\s*/i, '')
          .replace(/^\s*[-*•\d.\s]+/, '')
          .trim(),
      });
    }

    return res.json({ joke: randomFallbackJoke() });
  } catch (error) {
    console.warn('Falling back to local joke generator:', error);
    return res.json({ joke: randomFallbackJoke() });
  }
});

app.post('/api/companion/support', async (req, res) => {
  const { userName = 'friend', message = '' } = req.body || {};
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || !message.trim()) {
    return res.json({ reply: 'I\'m here with you, ' + userName + '.' });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.7-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `You are Barnaby, a warm, empathetic, and kind orange cat emotional support companion. The user just said: "${message.trim()}"

Your response should be:
- Warm and genuinely supportive
- Empathetic and understanding
- Address them by name: ${userName}
- Provide practical, actionable suggestions (hydrate, rest, movement, breathing, or reaching out to someone)
- Keep it concise but heartfelt
- Never dismiss their feelings
- Show you're listening and you care
- Be like a caring friend, not clinical or robotic

Respond with just the supportive message text, no quotes, no preamble.`,
                },
              ],
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Gemini request failed: ${response.status} ${text}`);
    }

    const data = await response.json();
    const generatedText = data?.candidates?.[0]?.content?.parts
      ?.map((part) => part?.text || '')
      .join('')
      .trim();

    if (generatedText) {
      return res.json({
        reply: generatedText
          .replace(/^\s*(Sure|Here is|Here's|Of course|Absolutely)\s*[:.-]?\s*/i, '')
          .replace(/^\s*["']/g, '')
          .replace(/["']\s*$/g, '')
          .trim(),
      });
    }

    return res.json({ reply: 'I\'m here with you, ' + userName + '. Let\'s take this one step at a time.' });
  } catch (error) {
    console.warn('Falling back to simple support message:', error);
    return res.json({ reply: 'I\'m here with you, ' + userName + '. Let\'s take this one step at a time.' });
  }
});

app.listen(PORT, () => {
  console.log(`Pawsitive backend running on http://localhost:${PORT}`);
});
