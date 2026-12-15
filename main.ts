import "dotenv/config";
import { createServer } from "http";
import { Bot, InlineKeyboard } from "grammy";
import { config } from "./config";

const bot = new Bot(config.botToken);

function buildWebAppUrl(baseUrl: string, startParam?: string): string {
  if (!startParam) {
    return baseUrl;
  }

  const url = new URL(baseUrl);
  url.searchParams.set("start_param", startParam);
  return url.toString();
}

bot.command("start", async (ctx) => {
  const startParam =
    typeof ctx.match === "string" && ctx.match.trim().length > 0
      ? ctx.match.trim()
      : undefined;

  if (!config.webAppUrl) {
    await ctx.reply("WebApp URL is not configured.");
    return;
  }

  if (ctx.chat) {
    await ctx.setChatMenuButton({
      chat_id: ctx.chat.id,
      menu_button: {
        type: "web_app",
        text: "Open Web App",
        web_app: {
          url: config.webAppUrl,
        },
      },
    });
  }

  const targetUrl = buildWebAppUrl(config.webAppUrl, startParam);
  const keyboard = new InlineKeyboard().webApp("Open Web App", targetUrl);

  await ctx.reply(
    startParam
      ? `Welcome! Parameter received: ${startParam}`
      : "Welcome! I'm a bot that can open a web app for you.",
    {
      reply_markup: keyboard,
    }
  );
});

bot.catch((err) => {
  console.error("Bot error:", err.error ?? err);
});

const port = Number(process.env.PORT) || 3000;

createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Bot is running");
}).listen(port, () => {
  console.log("HTTP server listening on port", port);
  void bot.start({
    drop_pending_updates: true,
  });
});
