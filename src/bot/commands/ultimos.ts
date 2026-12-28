// ==================================================
// COMANDO /ultimos [categoria]
// Lista os 5 gastos mais recentes do usuário, com filtro opcional
// Ex: /ultimos  ou  /ultimos transporte
// ==================================================
import { Composer } from "grammy";
import { banco } from "../../database/banco.js";
import { formatarData, formatarValor } from "../../services/formatar.js";
import { normalizarCategoria } from "../../services/categorizar.js";

const ultimosCommand = new Composer();

ultimosCommand.command("ultimos", async (ctx) => {
    // undefined quando a pessoa não informa categoria
    const categoria = normalizarCategoria(ctx.match);

    // Parte fixa: sempre filtra pelo dono dos gastos
    let sql = "SELECT id, descricao, valor, categoria, gasto_em FROM gastos WHERE usuario_id = ?";
    const args: (string | number)[] = [ctx.from?.id ?? 0];

    // Filtro opcional: cada "?" ganha seu valor em args
    if (categoria) {
        sql += " AND categoria = ?";
        args.push(categoria);
    }

    // Final fixo: mais novos primeiro, no máximo 5
    sql += " ORDER BY gasto_em DESC, id DESC LIMIT 5";

    const ultimos = await banco.execute({ sql, args });

    if (ultimos.rows.length === 0) {
        const aviso = categoria
            ? `Você não tem gastos em ${categoria}.`
            : "Você ainda não anotou nenhum gasto.";

        return ctx.reply(aviso);
    }

    // Formato: "#id descrição - R$ valor (categoria) - data"
    const linhas = ultimos.rows.map(
        (g) =>
            `#${g.id} ${g.descricao} - R$ ${formatarValor(Number(g.valor))} (${g.categoria}) - ${formatarData(String(g.gasto_em))}`
    );

    const titulo = categoria ? `Seus últimos gastos em ${categoria}` : "Seus últimos gastos";

    return ctx.reply(`${titulo}:\n${linhas.join("\n")}`);
});

export { ultimosCommand };