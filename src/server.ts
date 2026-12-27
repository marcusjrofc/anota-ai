import "./database/banco.js"
import { bot } from "./bot/bot.js";
bot.start({ onStart: () => console.log('Bot ligado!') });