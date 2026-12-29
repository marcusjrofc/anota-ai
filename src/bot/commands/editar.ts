// Atualiza um gasto pelo ID: /editar <id> <descrição> <valor> (com #categoria opcional)
import { Composer } from "grammy";
import { interpretar } from "../../services/interpretar.js";
import { banco } from "../../database/banco.js";
import { formatarValor } from "../../services/formatar.js";

const editarCommand = new Composer();

editarCommand.command("editar", async (ctx) => {
    // Separa o ID e envia a descrição, o valor e a #tag opcional para interpretar
    const [primeiro, ...resto] = ctx.match.trim().split(/\s+/);

    const usuarioId = ctx.from?.id ?? 0;
    const id = Number(primeiro);
    const gasto = interpretar(resto.join(" "));


    // Valida o ID e o gasto antes de montar a consulta
    if (!Number.isInteger(id) || id <= 0 || !gasto) {
        return ctx.reply("Ex: /editar 2 uber 30,00");
    }

    let sql = "";
    let args: (string | number)[];
    // Só grava a categoria quando veio de #tag; nos dois casos, limita a edição ao ID e usuário
    if (gasto.temTag) {
        sql = "UPDATE gastos SET descricao = ?, valor = ?, categoria = ? WHERE id = ? AND usuario_id = ?";
        args = [gasto.descricao, gasto.valor, gasto.categoria, id, usuarioId];
    } else {
        sql = "UPDATE gastos SET descricao = ?, valor = ? WHERE id = ? AND usuario_id = ?";
        args = [gasto.descricao, gasto.valor, id, usuarioId];
    }
    // Retorna a categoria gravada sem uma segunda consulta
    sql += " RETURNING categoria"
    
    const editar = await banco.execute({ sql, args });

    // Sem linhas retornadas, o ID não existe ou pertence a outro usuário
    if (editar.rows.length === 0) {
        return ctx.reply("Id não encontrado.");
    }
    const categoria = String(editar.rows[0]?.categoria);
    return ctx.reply(`Gasto #${id} editado: ${gasto.descricao} - R$ ${formatarValor(gasto.valor)} (${categoria}) `);
});

export { editarCommand };
