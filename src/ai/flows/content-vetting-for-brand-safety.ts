'use server';

/**
 * @fileOverview A content vetting AI agent to ensure brand safety.
 *
 * - assessContentSafety - A function that assesses the safety of campaign content.
 * - AssessContentSafetyInput - The input type for the assessContentSafety function.
 * - AssessContentSafetyOutput - The return type for the assessContentSafety function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessContentSafetyInputSchema = z.object({
  content: z.string().describe('The content to be assessed for brand safety.'),
  brandSafetyGuidelines: z.string().describe('The brand safety guidelines to adhere to.'),
});
export type AssessContentSafetyInput = z.infer<typeof AssessContentSafetyInputSchema>;

const AssessContentSafetyOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the content aligns with the brand safety guidelines.'),
  reason: z.string().describe('The reason for the safety assessment.'),
});
export type AssessContentSafetyOutput = z.infer<typeof AssessContentSafetyOutputSchema>;

export async function assessContentSafety(input: AssessContentSafetyInput): Promise<AssessContentSafetyOutput> {
  return assessContentSafetyFlow(input);
}

const assessContentSafetyPrompt = ai.definePrompt({
  name: 'assessContentSafetyPrompt',
  input: {schema: AssessContentSafetyInputSchema},
  output: {schema: AssessContentSafetyOutputSchema},
  prompt: `You are an AI agent specializing in brand safety assessment.

You will receive content and brand safety guidelines. Your task is to determine if the content aligns with the guidelines.

Brand Safety Guidelines: {{{brandSafetyGuidelines}}}

Content: {{{content}}}

Based on the guidelines and the content, determine if the content is safe for the brand. Explain your reasoning.

Output your assessment as a JSON object with 'isSafe' (boolean) and 'reason' (string) fields.
`,
});

const assessContentSafetyFlow = ai.defineFlow(
  {
    name: 'assessContentSafetyFlow',
    inputSchema: AssessContentSafetyInputSchema,
    outputSchema: AssessContentSafetyOutputSchema,
  },
  async input => {
    const {output} = await assessContentSafetyPrompt(input);
    return output!;
  }
);
