// ==================================================
// COMANDO /start
// Dá as boas-vindas e mostra como registrar gastos e usar os comandos
// ==================================================
import { Composer } from "grammy";

const startCommand = new Composer();

startCommand.command("start", (ctx) => {
    // Usa o primeiro nome disponível ou um nome padrão
    const nome = ctx.from?.first_name ?? ctx.message?.from.first_name ?? "Usuário";

    return ctx.reply(`Olá, ${nome}! Sou o Anote Aí, seu bot para registrar gastos.

Para anotar um gasto, mande a descrição e o valor:
• uber 24,90
• mercado 80,00 #alimentação (a #tag é opcional)

Comandos disponíveis:
/ultimos — lista seus últimos gastos com o #id
/total — mostra o total gasto
/resumo — mostra o resumo por categoria
/editar — edita um gasto pelo ID (ex: /editar 2 uber 30,00)
/apagar — apaga um gasto pelo ID (ex: /apagar 2)`);
});

export { startCommand };
