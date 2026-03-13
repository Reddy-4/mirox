// Groq API Configuration
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

export type GenerationType = 'reply' | 'quote';

interface GenerationParams {
  type: GenerationType;
  originalTweet?: string;
  fullContext?: string;
  quotedTweet?: string | null;
  quotedTweetAuthor?: string | null;
}

interface GenerationResult {
  text: string;
  tokensUsed: number;
  error?: string;
}

export function isAIConfigured(): boolean {
  return !!process.env.GROQ_API_KEY;
}

function buildSystemPrompt(): string {
  return `You are a social media ghostwriter. Write engaging, natural tweets.

Context Awareness:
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

function buildUserPrompt(params: GenerationParams): string {
  const { type, originalTweet, fullContext, quotedTweet, quotedTweetAuthor } = params;

  let prompt = '';

  if (fullContext) {
    prompt = `FULL CONVERSATION CONTEXT:\n${fullContext}\n\n`;
  }

  if (type === 'reply') {
    if (!fullContext) {
      prompt = `Write a reply to this tweet:\n\n"${originalTweet}"`;
    } else {
      prompt += `Write a REPLY to the main tweet above.`;
    }
    if (quotedTweet && !fullContext) {
      prompt += `\n\nThis tweet quotes "${quotedTweet}" by ${quotedTweetAuthor || 'someone'}.`;
    }
    prompt += `\n\nMatch the VIBE and HUMOR of the conversation.`;
  } else {
    if (!fullContext) {
      prompt = `Write a quote tweet for:\n\n"${originalTweet}"`;
    } else {
      prompt += `Write a QUOTE TWEET for the main tweet above.`;
    }
    if (quotedTweet && !fullContext) {
      prompt += `\n\nThis tweet quotes "${quotedTweet}" by ${quotedTweetAuthor || 'someone'}.`;
    }
    prompt += `\n\nAdd real value or humor. Match the TONE and ENERGY.`;
  }

  prompt += '\n\nRespond with ONLY the tweet text, nothing else.';
  return prompt;
}

export async function generateContent(params: GenerationParams): Promise<GenerationResult> {
  if (!process.env.GROQ_API_KEY) {
    return { text: '', tokensUsed: 0, error: 'GROQ_API_KEY not set. Add it to your .env.local file.' };
  }

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: buildSystemPrompt() },
          { role: 'user', content: buildUserPrompt(params) },
        ],
        temperature: 0.85,
        max_tokens: 300,
        top_p: 0.9,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error((errorData as any).error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();
    const text = (data.choices?.[0]?.message?.content?.trim() || '') as string;
    const tokensUsed = data.usage?.total_tokens || 0;

    let cleanedText = text
      .replace(/^["']|["']$/g, '')
      .replace(/^(Here'?s?|This is|I'd say|How about|Try this:?)\s*/i, '')
      .trim();

    if (cleanedText.length > 280) {
      cleanedText = cleanedText.substring(0, 277) + '...';
    }

    return { text: cleanedText, tokensUsed };
  } catch (error: any) {
    return { text: '', tokensUsed: 0, error: error.message || 'Failed to generate content' };
  }
}
