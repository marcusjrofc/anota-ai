// ==================================================
// SERVIÇO DE FORMATAÇÃO
// Converte valores numéricos e datas para o padrão pt-BR
// ==================================================

// Formata um número como moeda sem símbolo (ex: 45.9 -> "45,90")
export function formatarValor(valor: number): string {
    if (!Number.isFinite(valor)) {
        return "0,00";
    }

    return valor.toFixed(2).replace(".", ",");
}

// Converte timestamp do banco (UTC) para data local de São Paulo (DD/MM/AAAA)
export function formatarData(texto: string): string {
    const normalizado = texto.trim().replace(" ", "T");
    const isoUtc = normalizado.endsWith("Z") ? normalizado : `${normalizado}Z`;
    const data = new Date(isoUtc);

    if (Number.isNaN(data.getTime())) {
        return texto;
    }

    return data.toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
        timeZone: "America/Sao_Paulo",
    });
}