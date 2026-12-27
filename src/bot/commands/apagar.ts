// ==================================================
// COMANDO /apagar
// Remove um gasto específico pertencente ao usuário
// ==================================================
import { Composer } from "grammy";
import { banco } from "../../database/banco.js";

const apagarCommand = new Composer();

apagarCommand.command("apagar", async (ctx) => {
    // Extrai o argumento após /apagar e valida se é um ID inteiro positivo
    const argumento = ctx.match?.trim() ?? "";
    const id = Number(argumento);

    if (!Number.isInteger(id) || id <= 0) {
        return ctx.reply("Me diga qual gasto excluir. Ex: /apagar 2");
    }

    // Garante que apenas o dono do registro consiga excluir o gasto
    const apagar = await banco.execute({
        sql: "DELETE FROM gastos WHERE id = ? AND usuario_id = ?",
        args: [id, ctx.from?.id ?? 0],
    });

    if (apagar.rowsAffected === 0) {
        return ctx.reply("Não foi possível apagar.");
    }

    return ctx.reply(`Gasto #${id} excluído com sucesso!`);
});

export { apagarCommand };