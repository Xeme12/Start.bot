import dotenv from 'dotenv';
dotenv.config();

export const config = {
  botToken: process.env.BOT_TOKEN || '',
  webAppUrl: 'https://xeme12.github.io/TIKTOK-VIRAL-VIDEO-/',
};
