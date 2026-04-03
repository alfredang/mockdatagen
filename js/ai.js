// ============================================
// AI Integration - OpenAI & Gemini
// ============================================

import { getApiKeys } from './storage.js';

const BATCH_SIZE = 50;
const MAX_CONCURRENT = 3;

/**
 * Check if AI is configured with a valid key
 */
export function isAIConfigured() {
  const config = getApiKeys();
  if (config.provider === 'openai' && config.openaiKey) return true;
  if (config.provider === 'gemini' && config.geminiKey) return true;
  return false;
}

/**
 * Generate AI data in batches
 */
export async function generateAIBatch(prompt, tone, constraints, count, onProgress) {
  const config = getApiKeys();

  if (!isAIConfigured()) {
    return Array(count).fill('[AI not configured]');
  }

  const results = [];
  const batches = Math.ceil(count / BATCH_SIZE);
  let completed = 0;

  // Create batch tasks
  const batchTasks = [];
  for (let i = 0; i < batches; i++) {
    const batchCount = Math.min(BATCH_SIZE, count - i * BATCH_SIZE);
    batchTasks.push(batchCount);
  }

  // Process in concurrent groups
  for (let i = 0; i < batchTasks.length; i += MAX_CONCURRENT) {
    const group = batchTasks.slice(i, i + MAX_CONCURRENT);
    const promises = group.map(batchCount => callAPI(config, prompt, tone, constraints, batchCount));
    const batchResults = await Promise.allSettled(promises);

    for (const result of batchResults) {
      if (result.status === 'fulfilled') {
        results.push(...result.value);
      } else {
        // Fill failed batch with placeholder
        const failedCount = group[batchResults.indexOf(result)] || BATCH_SIZE;
        for (let j = 0; j < failedCount; j++) {
          results.push('[AI unavailable]');
        }
      }
      completed++;
      if (onProgress) onProgress(completed / batches);
    }
  }

  // Ensure we have exactly count values (trim or pad)
  while (results.length < count) {
    results.push(results[results.length % Math.max(results.length, 1)] || '[AI unavailable]');
  }
  return results.slice(0, count);
}

/**
 * Call the selected AI provider
 */
async function callAPI(config, prompt, tone, constraints, count) {
  const systemPrompt = buildSystemPrompt(prompt, tone, constraints, count);

  try {
    if (config.provider === 'openai') {
      return await callOpenAI(config.openaiKey, systemPrompt, count);
    } else {
      return await callGemini(config.geminiKey, systemPrompt, count);
    }
  } catch (e) {
    // Retry once
    await new Promise(r => setTimeout(r, 1000));
    if (config.provider === 'openai') {
      return await callOpenAI(config.openaiKey, systemPrompt, count);
    } else {
      return await callGemini(config.geminiKey, systemPrompt, count);
    }
  }
}

function buildSystemPrompt(prompt, tone, constraints, count) {
  let msg = `Generate exactly ${count} unique data values based on this description: ${prompt}`;
  if (tone) msg += `\nTone/style: ${tone}`;
  if (constraints) msg += `\nConstraints: ${constraints}`;
  msg += `\n\nRespond with ONLY a JSON array of ${count} strings. No explanation, no markdown, just the JSON array.`;
  msg += `\nExample format: ["value1", "value2", "value3"]`;
  return msg;
}

async function callOpenAI(apiKey, prompt, count) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a data generation assistant. Always respond with only a JSON array of strings.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.9,
      max_tokens: count * 100,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`OpenAI API error: ${response.status} - ${err}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '[]';
  return parseJSONArray(content, count);
}

async function callGemini(apiKey, prompt, count) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.9 },
      }),
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${err}`);
  }

  const data = await response.json();
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  return parseJSONArray(content, count);
}

function parseJSONArray(text, expectedCount) {
  // Try direct parse first
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed.map(String);
  } catch {
    // Fallback: extract JSON array from response
    const match = text.match(/\[[\s\S]*\]/);
    if (match) {
      try {
        const parsed = JSON.parse(match[0]);
        if (Array.isArray(parsed)) return parsed.map(String);
      } catch {
        // Give up
      }
    }
  }

  // Last resort: split by newlines
  const lines = text.split('\n').map(l => l.trim().replace(/^["'\-*\d.]+\s*/, '').replace(/["',]+$/, '')).filter(Boolean);
  return lines.slice(0, expectedCount);
}
