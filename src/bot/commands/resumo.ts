import { Composer } from "grammy";
import { banco } from "../../database/banco.js";
import { formatarValor } from "../../services/formatar.js";

const resumoCommand = new Composer();
resumoCommand.command("resumo", async (ctx) => {
    const resumo = await banco.execute({
        sql:`SELECT categoria, SUM(valor) as total
        FROM gastos
        WHERE usuario_id = ?
        GROUP BY categoria
        ORDER BY total DESC `,
        args: [ctx.from?.id ?? 0],
    });

    if(resumo.rows.length === 0){
        return ctx.reply("Você ainda não anotou nenhum gasto.");
    }

    const linhas = resumo.rows.map((g) => 
        `${g.categoria} - R$ ${formatarValor(Number(g.total))}`
    );

    return ctx.reply(`Resumo por categoria:\n${linhas.join("\n")}`);
});

export {resumoCommand};