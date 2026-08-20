require('dotenv').config();
const express = require('express');
const path = require('path');
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// NVIDIA's API (build.nvidia.com / NIM) is OpenAI-compatible, so we just
// point the OpenAI SDK at NVIDIA's base URL and use an NVIDIA-hosted model.
const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

const MODEL = process.env.NVIDIA_MODEL || 'meta/llama-3.1-8b-instruct';

// In-memory conversation (single global thread — intentionally simple).
// This is a good seam for a Spec-Driven Development feature: e.g. per-user
// history, saved conversations, clearing history, exporting a transcript, etc.
let conversation = [
  {
    role: 'system',
    content: 'You are a helpful, concise assistant.',
  },
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/messages', (req, res) => {
  // Return only user/assistant turns, hide the system prompt.
  res.json(conversation.filter((m) => m.role !== 'system'));
});

app.post('/api/clear', (req, res) => {
  conversation = [
    {
      role: 'system',
      content: 'You are a helpful, concise assistant.',
    },
  ];
  res.json({ success: true, message: 'Conversation cleared' });
});

app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'A non-empty "message" string is required.' });
  }

  conversation.push({ role: 'user', content: message });

  try {
    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: conversation,
    });

    const reply = completion.choices[0].message.content;
    conversation.push({ role: 'assistant', content: reply });

    res.json({ reply });
  } catch (err) {
    console.error('OpenAI API error:', err.message);
    res.status(500).json({ error: 'Something went wrong talking to the model.' });
  }
});

app.listen(PORT, () => {
  console.log(`Simple LLM Chat running at http://localhost:${PORT}`);
});
