import { NextResponse } from 'next/server';

// This is a mock translation service. 
// In a real application, you would integrate with OpenAI, Anthropic, or a dedicated NLP service.
export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { text } = body;

        if (!text || typeof text !== 'string') {
            return NextResponse.json(
                { error: 'Invalid or missing text field' },
                { status: 400 }
            );
        }

        // Simulate network latency for the AI processing
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Simple keyword-based mock translation logic 
        // to give the illusion of an AI simplifying the legal text
        let translatedText = text;

        // Mock dictionary of terms
        const dictionary: Record<string, string> = {
            'herein': 'in this document',
            'therewith': 'with that',
            'indemnify': 'protect from financial harm',
            'null and void': 'invalid',
            'force majeure': 'unpredictable events (like natural disasters)',
            'in perpetuity': 'forever',
            'party of the first part': 'you',
            'party of the second part': 'us',
            'mutatis mutandis': 'with the necessary changes having been made',
            'ipso facto': 'by the very fact itself',
            'shall': 'must',
        };

        // Replace terms (case insensitive)
        for (const [key, value] of Object.entries(dictionary)) {
            const regex = new RegExp(`\\b${key}\\b`, 'gi');
            translatedText = translatedText.replace(regex, `**${value}**`);
        }

        // Generic AI-like prefix if it's long text
        if (text.length > 50) {
            translatedText = "Here is the simplified version of your text:\n\n" + translatedText + "\n\n(Key legal terms have been translated automatically.)";
        }

        // Default response if no keywords hit
        if (translatedText === text) {
            translatedText = "Simplified version:\n\nThis document outlines our mutual agreement. You must adhere to the rules outlined, and we reserve the right to modify these terms. Ensure you understand all responsibilities before proceeding.";
        }

        return NextResponse.json({ translatedText });
    } catch (error) {
        console.error('Translation error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
