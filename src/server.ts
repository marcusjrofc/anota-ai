// Configura os comandos do Telegram e inicia o bot
import "./database/banco.js";
import { bot } from "./bot/bot.js";

async function iniciar() {
    // Publica a lista de comandos que aparece no menu do Telegram
    await bot.api.setMyCommands([
        { command: "ultimos", description: "Lista seus últimos gastos" },
        { command: "total", description: "Mostra o total gasto" },
        { command: "resumo", description: "Mostra o resumo por categoria" },
        { command: "editar", description: "Edita um gasto pelo ID" },
        { command: "apagar", description: "Apaga um gasto pelo ID" },
        { command: "ajuda", description: "Mostra como usar o bot" },
    ]);

    // Inicia o bot depois de registrar os comandos
    bot.start({ onStart: () => console.log('Bot ligado!') });
}

iniciar();
