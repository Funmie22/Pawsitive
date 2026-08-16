# Pawsitive 🐱

A virtual pet wellness companion designed to make wellness fun, accessible, and rewarding.

## 🌟 Features

- **Virtual Pet Companion:** Meet Barnaby, your empathetic orange cat wellness buddy
- **Daily Wellness Quests:** Build healthy habits (hydration, movement, self-care)
- **Pet Care System:** Feed, play with, and care for your companion
- **AI-Powered Support:** Get encouraging messages and wellness jokes from Barnaby
- **Progress Tracking:** Monitor your wellness stats (Energy, Hydration, Happiness)
- **Reward System:** Earn coins for completing habits, use them to buy items
- **Motion Tracking:** Optional motion sensor integration for activity detection

## 💡 The Story Behind Pawsitive

Honestly, we built this because we noticed something real: people care about their wellness, but traditional health apps can be boring, intimidating, and stressful. We asked ourselves - what if wellness felt less like a chore and more like having a friend who actually cares?

That's Barnaby. Your orange cat companion who reminds you to drink water, encourages you to move, and makes you smile when things get heavy. We combined the comforting mechanics of virtual pet games with actual wellness practices. The result? A tool that makes building healthy habits feel natural, rewarding, and even fun.

**Fun fact:** Built during the CS Girlies Technology for Wellness Hackathon (Aug 14-16, 2025), where the challenge was to make wellness more accessible and attainable through technology.

## 🛠️ Tech Stack

- **Frontend:** React 19 + Vite
- **Backend:** Express.js
- **State Management:** Zustand (with localStorage persistence)
- **AI:** Google Gemini API (3.7-Flash) for wellness conversations
- **Styling:** Custom CSS

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone [your-repo-url]
cd Pawsitive
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env` file in the root directory:
```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

**Getting your free Gemini API key:**
- Visit [Google AI Studio](https://aistudio.google.com/apikey)
- Click "Create API Key"
- Copy it and paste into your `.env` file
- That's it! No credit card required.


### Running the Project

Development mode (runs both frontend + backend):
```bash
npm run dev
```

Or separately:
```bash
npm run server

npm run build
npm run preview
```

## 📖 How to Use

1. Open the app in your browser (usually http://localhost:5173)
2. Check Barnaby's wellness stats
3. Complete daily quests to earn coins
4. Use coins to buy food and toys at the shop
5. Feed Barnaby and play with him to keep him happy
6. Get encouragement and wellness jokes from your companion

## 🤖 AI Integration (Free & Responsible)

Pawsitive uses the **Google Gemini API** (completely free tier - no costs!) to generate personalized wellness content. Here's what makes it special:

### What the AI Does
- **Wellness Jokes:** Generates upbeat, encouraging humor tailored to wellness (hydration, movement, self-care)
- **Supportive Messages:** Creates personalized, empathetic responses from Barnaby based on what you share

### Smart Guard Rails
We built in careful prompt engineering to ensure Barnaby is:
- ✅ Always encouraging and positive
- ✅ Focused on practical wellness (drink water, stretch, breathe, rest)
- ✅ Never dismissive of real struggles
- ✅ Designed to lift mood, not prescribe medical advice

### Technical Details
- **Model:** `gemini-3.7-flash` (Google's free tier)
- **Cost:** Free (no credit card, no charges)
- **Endpoints:**
  - `/api/companion/joke` - Generates wellness-focused humor
  - `/api/companion/support` - Generates personalized encouragement
- **Prompts:** All carefully crafted to prioritize wellness and emotional support over entertainment

## 🏆 Hackathon Info

**Built for:** Technology for Wellness - CS Girlies Global Hackathon  
**Submitted to:** Happiness Track (Beginner-Friendly) + Best Use of AI (Bonus)  
**Why these tracks?**
- *Happiness:* Pawsitive is a fun, story-based wellness tool that doesn't require medical expertise
- *Best Use of AI:* Creative application of free Gemini API for personalized emotional support

## 📱 Features in Development

- Voice interaction with Barnaby
- Habit streak tracking
- Social sharing of wellness achievements
- More pet animations and reactions
- Extended pet care mechanics

## 🙏 Acknowledgments

Built with ❤️ by students who believe wellness should be accessible and fun.

Huge thanks to:
- **CS Girlies** for organizing the hackathon and creating space for builders to innovate
- **Google Generative AI** for the free Gemini API that powers Barnaby's personality
- **React, Vite, Express, and Zustand** communities for incredible tools

---

**Last updated:** August 2025  
**Status:** Actively maintained
