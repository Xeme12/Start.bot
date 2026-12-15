import "dotenv/config";
import { Bot, InlineKeyboard } from "grammY";
import { config } from "./config";
import { createServer } from "http";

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

  if (ctx.chat) {
    await ctx.setChatMenuButton({
      chat_id: ctx.chat.id,
      menu_button: {
        type: "web_app",
        text: "Open Web App",
        web_app: {
          url: config.webWebAppUrl,
        },
      },
    });
  }

  const targetUrl = buildWebAppUrl(config.webWebAppUrl, startParam);
  const keyboard = new InlineKeyboard().webApp("Open Web App", targetUrl);

  const startParamMessage = startParam
    ? `Welcome! Parameter received: ${startParam}`
    : "Welcome! I'm a bot that can open a web app for you.";

  await ctx.reply(startParamMessage, {
    reply_markup: keyboard,
  });
});

bot.start();

createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Bot is running");
}).listen(process.env.PORT || 3000, () => {
  console.log("HTTP server listening on port", process.env.PORT || 3000);
});
