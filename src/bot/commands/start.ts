// ==================================================
// COMANDOS /start E /ajuda
// Apresentam o bot e mostram as instruções de uso
// ==================================================
import { Composer } from "grammy";

const startCommand = new Composer();

// Mantém as instruções iguais no /start e no /ajuda
const instrucoes = `Para anotar um gasto, mande a descrição e o valor:
- uber 24,90
- mercado 80,00 #alimentação (a #tag é opcional)

Comandos disponíveis:
/ultimos [categoria] — lista até 5 gastos recentes; ex: /ultimos transporte
/total [categoria] — mostra o total por período; ex: /total pets
/resumo — mostra o resumo por categoria
/editar — edita um gasto pelo ID (ex: /editar 2 uber 30,00)
/apagar — apaga um gasto pelo ID (ex: /apagar 2)
/ajuda — mostra estas instruções novamente`;

startCommand.command("start", (ctx) => {
    // Usa o primeiro nome disponível ou um nome padrão
    const nome = ctx.from?.first_name ?? ctx.message?.from.first_name ?? "Usuário";

    return ctx.reply(`Olá, ${nome}! Sou o Anote Aí, seu bot para registrar gastos.\n\n${instrucoes}`);
});

// Aceita /ajuda e /help para mostrar as instruções novamente
startCommand.command(["ajuda","help"], (ctx) => {
    return ctx.reply(`Como usar o Anote Aí:\n\n${instrucoes}`);
});

export { startCommand };
