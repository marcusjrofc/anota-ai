const categorias: Record<string, string[]> = {
    "alimentação": ["lanche", "ifood", "mercado", "feira"],
    "transporte": ["uber", "lotacao", "onibus", "metro"],
    "saúde": ["medico", "dentista", "cirurgia", "farmacia"],
};

function limpar(texto: string): string {
    return texto.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")
}

export function definirCategoria(descricao: string, tagInformada?: string): string {
    if (tagInformada) {
        const tag = limpar(tagInformada.replace('#', ''));
        const oficial = Object.keys(categorias).find((nome) => limpar(nome) === tag);
        if(tag){
            return oficial ?? tag;
        }
    }

    const palavras = limpar(descricao).split(" ");

    for (const [nome, lista] of Object.entries(categorias)) {
        if (palavras.some((p) => lista.includes(p))) {
            return nome;
        }
    }

    return 'outros';
}