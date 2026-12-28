// ==================================================
// COMANDO /total
// Exibe botões de período e soma os gastos do usuário no Turso
// ==================================================
import { Composer, InlineKeyboard } from "grammy";
import { banco } from "../../database/banco.js";
import { formatarValor } from "../../services/formatar.js";
import { normalizarCategoria } from "../../services/categorizar.js";

const totalCommand = new Composer();

// Exibe os botões de seleção de período
totalCommand.command("total", async (ctx) => {
    const categoria = normalizarCategoria(ctx.match);
    if(categoria && Buffer.byteLength(`semana:${categoria}`,"utf-8") > 64){
        return ctx.reply("Essa categoria é muito longa, troque-a por um nome mais curto.");
    }
    const botoes = new InlineKeyboard()
        .text("Mês", `mes:${categoria ?? ""}`)
        .text("Semana", `semana:${categoria ?? ""}`)
        .text("Dia", `dia:${categoria ?? ""}`);

    if (categoria) {
        return ctx.reply(`Qual período em ${categoria}?`, { reply_markup: botoes });
    } else {
        return ctx.reply("Qual período?", { reply_markup: botoes });
    }

});

// Clique no botão "Mês": soma os gastos do mês atual (fuso de Brasília -3h)
totalCommand.callbackQuery(/^mes:(.*)$/, async (ctx) => {
    await ctx.answerCallbackQuery();
    const categoria = ctx.match?.[1];

    if (categoria) {
        const somaCategoria = await banco.execute({
            sql: `SELECT SUM(valor) as total FROM gastos
          WHERE usuario_id = ?
          AND categoria = ?
          AND strftime('%Y-%m', gasto_em, '-3 hours') = strftime('%Y-%m', 'now', '-3 hours')`,
            args: [ctx.from?.id ?? 0, categoria]
        });

        const total = Number(somaCategoria.rows[0]?.total ?? 0);
        return ctx.reply(`Seu total do mês em ${categoria}: R$ ${formatarValor(total)}`);
    }

    const soma = await banco.execute({
        sql: `SELECT SUM(valor) as total FROM gastos
          WHERE usuario_id = ?
          AND strftime('%Y-%m', gasto_em, '-3 hours') = strftime('%Y-%m', 'now', '-3 hours')`,
        args: [ctx.from?.id ?? 0],
    });

    const total = Number(soma.rows[0]?.total ?? 0);
    return ctx.reply(`Seu total do mês: R$ ${formatarValor(total)}`);
});

// Clique no botão "Semana": soma os gastos dos últimos 7 dias
totalCommand.callbackQuery(/^semana:(.*)$/, async (ctx) => {
    await ctx.answerCallbackQuery();
    const categoria = ctx.match?.[1];

    if (categoria) {
        const soma = await banco.execute({
            sql: `SELECT SUM(valor) as total FROM gastos
          WHERE usuario_id = ?
          AND categoria = ?
          AND gasto_em >= datetime('now', '-7 days')`,
            args: [ctx.from?.id ?? 0, categoria],
        });

        const total = Number(soma.rows[0]?.total ?? 0);
        return ctx.reply(`Seu total da semana em ${categoria}: R$ ${formatarValor(total)}`);
    }

    const soma = await banco.execute({
        sql: `SELECT SUM(valor) as total FROM gastos
          WHERE usuario_id = ?
          AND gasto_em >= datetime('now', '-7 days')`,
        args: [ctx.from?.id ?? 0],
    });

    const total = Number(soma.rows[0]?.total ?? 0);
    return ctx.reply(`Seu total da semana: R$ ${formatarValor(total)}`);
});

// Clique no botão "Dia": soma os gastos de hoje (fuso de Brasília -3h)
totalCommand.callbackQuery(/^dia:(.*)$/, async (ctx) => {
    await ctx.answerCallbackQuery();
    const categoria = ctx.match?.[1];

    if (categoria) {
        const soma = await banco.execute({
            sql: `SELECT SUM(valor) as total FROM gastos
          WHERE usuario_id = ?
          AND categoria = ?
          AND date(gasto_em, '-3 hours') = date('now', '-3 hours')`,
            args: [ctx.from?.id ?? 0, categoria],
        });

        const total = Number(soma.rows[0]?.total ?? 0);
        return ctx.reply(`Seu total do dia em ${categoria}: R$ ${formatarValor(total)}`);
    }

    const soma = await banco.execute({
        sql: `SELECT SUM(valor) as total FROM gastos
          WHERE usuario_id = ?
          AND date(gasto_em, '-3 hours') = date('now', '-3 hours')`,
        args: [ctx.from?.id ?? 0],
    });

    const total = Number(soma.rows[0]?.total ?? 0);
    return ctx.reply(`Seu total do dia: R$ ${formatarValor(total)}`);
});

export { totalCommand };