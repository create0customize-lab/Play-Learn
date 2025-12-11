'use server';

/**
 * @fileOverview Generates reasoning challenges and provides feedback on user answers.
 *
 * - generateReasoningChallenge - A function that generates a reasoning challenge and provides feedback.
 * - ReasoningChallengeInput - The input type for the generateReasoningChallenge function.
 * - ReasoningChallengeOutput - The return type for the generateReasoningChallenge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReasoningChallengeInputSchema = z.object({
  topic: z
    .string()
    .describe("The type of reasoning challenge to generate (e.g., 'mathematical', 'logical', 'tricky')."),
  userAnswer: z.string().optional().describe('The user provided answer to the question.'),
});
export type ReasoningChallengeInput = z.infer<typeof ReasoningChallengeInputSchema>;

const ReasoningChallengeOutputSchema = z.object({
  question: z.string().describe('The reasoning challenge question.'),
  answer: z.string().describe('The correct answer to the reasoning challenge.'),
  feedback: z.string().describe('Feedback on the user\'s answer.'),
});
export type ReasoningChallengeOutput = z.infer<typeof ReasoningChallengeOutputSchema>;

export async function generateReasoningChallenge(input: ReasoningChallengeInput): Promise<ReasoningChallengeOutput> {
  return reasoningChallengeFlow(input);
}

const reasoningChallengePrompt = ai.definePrompt({
  name: 'reasoningChallengePrompt',
  input: {schema: ReasoningChallengeInputSchema},
  output: {schema: ReasoningChallengeOutputSchema},
  prompt: `You are an expert in creating reasoning challenges.

You will generate a {{topic}} reasoning challenge. If the userAnswer is present, you will provide feedback on the answer.

Topic: {{topic}}
User Answer: {{userAnswer}}

Instructions: Generate a reasoning challenge question, the correct answer, and if the user has provided an answer give them feedback on their answer.
Make sure the question, answer and feedback are very clear.

Question: 
Answer:
Feedback:
`,
});

const reasoningChallengeFlow = ai.defineFlow(
  {
    name: 'reasoningChallengeFlow',
    inputSchema: ReasoningChallengeInputSchema,
    outputSchema: ReasoningChallengeOutputSchema,
  },
  async input => {
    const {output} = await reasoningChallengePrompt(input);
    return output!;
  }
);
