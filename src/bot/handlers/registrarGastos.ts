// ==================================================
// HANDLER DE MENSAGENS DE TEXTO
// Bloqueia comandos desconhecidos com "/", interpreta gastos
// (descrição, valor e #categoria opcional) e salva no Turso
// ==================================================
import { Composer } from "grammy";
import { interpretar } from "../../services/interpretar.js";
import { banco } from "../../database/banco.js";
import { formatarValor } from "../../services/formatar.js";

const registrarGastosHandler = new Composer();

registrarGastosHandler.on("message:text", async (ctx) => {
    // Remove espaços nas pontas antes de checar comandos ou interpretar o texto
    const texto = ctx.message.text.trim();

    // Evita que comandos desconhecidos ou digitados errado virem gastos no banco
    if(texto.startsWith("/")){
        return ctx.reply("Comando não reconhecido.")
    }

    // Extrai descrição, valor e categoria (ex: "mercado #alimentação 45,90")
    const gasto = interpretar(texto);
    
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

    // Confirma o registro exibindo descrição, valor formatado e categoria
    return ctx.reply(
        `Anotei: ${gasto.descricao}, R$ ${formatarValor(gasto.valor)} (${gasto.categoria})`
    );
});

export { registrarGastosHandler };