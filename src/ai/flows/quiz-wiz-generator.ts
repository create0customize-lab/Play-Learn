'use server';

/**
 * @fileOverview QuizWiz question generator flow.
 *
 * - quizWizGenerator - A function that generates a quiz with 20 questions based on the provided topic.
 * - QuizWizGeneratorInput - The input type for the quizWizGenerator function.
 * - QuizWizGeneratorOutput - The return type for the quizWizGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizWizGeneratorInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate the quiz questions.'),
});
export type QuizWizGeneratorInput = z.infer<typeof QuizWizGeneratorInputSchema>;

const QuizWizGeneratorOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string(),
      options: z.array(z.string()),
      correctAnswer: z.string(),
    })
  ).describe('An array of 20 quiz questions with options and correct answers.'),
});
export type QuizWizGeneratorOutput = z.infer<typeof QuizWizGeneratorOutputSchema>;

export async function quizWizGenerator(input: QuizWizGeneratorInput): Promise<QuizWizGeneratorOutput> {
  return quizWizGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'quizWizGeneratorPrompt',
  input: {schema: QuizWizGeneratorInputSchema},
  output: {schema: QuizWizGeneratorOutputSchema},
  prompt: `You are a quiz generator expert. Generate a quiz with 20 questions based on the topic provided by the user. Each question should have 4 options, and one correct answer. Return the result as a JSON array of questions with question, options and correctAnswer fields.

Topic: {{{topic}}}`,
});

const quizWizGeneratorFlow = ai.defineFlow(
  {
    name: 'quizWizGeneratorFlow',
    inputSchema: QuizWizGeneratorInputSchema,
    outputSchema: QuizWizGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
