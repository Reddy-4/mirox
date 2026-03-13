// Mirox Extension Background Service Worker
// Open Source — uses your own Groq API key, stores everything locally

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

// Storage helpers
async function get(keys) {
  return new Promise(resolve => chrome.storage.local.get(keys, resolve));
}
async function set(data) {
  return new Promise(resolve => chrome.storage.local.set(data, resolve));
}

// Call Groq directly from extension background
async function callGroq(apiKey, systemPrompt, userPrompt) {
  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.85,
      max_tokens: 300,
      top_p: 0.9,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `Groq API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || '';
}

function buildSystemPrompt() {
  return `You are a social media ghostwriter. Write engaging, natural tweets.

IMPORTANT - Context Awareness:
- You may receive FULL CONTEXT including: the main tweet, any quoted tweet, and top replies.
- Use this to understand the VIBE, HUMOR, and TONE of the conversation.
- Match the energy of the thread.

Constraints:
- Keep it under 280 characters.
- NO hashtags unless specifically asked.
- NO emojis unless specifically asked.
- NO robotic intros like "Here is a reply" or "As requested".
- Sound human. Be conversational, authentic, engaging.`;
}

function buildUserPrompt(type, tweetText, fullContext, quotedTweet, quotedAuthor, userPrompt) {
  let prompt = '';

  if (fullContext) {
    prompt = `FULL CONVERSATION CONTEXT:\n${fullContext}\n\n`;
  }

  if (type === 'reply') {
    if (!fullContext) {
      prompt = `Write a reply to this tweet:\n\n"${tweetText}"`;
    } else {
      prompt += `Write a REPLY to the main tweet above.`;
    }
    if (quotedTweet && !fullContext) {
      prompt += `\n\nThis tweet quotes: "${quotedTweet}" by ${quotedAuthor || 'someone'}.`;
    }
  } else if (type === 'quote') {
    if (!fullContext) {
      prompt = `Write a quote tweet for:\n\n"${tweetText}"`;
    } else {
      prompt += `Write a QUOTE TWEET for the main tweet above.`;
    }
  }

  if (userPrompt) {
    prompt += `\n\nDirection: ${userPrompt}`;
  }

  prompt += '\n\nRespond with ONLY the tweet text, nothing else.';
  return prompt;
}

// Increment local generation count
async function incrementCount() {
  const { generationCount = 0 } = await get(['generationCount']);
  await set({ generationCount: generationCount + 1 });
  return generationCount + 1;
}

// Message handler
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GENERATE') {
    const { type, tweetText, fullContext, quotedTweet, quotedAuthor, userPrompt } = message.payload;

    get(['groqApiKey']).then(async ({ groqApiKey }) => {
      if (!groqApiKey) {
        sendResponse({ error: 'No API key set. Open the Mirox popup and add your Groq API key.' });
        return;
      }

      try {
        const system = buildSystemPrompt();
        const user = buildUserPrompt(type, tweetText, fullContext, quotedTweet, quotedAuthor, userPrompt);
        let text = await callGroq(groqApiKey, system, user);

        // Clean up
        text = text
          .replace(/^["']|["']$/g, '')
          .replace(/^(Here'?s?|This is|I'd say|How about|Try this:?)\s*/i, '')
          .trim();

        if (text.length > 280) {
          text = text.substring(0, 277) + '...';
        }

        const count = await incrementCount();
        sendResponse({ text, count });
      } catch (err) {
        sendResponse({ error: err.message || 'Generation failed' });
      }
    });

    return true; // async response
  }

  if (message.type === 'GET_STATUS') {
    get(['groqApiKey', 'generationCount']).then(({ groqApiKey, generationCount = 0 }) => {
      sendResponse({ hasKey: !!groqApiKey, count: generationCount });
    });
    return true;
  }

  if (message.type === 'SAVE_KEY') {
    set({ groqApiKey: message.key }).then(() => {
      sendResponse({ success: true });
    });
    return true;
  }

  if (message.type === 'CLEAR_KEY') {
    chrome.storage.local.remove('groqApiKey', () => {
      sendResponse({ success: true });
    });
    return true;
  }
});
