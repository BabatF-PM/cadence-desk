import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { transcript, meetingTitle, attendees } = body || {};

    if (!transcript) return res.status(400).json({ error: 'Transcript is required.' });

    const rawKey = process.env.GEMINI_API_KEY || process.env.VITE_GOOGLE_API_KEY || '';
    const apiKey = rawKey.replace(/["';\r\n]/g, '').trim();

    if (!apiKey) {
        return res.status(500).json({
            error: 'MISSING_ENV_KEY',
            message: 'GEMINI_API_KEY is missing from environment variables.'
        });
    }

    const attendeeListString = Array.isArray(attendees) && attendees.length > 0
        ? attendees.map((a: any) => `${a.name} (${a.email || ''})`).join(', ')
        : 'Extract from document/transcript';

    const systemPrompt = `You are an expert executive meeting assistant.
Analyze this meeting transcript, rough notes, or markdown minutes. Extract clean, synthesized intelligence regardless of formatting.

Context:
- Meeting Title Reference: "${meetingTitle || 'Meeting'}"
- Known Attendees: ${attendeeListString}

Strict Rules:
- Never quote raw transcript dialogue verbatim or include timestamp headers like [09:01 AM].
- Synthesize actionable, concrete task descriptions.
- Accurately assign owners to real people mentioned in the input.

Respond ONLY with valid JSON strictly conforming to this schema:
{
  "suggestedTitle": "Short descriptive meeting title",
  "summary": "Clear, high-level 2-3 sentence executive summary of decisions and objectives.",
  "keyTopics": ["Topic 1", "Topic 2", "Topic 3"],
  "actionItems": [
    { "task": "Specific actionable deliverable", "assignee": "Person Name", "deadline": "Timeline/Date", "nextSteps": "1 immediate step" }
  ],
  "suggestedAgenda": ["Agenda item 1", "Agenda item 2"],
  "detectedDuration": 30,
  "inferredTargetDate": "${new Date().toISOString().split('T')[0]}"
}

Document Content:
${transcript}`;

    // Target the active gemini-3.6-flash endpoint with fallback to gemini-2.5-flash
    const targetEndpoints = [
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`
    ];

    for (const url of targetEndpoints) {
        try {
            const apiRes = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: systemPrompt }] }],
                    generationConfig: {
                        responseMimeType: 'application/json',
                        temperature: 0.1
                    }
                })
            });

            if (apiRes.ok) {
                const data: any = await apiRes.json();
                const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
                if (rawText) {
                    const cleanJson = rawText.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
                    return res.status(200).json(JSON.parse(cleanJson));
                }
            } else {
                const errData = await apiRes.json().catch(() => ({}));
                console.warn(`Endpoint ${url.split('?')[0]} failed with status ${apiRes.status}:`, errData);
            }
        } catch (err) {
            console.warn(`Network error querying endpoint ${url.split('?')[0]}:`, err);
        }
    }

    return res.status(500).json({ error: 'Failed to generate recap across active Gemini endpoints.' });
}