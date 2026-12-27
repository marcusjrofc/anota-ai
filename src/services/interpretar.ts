type Gasto = {
    descricao: string;
    valor: number;
};
export function interpretar(mensagem: string): Gasto | null {
    const palavras = mensagem.split(" ");
    const ultimo = palavras.pop() ?? "";
    const descricao = palavras.join(" ");
    const valor = Number(ultimo.replace(",","."));
    if(Number.isNaN(valor)){
        return null
    }
    return { descricao: descricao, valor: valor };
}