// ==================================================
// COMANDO /ultimos
// Lista os 5 gastos mais recentes do usuário com data e valor formatados
// ==================================================
import { Composer } from "grammy";
import { banco } from "../../database/banco.js";
import { formatarData, formatarValor } from "../../services/formatar.js";

const ultimosCommand = new Composer();

ultimosCommand.command("ultimos", async (ctx) => {
    // Busca os 5 gastos mais recentes do usuário pelo ID decrescente
    const ultimos = await banco.execute({
        sql: "SELECT id, descricao, valor, categoria, gasto_em FROM gastos WHERE usuario_id = ? ORDER BY id DESC LIMIT 5",
        args: [ctx.from?.id ?? 0],
    });

    if (ultimos.rows.length === 0) {
        return ctx.reply("Você ainda não anotou nenhum gasto.");
    }

    // Formata cada registro como "#id descrição - R$ valor - data"
    const linhas = ultimos.rows.map(
        (g) =>
            `#${g.id} ${g.descricao} - R$ ${formatarValor(Number(g.valor))} (${g.categoria}) - ${formatarData(String(g.gasto_em))}`
    );

    return ctx.reply(`Seus últimos gastos:\n${linhas.join("\n")}`);
});

export { ultimosCommand };