import { FEEDBACK_PROMPT } from "@/services/Constants";
import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req) {
    try {
        const { conversation } = await req.json();
        
        if (!conversation) {
            return NextResponse.json(
                { error: "Conversation data is required", content: null },
                { status: 400 }
            );
        }

        const FINAL_PROMPT = FEEDBACK_PROMPT.replace('{{conversation}}', JSON.stringify(conversation));

        const openai = new OpenAI({
            baseURL: "https://openrouter.ai/api/v1",
            apiKey: process.env.OPENROUTER_API_KEY,
        });

        const completion = await openai.chat.completions.create({
        model:"nvidia/nemotron-nano-12b-v2-vl:free",
            messages: [{
                role: "user",
                content: FINAL_PROMPT
            }],
        });

        const responseContent = completion.choices[0]?.message?.content;
        
        if (!responseContent) {
            return NextResponse.json(
                { error: "No content received from AI", content: null },
                { status: 500 }
            );
        }

        console.log("AI Feedback Response:", responseContent);
        return NextResponse.json({ content: responseContent, error: null });
    } catch (e) {
        console.error("Error generating feedback:", e);
        return NextResponse.json(
            { 
                error: e?.message || "Failed to generate feedback", 
                content: null 
            },
            { status: 500 }
        );
    }
}