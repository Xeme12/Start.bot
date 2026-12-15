import dotenv from 'dotenv';
dotenv.config();

export const config = {
  botToken: process.env.BOT_TOKEN || '',
  webAppUrl: process.env.WEB_APP_URL || ''
};
