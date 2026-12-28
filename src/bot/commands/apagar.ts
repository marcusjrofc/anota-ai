// ==================================================
// COMANDO /apagar
// Remove um gasto específico pertencente ao usuário
// ==================================================
import { Composer, InlineKeyboard } from "grammy";
import { banco } from "../../database/banco.js";
import { formatarValor } from "../../services/formatar.js";

const apagarCommand = new Composer();

apagarCommand.command("apagar", async (ctx) => {
    // Rejeita entradas vazias, texto ou IDs zero/negativos antes de consultar o banco
    const argumento = ctx.match?.trim() ?? "";
    const id = Number(argumento);

    if (!Number.isInteger(id) || id <= 0) {
        return ctx.reply("Me diga qual gasto excluir. Ex: /apagar 2");
    }

    const usuarioId = ctx.from?.id ?? 0;

    // Filtra por usuario_id para impedir que um usuário veja ou apague gastos de outro
    const confirmacao = await banco.execute({
        sql: "SELECT id, descricao, valor FROM gastos WHERE id = ? AND usuario_id = ?",
        args: [id, usuarioId],
    });

    if (confirmacao.rows.length === 0) {
        return ctx.reply("Gasto não encontrado na sua conta.");
    }

    // O driver do LibSQL/Turso não tipa colunas do SELECT em tempo de compilação
    const linha = confirmacao.rows[0] as Record<string, unknown>;
    const descricao = String(linha.descricao ?? "");
    const valorFormatado = formatarValor(Number(linha.valor ?? 0));

    // Embute o ID no payload do callback para validar a confirmação sem estado em memória
    const botoes = new InlineKeyboard()
        .text("Confirmar", `apagar_sim:${id}`)
        .text("Cancelar", `apagar_nao:${id}`);

    return ctx.reply(
        `Confirmar excluir #${id} - ${descricao} - R$${valorFormatado}?`,
        { reply_markup: botoes },
    );
});

apagarCommand.callbackQuery(/^apagar_nao:(\d+)$/, async (ctx) => {
    await ctx.answerCallbackQuery("Cancelado");
    // Editar o texto remove os botões inline para evitar cliques repetidos
    await ctx.editMessageText("Exclusão cancelada.");
});

apagarCommand.callbackQuery(/^apagar_sim:(\d+)$/, async (ctx) => {
    const id = Number(ctx.match[1]);
    const usuarioId = ctx.from?.id ?? 0;

    // Executa o DELETE antes de editar a mensagem para refletir o resultado real do banco
    const apagar = await banco.execute({
        sql: "DELETE FROM gastos WHERE id = ? AND usuario_id = ?",
        args: [id, usuarioId],
    });

    if (apagar.rowsAffected === 0) {
        await ctx.editMessageText("Gasto não encontrado na sua conta.");
        return ctx.answerCallbackQuery("Não encontrado.");
    }

    // Responde ao callback uma única vez para não travar o loading do botão no Telegram
    await ctx.answerCallbackQuery("Excluído");
    return ctx.editMessageText(`Gasto #${id} excluído com sucesso!`);
});

export { apagarCommand };