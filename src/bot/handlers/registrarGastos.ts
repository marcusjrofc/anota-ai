// ==================================================
// HANDLER DE MENSAGENS DE TEXTO
// Interpreta mensagens no formato "descrição valor" e salva no Turso
// ==================================================
import { Composer } from "grammy";
import { interpretar } from "../../services/interpretar.js";
import { banco } from "../../database/banco.js";
import { formatarValor } from "../../services/formatar.js";

const registrarGastosHandler = new Composer();

registrarGastosHandler.on("message:text", async (ctx) => {
    // Extrai descrição e valor da mensagem (ex: "mercado 45,90")
    const gasto = interpretar(ctx.message.text);

    if (!gasto) {
        return ctx.reply("Não entendi. Tente: mercado 45,90");
    }

    // Persiste o gasto vinculado ao usuário do Telegram
    await banco.execute({
        sql: "INSERT INTO gastos (usuario_id, nome, descricao, valor, categoria) VALUES (?, ?, ?, ?, ?)",
        args: [
            ctx.from.id,
            ctx.from.first_name ?? "Usuário",
            gasto.descricao,
            gasto.valor,
            gasto.categoria
        ],
    });

    return ctx.reply(
        `Anotei: ${gasto.descricao}, R$ ${formatarValor(gasto.valor)} (${gasto.categoria})`
    );
});

export { registrarGastosHandler };