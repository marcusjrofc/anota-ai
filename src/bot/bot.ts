// ==================================================
// INSTÂNCIA PRINCIPAL DO BOT
// Configura o token e registra comandos e handlers
// ==================================================
import { Bot } from "grammy";
import { startCommand } from "./commands/start.js";
import { apagarCommand } from "./commands/apagar.js";
import { ultimosCommand } from "./commands/ultimos.js";
import { totalCommand } from "./commands/total.js";
import { resumoCommand } from "./commands/resumo.js";
import { editarCommand } from "./commands/editar.js";
import { registrarGastosHandler } from "./handlers/registrarGastos.js";

// Lê o token do ambiente antes de inicializar o bot
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
    throw new Error("Token inválido.");
}

const bot = new Bot(token);

// Registra comandos com barra primeiro
bot.use(startCommand);
bot.use(apagarCommand);
bot.use(ultimosCommand);
bot.use(totalCommand);
bot.use(resumoCommand);
bot.use(editarCommand);
// Registra o handler genérico de texto por último
bot.use(registrarGastosHandler);

export { bot };