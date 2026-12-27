import { Bot } from "grammy";
import { interpretar } from "../services/interpretar.js";
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
    throw new Error("Token inválido.");
}
const bot = new Bot(token);
bot.command("start", (ctx) => ctx.reply(`Olá, ${ctx.message?.from.first_name}`));
bot.on("message:text", (ctx) => { 
    const gasto = interpretar(ctx.message.text);;
    if(!gasto){
        return ctx.reply("Não entendi. Tente: mercado 45,90");
    }
    return ctx.reply(`Anotei: ${gasto.descricao}, R$ ${gasto.valor.toFixed(2).replace(".",",")}`);
 });
export { bot };