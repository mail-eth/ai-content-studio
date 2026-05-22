const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());

const MIMO_API_KEY = process.env.MIMO_API_KEY;
const MIMO_BASE_URL = 'https://api.xiaomimimo.com/v1';

// Generate blog post
app.post('/api/generate/blog', async (req, res) => {
  try {
    const { topic, keywords, tone } = req.body;
    
    const response = await axios.post(`${MIMO_BASE_URL}/chat/completions`, {
      model: 'mimo-v2-pro',
      messages: [{
        role: 'system',
        content: `You are a professional content writer. Write SEO-optimized blog posts in ${tone || 'professional'} tone.`
      }, {
        role: 'user',
        content: `Write a comprehensive blog post about: ${topic}\nKeywords: ${keywords || 'N/A'}\nInclude: title, introduction, main sections, conclusion.`
      }],
      temperature: 0.7,
      max_tokens: 3000
    }, {
      headers: { 'Authorization': `Bearer ${MIMO_API_KEY}` }
    });

    res.json({ success: true, content: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate social media post
app.post('/api/generate/social', async (req, res) => {
  try {
    const { platform, topic, hashtags } = req.body;
    
    const platformLimits = {
      twitter: '280 characters',
      linkedin: '1-2 paragraphs, professional',
      instagram: 'engaging caption with emojis',
      facebook: 'conversational, 2-3 paragraphs'
    };

    const response = await axios.post(`${MIMO_BASE_URL}/chat/completions`, {
      model: 'mimo-v2-pro',
      messages: [{
        role: 'system',
        content: `You are a social media expert. Create engaging ${platform} posts.`
      }, {
        role: 'user',
        content: `Create a ${platform} post about: ${topic}\nFormat: ${platformLimits[platform]}\nHashtags: ${hashtags || 'suggest relevant ones'}`
      }],
      temperature: 0.8,
      max_tokens: 500
    }, {
      headers: { 'Authorization': `Bearer ${MIMO_API_KEY}` }
    });

    res.json({ success: true, content: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Rewrite content
app.post('/api/rewrite', async (req, res) => {
  try {
    const { content, style } = req.body;
    
    const response = await axios.post(`${MIMO_BASE_URL}/chat/completions`, {
      model: 'mimo-v2-pro',
      messages: [{
        role: 'system',
        content: `You are an expert editor. Rewrite content in ${style || 'improved'} style while preserving meaning.`
      }, {
        role: 'user',
        content: `Rewrite this:\n${content}`
      }],
      temperature: 0.6,
      max_tokens: 2000
    }, {
      headers: { 'Authorization': `Bearer ${MIMO_API_KEY}` }
    });

    res.json({ success: true, content: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log('🎨 AI Content Studio running on http://localhost:3000');
  console.log('✨ Powered by Xiaomi MiMo API');
});
