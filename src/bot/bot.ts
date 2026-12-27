import { Bot } from "grammy";
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
    throw new Error("Token inválido.");
}
const bot = new Bot(token);
bot.command("start", (ctx) => ctx.reply(`Olá, ${ctx.message?.from.first_name}`));
bot.on("message:text", (ctx) => ctx.reply(`${ctx.message.from.first_name},anotei: ${ctx.message.text}`));
export { bot };