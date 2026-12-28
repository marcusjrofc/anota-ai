import { Composer } from "grammy";
import { interpretar } from "../../services/interpretar.js";
import { banco } from "../../database/banco.js";

const editarCommand = new Composer();

editarCommand.command("editar", async (ctx) => {
    const [primeiro, ...resto] = ctx.match.trim().split(/\s+/);

    const id = Number(primeiro);
    const gasto = interpretar(resto.join(" "));

    if (!Number.isInteger(id) || id <= 0 || !gasto) {
        return ctx.reply("Ex: /editar 2 uber 30,00");
    }

    const editar = await banco.execute({
        sql: "UPDATE gastos SET descricao = ?, valor = ?, categoria = ? WHERE id = ? AND usuario_id = ?",
        args: [gasto.descricao, gasto.valor, gasto.categoria, id, ctx.from?.id ?? 0],
    });

    if (editar.rowsAffected === 0) {
        return ctx.reply("Id não encontrado.");
    }
    return ctx.reply(`Gasto #${id} editado com sucesso!`);
});

export { editarCommand };