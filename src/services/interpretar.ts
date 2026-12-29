import { definirCategoria } from "./categorizar.js";
export type Gasto = {
    descricao: string;
    valor: number;
    categoria: string;
    temTag: boolean;
};

// Centraliza os formatos aceitos para valores, tags e moeda.
const milharComPonto = /^[1-9]\d{0,2}(\.\d{3})+(,\d{1,2})?$/;
const valorSimples = /^\d+([.,]\d{1,2})?$/;
const ehTag = /^#+\p{L}/u;
const valorComecaComMoeda = /^r\$/i;
const tokenEhSimboloDeMoeda = /^r\$$/i;
const prefixoMoedaComEspacos = /^R\$\s*/i;
const separadorDeEspacos = /\s+/;
// Só removemos pontos depois de reconhecer o formato de milhar.
const pontosDeMilhar = /\./g;

function converterValor(texto: string): number | null {
    let textoLimpo = texto.replace(prefixoMoedaComEspacos, "");

    if (milharComPonto.test(textoLimpo)) {
        textoLimpo = textoLimpo.replace(pontosDeMilhar, "").replace(",", ".");
    } else if (valorSimples.test(textoLimpo)) {
        textoLimpo = textoLimpo.replace(",", ".");
    } else {
        return null;
    }

    const valor = Number(textoLimpo);
    if (!Number.isFinite(valor) || valor <= 0) {
        return null;
    }

    return valor;
}

export function interpretar(mensagem: string): Gasto | null {
    const textoLimpo = mensagem.trim();
    if (!textoLimpo) {
        return null;
    }

    const palavras = textoLimpo.split(separadorDeEspacos);

    // Mantém #2 e tags extras na descrição; remove só a primeira tag válida.
    const indiceTag = palavras.findIndex((p) => ehTag.test(p));
    const tag = indiceTag !== -1 ? palavras[indiceTag] : undefined;
    const semTag = palavras.filter((_, i) => i !== indiceTag);
    // O /editar usa isso para preservar uma categoria escolhida por tag.
    const temTag = tag !== undefined;

    // Aceita R$ junto ou separado do valor para não incluí-lo na descrição.
    const textoBrutoDoValor = semTag.pop() ?? "";
    if (!valorComecaComMoeda.test(textoBrutoDoValor) && tokenEhSimboloDeMoeda.test(semTag.at(-1) ?? "")) {
        semTag.pop();
    }

    const descricao = semTag.join(" ");
    if (!descricao) {
        return null;
    }

    // Rejeita valores inválidos antes de categorizar a descrição.
    const valor = converterValor(textoBrutoDoValor);
    if (valor === null) {
        return null;
    }

    // Só categoriza após validar para evitar trabalho desnecessário.
    const categoria = definirCategoria(descricao, tag);

    return { descricao, valor, categoria, temTag };
}
