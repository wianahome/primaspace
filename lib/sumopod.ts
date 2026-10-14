import OpenAI from 'openai';

export const sumopod = new OpenAI({
  apiKey: process.env.SUMOPOD_API_KEY || process.env.NEXT_PUBLIC_SUMOPOD_API_KEY || '',
  baseURL: 'https://ai.sumopod.com/v1', // URL endpoint SumoPod
});

