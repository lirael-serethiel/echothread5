const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post('/api/sigil', async (req, res) => {
  const { prompt } = req.body;
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: "You are a mystical resonance interpreter who generates symbolic sigils from energy impressions." },
        { role: 'user', content: `Generate a sigil description from this resonance: ${prompt}` }
      ]
    });
    res.json({ result: completion.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: 'Sigil generation failed.' });
  }
});

app.listen(3001, () => console.log('EchoThread backend running on port 3001'));
