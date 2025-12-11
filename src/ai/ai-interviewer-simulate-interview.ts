'use server';

/**
 * @fileOverview Simulates an interview by asking relevant questions and providing feedback on answers.
 *
 * - simulateInterview - A function that initiates the interview simulation.
 * - InterviewInput - The input type for the simulateInterview function, defining the interview topic.
 * - InterviewOutput - The return type for the simulateInterview function, providing questions and feedback.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterviewInputSchema = z.object({
  topic: z.string().describe('The topic or job title for the interview simulation.'),
});
export type InterviewInput = z.infer<typeof InterviewInputSchema>;

const InterviewOutputSchema = z.object({
  question: z.string().describe('The question asked by the interviewer.'),
  feedback: z.string().describe('Feedback on the user\'s answer to the question.'),
});
export type InterviewOutput = z.infer<typeof InterviewOutputSchema>;

export async function simulateInterview(input: InterviewInput): Promise<InterviewOutput> {
  return simulateInterviewFlow(input);
}

const interviewPrompt = ai.definePrompt({
  name: 'interviewPrompt',
  input: {schema: InterviewInputSchema},
  output: {schema: InterviewOutputSchema},
  prompt: `You are an AI interviewer simulating a job interview. Ask one question about the topic: {{{topic}}}.  After the user provides an answer, provide concise and helpful feedback.  Ask only one question and provide feedback in each turn.

Example:

Topic: React

Question: What are the key benefits of using React?

Feedback: [After the user answers, provide feedback here]`,
});

const simulateInterviewFlow = ai.defineFlow(
  {
    name: 'simulateInterviewFlow',
    inputSchema: InterviewInputSchema,
    outputSchema: InterviewOutputSchema,
  },
  async input => {
    const {output} = await interviewPrompt(input);
    return output!;
  }
);
