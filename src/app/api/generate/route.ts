import { NextRequest, NextResponse } from 'next/server';
import { generateContent, GenerationType, isAIConfigured } from '@/lib/ai';
import { z } from 'zod';

const generateSchema = z.object({
  type: z.enum(['reply', 'quote']),
  originalTweet: z.string().optional(),
  fullContext: z.string().optional(),
  quotedTweet: z.string().optional().nullable(),
  quotedTweetAuthor: z.string().optional().nullable(),
});

export async function POST(request: NextRequest) {
  try {
    if (!isAIConfigured()) {
      return NextResponse.json(
        { error: 'GROQ_API_KEY not set. Add it to your .env.local file.' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const validation = generateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validation.error.errors },
        { status: 400 }
      );
    }

    const { type, originalTweet, fullContext, quotedTweet, quotedTweetAuthor } = validation.data;

    const result = await generateContent({
      type: type as GenerationType,
      originalTweet,
      fullContext,
      quotedTweet,
      quotedTweetAuthor,
    });

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({ text: result.text, tokensUsed: result.tokensUsed });
  } catch (error) {
    console.error('Generate API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
