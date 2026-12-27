// ==================================================
// SERVIÇO DE INTERPRETAÇÃO DE GASTOS
// Entrada: "uber centro 24,90"
// Saída:   { descricao: "uber centro", valor: 24.9 } ou null
// ==================================================

// Formato estruturado de um gasto após a leitura da mensagem
export type Gasto = {
    descricao: string;
    valor: number;
};

export function interpretar(mensagem: string): Gasto | null {
    // Remove espaços nas pontas e divide por um ou mais espaços
    const textoLimpo = mensagem.trim();
    if (!textoLimpo) {
        return null;
    }

    const palavras = textoLimpo.split(/\s+/);

    // A última parte deve representar o valor (ex: "24,90" ou "24.90")
    const ultimo = palavras.pop() ?? "";

    // O restante forma a descrição do gasto
    const descricao = palavras.join(" ").trim();
    if (!descricao) {
        return null;
    }

    // Normaliza vírgula decimal para ponto e valida se é um número positivo finito
    const valor = Number(ultimo.replace(",", "."));
    if (!Number.isFinite(valor) || valor <= 0) {
        return null;
    }

    return { descricao, valor };
}