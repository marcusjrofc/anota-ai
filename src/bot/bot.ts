import { Bot } from "grammy";
import { interpretar } from "../services/interpretar.js";
import { banco } from "../database/banco.js";
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
    throw new Error("Token inválido.");
}
const bot = new Bot(token);
bot.command("start", (ctx) => ctx.reply(`Olá, ${ctx.message?.from.first_name}`));
bot.command("total", async (ctx) => {
    const soma = await banco.execute({
        sql: "SELECT SUM(valor) as total from gastos WHERE usuario_id = ?",
        args: [ctx.from?.id ?? 0],
    });
    const total = Number(soma.rows[0]?.total ?? 0);
    return ctx.reply(`Seu total: R$ ${total.toFixed(2).replace(".", ",")}`);
})
bot.on("message:text", async (ctx) => {
    const gasto = interpretar(ctx.message.text);;
    if (!gasto) {
        return ctx.reply("Não entendi. Tente: mercado 45,90");
    }
    await banco.execute({
        sql: "INSERT INTO gastos (usuario_id, nome, descricao, valor) VALUES (?, ?, ?, ?)",
        args: [ctx.from.id, ctx.from.first_name, gasto.descricao, gasto.valor],
    });
    return ctx.reply(`Anotei: ${gasto.descricao}, R$ ${gasto.valor.toFixed(2).replace(".", ",")}`);
});
export { bot };