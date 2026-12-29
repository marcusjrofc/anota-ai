import assert from "node:assert";
import { interpretar } from "../../src/services/interpretar.js";
import test from "node:test";

test("Retorna null quando a mensagem está vazia", () => {

    // Arrange: Prepara uma mensagem vazia para rejeitá-la.
    const mensagem = "";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que a mensagem vazia não gera um gasto.
    assert.strictEqual(resultado, null);
});

test("Interpreta valor com vírgula decimal", () => {

    // Arrange: Usa a vírgula como separador decimal.
    const mensagem = "mercado 24,90";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 24.9, categoria: "alimentação", temTag: false });
});

test("Interpreta valor com ponto decimal", () => {

    // Arrange: Usa ponto para representar os centavos.
    const mensagem = "mercado 24.90";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 24.9, categoria: "alimentação", temTag: false });
});

test("Interpreta valor inteiro", () => {

    // Arrange: Usa um valor inteiro.
    const mensagem = "mercado 25";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 25, categoria: "alimentação", temTag: false });
});

test("Interpreta valor menor que 1 real", () => {

    // Arrange: Usa um valor com centavos menor que um real.
    const mensagem = "mercado 0,50";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 0.5, categoria: "alimentação", temTag: false });
});

test("Interpreta milhar com ponto e sem centavos", () => {

    // Arrange: Usa ponto como separador de milhar.
    const mensagem = "mercado 1.234";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 1234, categoria: "alimentação", temTag: false });
});

test("Interpreta milhar com ponto e centavos", () => {

    // Arrange: Usa ponto como separador de milhar e vírgula para centavos.
    const mensagem = "mercado 1.234,56";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 1234.56, categoria: "alimentação", temTag: false });
});

test("Interpreta R$ colado ao valor", () => {

    // Arrange: Inclui R$ no mesmo termo do valor.
    const mensagem = "mercado R$24,90";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 24.9, categoria: "alimentação", temTag: false });
});

test("Interpreta R$ separado do valor", () => {

    // Arrange: Separa R$ do valor com um espaço.
    const mensagem = "mercado R$ 24,90";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 24.9, categoria: "alimentação", temTag: false });
});

test("Interpreta mensagem com espaços", () => {

    // Arrange: Inclui espaços extras nas pontas e entre os termos.
    const mensagem = " mercado  24,90 ";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere o valor, a categoria e a ausência de tag.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 24.9, categoria: "alimentação", temTag: false });
});

test("Interpreta tags com uma tag no início", () => {

    // Arrange: Coloca a tag antes da descrição.
    const mensagem = "#transporte mercado 10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere a categoria da tag e que ela foi explícita.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 10, categoria: "transporte", temTag: true });
});

test("Interpreta tags com uma tag no meio", () => {

    // Arrange: Coloca a tag entre descrição e valor.
    const mensagem = "mercado #transporte 10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere a categoria da tag e que ela foi explícita.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 10, categoria: "transporte", temTag: true });
});

test("Interpreta tags com uma tag no fim", () => {

    // Arrange: Coloca a tag depois do valor.
    const mensagem = "mercado 10 #transporte";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere a categoria da tag e que ela foi explícita.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 10, categoria: "transporte", temTag: true });
});

test("Interpreta uma tag com acento", () => {

    // Arrange: Coloca a tag com acento.
    const mensagem = "mercado #saúde 10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere a categoria da tag e que ela foi explícita.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 10, categoria: "saúde", temTag: true });
});

test("Interpreta uma tag com vários #", () => {

    // Arrange: Coloca a tag antes da descrição.
    const mensagem = "##transporte mercado 10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confere a categoria da tag e que ela foi explícita.
    assert.deepStrictEqual(resultado, { descricao: "mercado", valor: 10, categoria: "transporte", temTag: true });
});

test("Preserva #2 na descrição", () => {

    // Arrange: Inclui #2, que não deve ser tratado como tag.
    const mensagem = "compra #2 10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Mantém #2 na descrição e não marca uma tag explícita.
    assert.deepStrictEqual(resultado, { descricao: "compra #2", valor: 10, categoria: "outros", temTag: false });
});

test("Mantém # solto na descrição", () => {

    // Arrange: Inclui um # sem texto de tag.
    const mensagem = "compra # 10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Mantém # na descrição e não marca uma tag explícita.
    assert.deepStrictEqual(resultado, { descricao: "compra #", valor: 10, categoria: "outros", temTag: false });
});

test("Tag extra preservada na descrição", () => {

    // Arrange: Inclui duas tags para preservar a segunda na descrição.
    const mensagem = "mercado #transporte #lazer 10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Usa a primeira tag como categoria e mantém a segunda na descrição.
    assert.deepStrictEqual(resultado, { descricao: "mercado #lazer", valor: 10, categoria: "transporte", temTag: true });
});

test("Mensagem composta só por espaços", () => {

    // Arrange: Prepara uma mensagem composta por espaços para rejeitá-la.
    const mensagem = "     ";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que a mensagem vazia não gera um gasto.
    assert.strictEqual(resultado, null);
});

test("Uma mensagem sem descrição", () => {

    // Arrange: Prepara uma mensagem sem descrição para rejeitá-la.
    const mensagem = "10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que um valor sem descrição não gera um gasto.
    assert.strictEqual(resultado, null);
});

test("Uma mensagem somente moeda e valor", () => {

    // Arrange: Prepara uma mensagem somente moeda e valor para rejeitá-la.
    const mensagem = "R$ 10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que um valor somente moeda e valor não gera um gasto.
    assert.strictEqual(resultado, null);
});

test("Rejeita valor zero", () => {

    // Arrange: Prepara um valor zero para rejeitá-lo.
    const mensagem = "mercado 0";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que um valor zero não gera um gasto.
    assert.strictEqual(resultado, null);
});

test("Uma mensagem com valor negativo", () => {

    // Arrange: Prepara uma mensagem com valor negativo para rejeitá-la.
    const mensagem = "mercado -10";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que um valor negativo não gera um gasto.
    assert.strictEqual(resultado, null);
});

test("Rejeita valor com três casas decimais", () => {

    // Arrange: Usa mais casas decimais do que o formato permite.
    const mensagem = "mercado 0.500";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que o formato inválido retorna null.
    assert.strictEqual(resultado, null);
});

test("Rejeita vírgula com três casas decimais", () => {

    // Arrange: Usa vírgula seguida de três casas decimais.
    const mensagem = "mercado 1,234";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que o formato inválido retorna null.
    assert.strictEqual(resultado, null);
});

test("Rejeita notação científica", () => {

    // Arrange: Usa um formato científico que não é aceito como valor.
    const mensagem = "mercado 1e3";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que o formato inválido retorna null.
    assert.strictEqual(resultado, null);
});

test("Rejeita duas tags no final", () => {

    // Arrange: Coloca duas tags depois do valor.
    const mensagem = "mercado 10 #transporte #saúde";

    // Act: Chama a função pública com a mensagem preparada.
    const resultado = interpretar(mensagem);

    // Assert: Confirma que duas tags no final são rejeitadas.
    assert.strictEqual(resultado, null);
});
