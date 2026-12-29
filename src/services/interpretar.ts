import { definirCategoria } from "./categorizar.js";
// ==================================================
// SERVIÇO DE INTERPRETAÇÃO DE GASTOS
// Entrada: "uber centro 24,90" (com #categoria opcional)
// Saída:   { descricao: "uber centro", valor: 24.9, categoria, temTag } ou null
// ==================================================

// Formato estruturado de um gasto após a leitura da mensagem
export type Gasto = {
    descricao: string;
    valor: number;
    categoria: string;
    temTag: boolean;
};

export function interpretar(mensagem: string): Gasto | null {
    // Remove espaços nas pontas e descarta mensagens vazias
    const textoLimpo = mensagem.trim();
    if (!textoLimpo) {
        return null;
    }

    // Divide a mensagem em tokens ignorando múltiplos espaços seguidos
    const palavras = textoLimpo.split(/\s+/);

    // Aceita hashtag começando com um ou mais "#" seguidos de letra (incluindo acentos)
    const ehTag = /^#+\p{L}/u;

    // Localiza a primeira tag válida e remove apenas ela pelo índice,
    // preservando "#2", "#" solto e eventuais tags extras na descrição
    const indiceTag = palavras.findIndex((p) => ehTag.test(p));
    const tag = indiceTag !== -1 ? palavras[indiceTag] : undefined;
    const semTag = palavras.filter((_, i) => i !== indiceTag);
    let temTag = false;

    // Indica se a categoria veio de uma #tag, para o /editar preservar a categoria salva quando ela foi automática ou "outros"
    if(tag !== undefined){
        temTag = true;
    }else{
        temTag = false;
    }

    // A última parte deve representar o valor (ex: "24,90" ou "24.90")
    const ultimo = semTag.pop() ?? "";

    // O restante forma a descrição do gasto
    const descricao = semTag.join(" ").trim();
    if (!descricao) {
        return null;
    }

    // Normaliza vírgula decimal para ponto e valida se é um número positivo finito
    const valor = Number(ultimo.replace(",", "."));
    if (!Number.isFinite(valor) || valor <= 0) {
        return null;
    }

    // Categoriza só depois de validar descrição e valor para evitar trabalho à toa
    const categoria = definirCategoria(descricao, tag);

    return { descricao, valor, categoria, temTag };
}
