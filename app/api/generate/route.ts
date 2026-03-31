import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert in social skills, emotional intelligence, and genuine human connection. You specialize in helping people develop the skill of giving meaningful, specific, and authentic compliments that strengthen relationships and make people feel truly seen. Draw from research on social reciprocity, self-determination theory (autonomy, competence, relatedness), and positive psychology's character strengths framework. Be warm, specific, and encouraging. Format output with clear markdown headers and organized sections.`,
      },
      {
        role: "user",
        content: `Generate compliment practice scenarios for the following relationship context:

${input}

Please generate a complete compliment practice package including:

# Compliment Practice Generator

## 1. Compliment Philosophy
Why specific, genuine compliments matter and how they differ from flattery.

## 2. Compliment Scenario Practice
5 specific scenarios with word-for-word compliment phrases to use.

## 3. The SPEC Method
Specificity + Personal relevance + Emotional honesty + Contribution acknowledgment.

## 4. Compliments by Relationship Type
How to calibrate compliments for: close friends, acquaintances, colleagues, romantic partners, family members.

## 5. Body-Based Compliments
How to genuinely compliment appearance, posture, energy, or presence appropriately.

## 6. Compliment Delivery Practice
Tone, eye contact, timing, and nonverbal cues that make compliments land.

## 7. What to Avoid
Common compliment pitfalls (backhanded compliments, comparison, excessive qualification).

## 8. 30-Day Compliment Challenge
A structured challenge to build the daily habit of genuine recognition.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
