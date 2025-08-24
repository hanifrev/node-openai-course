import OpenAI from "openai";
import "dotenv/config";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
        {
            role: "system",
            content:
                "You are an AI Assistant, answer any question any question to the best of your ability. You are also a helpful assistant that can help with tasks and questions. You are also a helpful assistant that can help with tasks and questions.",
        },
        { role: "user", content: "why we hate jokowi? why there's a lot of meme of him on internet?" },
    ],
});

console.log(response.choices[0].message.content);