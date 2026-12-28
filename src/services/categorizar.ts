// ==================================================
// SERVIÇO DE CATEGORIZAÇÃO DE GASTOS
// Define a categoria pela #tag informada ou por palavras-chave
// ==================================================

// Mapeamento de categorias oficiais e suas palavras-chave (sem acentos)
const categorias: Record<string, string[]> = {
    "alimentação": ["lanche", "ifood", "mercado", "feira"],
    "transporte": ["uber", "lotacao", "onibus", "metro"],
    "saúde": ["medico", "dentista", "cirurgia", "farmacia"],
};

// Padroniza o texto em minúsculas e remove acentos para facilitar a comparação
function limpar(texto: string): string {
    return texto.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")
}

export function normalizarCategoria(texto: string): string | undefined {
    const tag = limpar(texto.trim().replace(/^#+/, ''));
    if (!tag) {
        return undefined;
    }
    const oficial = Object.keys(categorias).find((nome) => limpar(nome) === tag);
    return oficial ?? tag;
}

export function definirCategoria(descricao: string, tagInformada?: string): string {
    // Prioriza a #tag enviada pelo usuário, removendo todos os "#" do início
    if (tagInformada) {
        const tag = normalizarCategoria(tagInformada);
        if (tag) {
            return tag;
        }
    }

    // Divide a descrição ignorando pontuação e múltiplos espaços seguidos
    const palavras = limpar(descricao).split(/[^a-z0-9]+/);

    // Busca a primeira categoria com alguma palavra-chave presente na descrição
    for (const [nome, lista] of Object.entries(categorias)) {
        if (palavras.some((p) => lista.includes(p))) {
            return nome;
        }
    }

    // Categoria padrão quando nenhuma tag ou palavra-chave corresponde
    return 'outros';
}