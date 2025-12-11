// devils-advocate-debate.ts
'use server';
/**
 * @fileOverview A flow for generating counterarguments to a user's statement, playing the role of devil's advocate.
 *
 * - devilsAdvocateDebate - A function that takes a user statement and returns counterarguments.
 * - DevilsAdvocateDebateInput - The input type for the devilsAdvocateDebate function.
 * - DevilsAdvocateDebateOutput - The return type for the devilsAdvocateDebate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DevilsAdvocateDebateInputSchema = z.object({
  statement: z.string().describe('The user statement to be debated.'),
});
export type DevilsAdvocateDebateInput = z.infer<typeof DevilsAdvocateDebateInputSchema>;

const DevilsAdvocateDebateOutputSchema = z.object({
  counterArguments: z.string().describe('Counterarguments to the user statement.'),
});
export type DevilsAdvocateDebateOutput = z.infer<typeof DevilsAdvocateDebateOutputSchema>;

export async function devilsAdvocateDebate(input: DevilsAdvocateDebateInput): Promise<DevilsAdvocateDebateOutput> {
  return devilsAdvocateDebateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'devilsAdvocateDebatePrompt',
  input: {schema: DevilsAdvocateDebateInputSchema},
  output: {schema: DevilsAdvocateDebateOutputSchema},
  prompt: `You are an AI acting as a Devil's Advocate. The user will provide a statement, and you will generate counterarguments, challenging their reasoning with valid facts and exploring different perspectives.

User Statement: {{{statement}}}`,
});

const devilsAdvocateDebateFlow = ai.defineFlow(
  {
    name: 'devilsAdvocateDebateFlow',
    inputSchema: DevilsAdvocateDebateInputSchema,
    outputSchema: DevilsAdvocateDebateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
