'use server';

/**
 * @fileOverview AI-powered flow to suggest albums based on image content.
 *
 * - suggestAlbums - A function that suggests albums based on image content.
 * - SuggestAlbumsInput - The input type for the suggestAlbums function.
 * - SuggestAlbumsOutput - The return type for the suggestAlbums function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAlbumsInputSchema = z.object({
  imageDescriptions: z
    .array(z.string())
    .describe('An array of descriptions for each image.'),
});
export type SuggestAlbumsInput = z.infer<typeof SuggestAlbumsInputSchema>;

const SuggestAlbumsOutputSchema = z.object({
  suggestedAlbums: z
    .array(z.string())
    .describe('An array of suggested album names.'),
});
export type SuggestAlbumsOutput = z.infer<typeof SuggestAlbumsOutputSchema>;

export async function suggestAlbums(input: SuggestAlbumsInput): Promise<SuggestAlbumsOutput> {
  return suggestAlbumsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAlbumsPrompt',
  input: {schema: SuggestAlbumsInputSchema},
  output: {schema: SuggestAlbumsOutputSchema},
  prompt: `You are an AI assistant helping a user organize their photos into albums.

  Given the following image descriptions, suggest suitable album names. Be concise.

  Image Descriptions:
  {{#each imageDescriptions}}- {{{this}}}\n{{/each}}

  Consider common themes and contexts in the descriptions to suggest relevant album names.
  Do not include any introductory or concluding remarks.
  Just return a JSON array of strings.
  `,
});

const suggestAlbumsFlow = ai.defineFlow(
  {
    name: 'suggestAlbumsFlow',
    inputSchema: SuggestAlbumsInputSchema,
    outputSchema: SuggestAlbumsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
