import { Bot } from "grammy";

const token = process.env.TELEGRAM_BOT_TOKEN;

export function createTelegramBot() {
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN is required");

  const bot = new Bot(token);

  bot.command("start", (ctx) => ctx.reply("Bem-vindo ao centro de automacoes."));
  bot.command("status", (ctx) => ctx.reply("Automacoes online."));

  bot.on("message:text", async (ctx) => {
    await ctx.reply("Recebido. Vou processar sua solicitacao.");
  });

  return bot;
}

if (process.env.RUN_BOT === "true") {
  createTelegramBot().start();
}
