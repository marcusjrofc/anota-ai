// ==================================================
// COMANDO /start
// Envia a saudação inicial para o usuário no Telegram
// ==================================================
import { Composer } from "grammy";

const startCommand = new Composer();

startCommand.command("start", (ctx) => {
    const nome = ctx.from?.first_name ?? ctx.message?.from.first_name ?? "Usuário";

    return ctx.reply(`Olá, ${nome}`);
});

export { startCommand };