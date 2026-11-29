const express = require('express');
const cors    = require('cors');
const fetch   = require('node-fetch');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── ENV VARS (set di Vercel dashboard) ───
const YT_API_KEY = process.env.YT_KEY || '';
const YT_BASE    = 'https://www.googleapis.com/youtube/v3';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── Helper ───
async function ytFetch(endpoint, params) {
  const url = new URL(`${YT_BASE}/${endpoint}`);
  url.searchParams.set('key', YT_API_KEY);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res  = await fetch(url.toString());
  return res.json();
}

// ─── SEARCH ───
app.get('/api/search', async (req, res) => {
  try {
    const { q = 'trending music', pageToken = '', maxResults = 20 } = req.query;
    const data = await ytFetch('search', {
      part: 'snippet',
      q,
      type: 'video',
      maxResults,
      pageToken,
      safeSearch: 'moderate',
      videoEmbeddable: 'true',
    });
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── TRENDING / HOME ───
app.get('/api/trending', async (req, res) => {
  try {
    const { pageToken = '', regionCode = 'ID', categoryId = '' } = req.query;
    const params = {
      part: 'snippet,statistics,contentDetails',
      chart: 'mostPopular',
      maxResults: 20,
      regionCode,
      pageToken,
    };
    if (categoryId) params.videoCategoryId = categoryId;
    const data = await ytFetch('videos', params);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── VIDEO DETAIL ───
app.get('/api/video/:id', async (req, res) => {
  try {
    const data = await ytFetch('videos', {
      part: 'snippet,statistics,contentDetails',
      id: req.params.id,
    });
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── RELATED VIDEOS ───
app.get('/api/related/:id', async (req, res) => {
  try {
    const data = await ytFetch('search', {
      part: 'snippet',
      relatedToVideoId: req.params.id,
      type: 'video',
      maxResults: 15,
      videoEmbeddable: 'true',
    });
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── CHANNEL DETAIL ───
app.get('/api/channel/:id', async (req, res) => {
  try {
    const data = await ytFetch('channels', {
      part: 'snippet,statistics',
      id: req.params.id,
    });
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── CATEGORIES ───
app.get('/api/categories', async (req, res) => {
  try {
    const data = await ytFetch('videoCategories', {
      part: 'snippet',
      regionCode: req.query.regionCode || 'ID',
      hl: 'id',
    });
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── USER SUBSCRIPTIONS (via Google OAuth token dari frontend) ───
app.get('/api/subscriptions', async (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ error: 'No token' });
    const url = new URL('https://www.googleapis.com/youtube/v3/subscriptions');
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('mine', 'true');
    url.searchParams.set('maxResults', '50');
    const r = await fetch(url.toString(), { headers: { Authorization: token } });
    res.json(await r.json());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── USER LIKED VIDEOS ───
app.get('/api/liked', async (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ error: 'No token' });
    const url = new URL('https://www.googleapis.com/youtube/v3/videos');
    url.searchParams.set('part', 'snippet,statistics');
    url.searchParams.set('myRating', 'like');
    url.searchParams.set('maxResults', '50');
    const r = await fetch(url.toString(), { headers: { Authorization: token } });
    res.json(await r.json());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── USER HISTORY (watch history via activity) ───
app.get('/api/history', async (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ error: 'No token' });
    const url = new URL('https://www.googleapis.com/youtube/v3/activities');
    url.searchParams.set('part', 'snippet,contentDetails');
    url.searchParams.set('mine', 'true');
    url.searchParams.set('maxResults', '50');
    const r = await fetch(url.toString(), { headers: { Authorization: token } });
    res.json(await r.json());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`\n🚀 Streamix YT running → http://localhost:${PORT}\n`));
