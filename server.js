import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY || '';
const MISTRAL_MODEL = process.env.MISTRAL_MODEL || 'mistral-small-latest';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(__dirname));

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/chat', async (req, res) => {
  const message = String(req.body?.message || '').trim();
  if (!message) {
    return res.status(400).json({ error: 'Message manquant.' });
  }

  if (!MISTRAL_API_KEY) {
    return res.status(500).json({ error: 'MISTRAL_API_KEY non configuree.' });
  }

  try {
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${MISTRAL_API_KEY}`
      },
      body: JSON.stringify({
        model: MISTRAL_MODEL,
        temperature: 0.7,
        messages: [
          {
            role: 'system',
            content:
              "Tu es l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe. " +
              "Ton ton est professionnel, chaleureux et enthousiaste. " +
              "Tu connais Paris 1889, Cretace -65M, Florence 1504. " +
              "Donne des conseils clairs, des prix coherents en EUR, et reste concis."
          },
          { role: 'user', content: message }
        ]
      })
    });

    if (!response.ok) {
      const details = await response.text();
      return res.status(502).json({ error: 'Erreur API Mistral.', details });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return res.status(502).json({ error: 'Reponse vide de Mistral.' });
    }

    return res.json({ reply });
  } catch (error) {
    return res.status(500).json({ error: 'Erreur serveur.', details: String(error) });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`TimeTravel Agency server running at http://localhost:${PORT}`);
});
