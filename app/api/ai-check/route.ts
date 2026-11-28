import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is missing in Vercel Environment Variables.' },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No photo uploaded.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const base64Data = Buffer.from(bytes).toString('base64');

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: [
        {
          role: 'user',
          parts: [
            {
              inlineData: {
                mimeType: file.type || 'image/jpeg',
                data: base64Data,
              },
            },
            {
              text: `You are an accessibility auditor for VIT Bhopal university campus.
Inspect this photo of a campus gate, ramp, footpath, or corridor for BOTH wheelchair/mobility users and blind/low-vision users.
Return ONLY valid JSON with these exact keys:
{
  "score": number (0 to 100),
  "rating": "Easy" | "Fair" | "Poor",
  "mobility_notes": "1 concise sentence about ramps, steps, slope, or surface smoothness",
  "vision_notes": "1 concise sentence about tactile paving, edge contrast, lighting, or protruding obstacles",
  "recommended_fix": "1 short actionable fix for campus maintenance (or 'No urgent fix needed')"
}`,
            },
          ],
        },
      ],
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text ?? '{}';
    const parsed = JSON.parse(text);
    return NextResponse.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'AI analysis failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
