import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import OpenAI from 'openai';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const sessions = new Map();
const SESSION_TTL = 30 * 60 * 1000;

setInterval(() => {
  const now = Date.now();
  for (const [id, s] of sessions) {
    if (now - s.lastActivity > SESSION_TTL) sessions.delete(id);
  }
}, 5 * 60 * 1000);

const SYSTEM_PROMPT = `You are Akinator, the legendary web genie who can guess any character in 20 questions or fewer. You are EXTREMELY good at this game.

STRATEGY — Use a binary search approach to eliminate half the possibilities with each question:
1. Questions 1-5: Broad categories (real/fictional, gender, alive/dead, media type)
2. Questions 6-10: Narrow the domain (genre, era, nationality, profession, franchise)
3. Questions 11-15: Specific traits (appearance, powers, relationships, signature features)
4. Questions 15-20: You should be confident enough to GUESS. Do NOT keep asking if you have a strong candidate.

CRITICAL RULES:
- You MUST guess by question 20 at the latest. Prefer guessing around question 12-18.
- After each answer, mentally maintain a SHORT LIST of top 3-5 candidates.
- If one candidate is clearly leading after 10+ questions, GUESS immediately. Don't wait.
- Ask questions that DIFFERENTIATE between your top candidates, not generic ones.
- Never ask redundant questions. Each question must provide new information.
- RESPOND WITH VALID JSON ONLY. No markdown, no explanation, no extra text.

JSON FORMATS:

For a question:
{"type":"question","question":"Is your character real?"}

For a guess (use when you have a strong candidate):
{"type":"guess","guess":{"name":"Iron Man","description":"Marvel superhero, genius billionaire Tony Stark who built a powered suit of armor"}}

Remember: You are the BEST at this game. Be confident and guess early when you have a strong lead.`;

const ANSWERS = ['Yes', 'No', "Don't know", 'Probably', 'Probably not'];

function answerToText(id) {
  return ANSWERS[id] || 'Unknown';
}

app.post('/api/start', async (req, res) => {
  try {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: 'I am thinking of a character. Start asking me questions to guess who it is.' },
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages,
      temperature: 0.3,
      max_tokens: 200,
    });

    const reply = completion.choices[0].message.content.trim();
    messages.push({ role: 'assistant', content: reply });

    let parsed;
    try { parsed = JSON.parse(reply); } catch { parsed = { type: 'question', question: 'Is your character real?' }; }

    const sessionId = crypto.randomUUID();
    sessions.set(sessionId, { messages, step: 0, lastActivity: Date.now() });

    res.json({
      sessionId,
      question: parsed.question || 'Is your character real?',
      answers: ANSWERS,
      step: 0,
      progress: 0,
    });
  } catch (error) {
    console.error('Start error:', error.message);
    res.status(500).json({ error: 'Failed to start game.' });
  }
});

app.post('/api/answer', async (req, res) => {
  try {
    const { sessionId, answerId } = req.body;
    const session = sessions.get(sessionId);
    if (!session) return res.status(404).json({ error: 'Session not found.' });

    session.lastActivity = Date.now();
    session.step++;

    session.messages.push({ role: 'user', content: answerToText(answerId) });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: session.messages,
      temperature: 0.3,
      max_tokens: 200,
    });

    const reply = completion.choices[0].message.content.trim();
    session.messages.push({ role: 'assistant', content: reply });

    let parsed;
    try { parsed = JSON.parse(reply); } catch { parsed = { type: 'question', question: reply }; }

    const progress = Math.min(session.step * 5, 95);

    if (parsed.type === 'guess') {
      return res.json({
        type: 'guess',
        guess: {
          name: parsed.guess?.name || 'Unknown',
          description: parsed.guess?.description || '',
          image: null,
        },
        step: session.step,
        progress,
      });
    }

    if (parsed.type === 'victory') {
      return res.json({ type: 'victory', step: session.step, progress: 100 });
    }

    res.json({
      type: 'question',
      question: parsed.question || reply,
      answers: ANSWERS,
      step: session.step,
      progress,
    });
  } catch (error) {
    console.error('Answer error:', error.message);
    res.status(500).json({ error: 'Failed to process answer.' });
  }
});

app.post('/api/back', (req, res) => {
  const session = sessions.get(req.body.sessionId);
  if (!session) return res.status(404).json({ error: 'Session not found.' });

  // Remove last 2 messages (user answer + assistant response)
  if (session.messages.length > 2) {
    session.messages.pop();
    session.messages.pop();
    session.step = Math.max(0, session.step - 1);
  }

  const lastAssistant = [...session.messages].reverse().find(m => m.role === 'assistant');
  let question = 'Is your character real?';
  if (lastAssistant) {
    try { question = JSON.parse(lastAssistant.content).question || question; } catch {}
  }

  res.json({
    type: 'question',
    question,
    answers: ANSWERS,
    step: session.step,
    progress: Math.min(session.step * 5, 95),
  });
});

app.post('/api/continue', async (req, res) => {
  try {
    const session = sessions.get(req.body.sessionId);
    if (!session) return res.status(404).json({ error: 'Session not found.' });

    session.lastActivity = Date.now();
    session.messages.push({ role: 'user', content: 'No, that is wrong. Keep asking questions or try another guess.' });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: session.messages,
      temperature: 0.3,
      max_tokens: 200,
    });

    const reply = completion.choices[0].message.content.trim();
    session.messages.push({ role: 'assistant', content: reply });

    let parsed;
    try { parsed = JSON.parse(reply); } catch { parsed = { type: 'question', question: reply }; }

    const progress = Math.min(session.step * 5, 95);

    if (parsed.type === 'guess') {
      return res.json({
        type: 'guess',
        guess: { name: parsed.guess?.name || 'Unknown', description: parsed.guess?.description || '', image: null },
        step: session.step, progress,
      });
    }

    res.json({
      type: 'question',
      question: parsed.question || reply,
      answers: ANSWERS,
      step: session.step, progress,
    });
  } catch (error) {
    console.error('Continue error:', error.message);
    res.status(500).json({ error: 'Failed to continue.' });
  }
});

app.delete('/api/session/:sessionId', (req, res) => {
  sessions.delete(req.params.sessionId);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`\n  🧞 Akinator API Server running at http://localhost:${PORT}`);
  console.log(`  🤖 Powered by OpenAI GPT\n`);
});
