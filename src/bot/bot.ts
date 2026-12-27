import { Bot } from "grammy";
import { interpretar } from "../services/interpretar.js";
import { banco } from "../database/banco.js";
function formatarData(texto: string) {
    const data = new Date(texto.replace(" ", "T") + "Z");
    return data.toLocaleDateString("pt-BR", {timeZone: "America/Sao_Paulo"});
}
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
});
bot.command("ultimos", async (ctx) => {
    const ultimos = await banco.execute({
        sql: "SELECT id, descricao, valor, gasto_em FROM gastos WHERE usuario_id = ? ORDER BY id DESC LIMIT 5",
        args: [ctx.from?.id ?? 0],
    });
    if(ultimos.rows.length === 0){
        return ctx.reply("Você ainda não anotou nenhum gasto.");
    }
    const linhas = ultimos.rows.map((g) => `#${g.id} ${g.descricao} - R$ ${Number(g.valor).toFixed(2).replace(".", ",")} - ${formatarData(String(g.gasto_em))}`);
    const texto = linhas.join("\n");
    return ctx.reply(`Seus últimos gastos:\n${texto}`);
});
bot.command("apagar", async (ctx) => {
    const id = Number(ctx.match.trim());

    if(!Number.isInteger(id) || id <= 0){
        return ctx.reply("Me diga qual gasto excluir. Ex:/apagar 2");
    }
    const apagar = await banco.execute({
        sql: "DELETE FROM gastos where id = ? AND usuario_id = ?",
        args: [id, ctx.from?.id ?? 0],
    });
    if (apagar.rowsAffected === 0) {
    return ctx.reply("Não foi possivel apagar");
}
return ctx.reply(`Gasto #${id} excluido com sucesso!`);
});
bot.on("message:text", async (ctx) => {
    const gasto = interpretar(ctx.message.text);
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