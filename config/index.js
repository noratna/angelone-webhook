const dotenv = require("dotenv");

dotenv.config();

const requiredEnv = [
  "PORT",
  "WEBHOOK_SECRET",
  "ANGEL_API_KEY",
  "ANGEL_CLIENT_ID",
  "ANGEL_PIN",
  "ANGEL_TOTP_SECRET",
  "TELEGRAM_BOT_TOKEN",
  "TELEGRAM_CHAT_ID"
];

const missing = requiredEnv.filter(
  (key) => !process.env[key] || process.env[key].trim() === ""
);

if (missing.length) {
  console.error("❌ Missing Environment Variables:");
  missing.forEach((key) => console.error(`   - ${key}`));
  process.exit(1);
}

module.exports = {
  app: {
    port: Number(process.env.PORT),
    env: process.env.NODE_ENV || "development"
  },

  webhook: {
    secret: process.env.WEBHOOK_SECRET
  },

  angel: {
    apiKey: process.env.ANGEL_API_KEY,
    clientId: process.env.ANGEL_CLIENT_ID,
    pin: process.env.ANGEL_PIN,
    totpSecret: process.env.ANGEL_TOTP_SECRET
  },

  telegram: {
    token: process.env.TELEGRAM_BOT_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID
  }
};