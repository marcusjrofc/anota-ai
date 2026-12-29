import { Composer } from "grammy";
import { banco } from "../../database/banco.js";
import { formatarValor } from "../../services/formatar.js";

const resumoCommand = new Composer();

resumoCommand.command("resumo", async (ctx) => {
    const argumento = ctx.match?.trim() ?? "";
    const usuarioId = ctx.from?.id ?? 0;
    let periodo = argumento;

    if (periodo === "") {
        // O mês padrão segue São Paulo, inclusive perto da virada do mês em UTC.
        const partes = new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/Sao_Paulo",
            year: "numeric",
            month: "2-digit",
        }).formatToParts(new Date());

        const ano = partes.find((p) => p.type === "year")?.value ?? "";
        const mes = partes.find((p) => p.type === "month")?.value ?? "";
        periodo = `${ano}-${mes}`;
    } else if (!/^\d{4}-\d{2}$/.test(periodo)) {
        return ctx.reply("Use o formato YYYY-MM. Ex: /resumo 2026-12");
    }

    // O formato validado acima permite separar o ano e o mês.
    const [anoTexto, mesTexto] = periodo.split("-");
    const ano = Number(anoTexto);
    const mes = Number(mesTexto);

    if (mes < 1 || mes > 12) {
        return ctx.reply("Mês inválido. Use de 01 a 12. Ex: /resumo 2026-12");
    }

    // O limite final exclusivo inclui o mês inteiro sem depender de quantos dias ele tem.
    const anoProximo = mes === 12 ? ano + 1 : ano;
    const mesProximo = mes === 12 ? 1 : mes + 1;

    const inicioUtc = `${periodo}-01 03:00:00`;
    const fimUtc = `${anoProximo}-${String(mesProximo).padStart(2, "0")}-01 03:00:00`;

    // 03:00 UTC corresponde à meia-noite em São Paulo; o ID limita o resumo ao usuário.
    const resumo = await banco.execute({
        sql: `SELECT categoria, SUM(valor) as total
        FROM gastos
        WHERE usuario_id = ?
          AND gasto_em >= ?
          AND gasto_em < ?
        GROUP BY categoria
        ORDER BY total DESC`,
        args: [usuarioId, inicioUtc, fimUtc],
    });

    if (resumo.rows.length === 0) {
        return ctx.reply(`Nenhum gasto encontrado em ${periodo}.`);
    }

    const totalGeral = resumo.rows.reduce(
        (soma, g) => soma + Number(g.total ?? 0),
        0,
    );
    const linhas = resumo.rows.map((g) =>
        `${g.categoria} - R$ ${formatarValor(Number(g.total))}`
    );

    return ctx.reply(
        `Resumo de ${periodo}:\n${linhas.join("\n")}\n\nTotal: R$ ${formatarValor(totalGeral)}`,
    );
});

export { resumoCommand };
