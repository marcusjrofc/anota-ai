import assert from "node:assert";
import test from "node:test";
import { definirCategoria } from "../../src/services/categorizar.js";

test("Define alimentação quando a descrição contém mercado", () => {

    // Arrange: prepara uma descrição com uma palavra-chave de alimentação.
    const descricao = "mercado";

    // Act: pede a categoria correspondente à descrição.
    const resultado = definirCategoria(descricao);

    // Assert: confirma que "mercado" pertence à categoria alimentação.
    assert.strictEqual(resultado, "alimentação");
});

test("Prioriza a tag informada sobre a categoria sugerida pela descrição", () => {

    // Arrange: prepara uma descrição que sugere alimentação e uma tag de transporte.
    const descricao = "mercado";
    const tag = "transporte";

    // Act: define a categoria considerando a descrição e a tag informada.
    const resultado = definirCategoria(descricao, tag);

    // Assert: confirma que a tag tem prioridade sobre a palavra-chave da descrição.
    assert.strictEqual(resultado, "transporte");
});

test("Define outros quando não há tag nem palavra-chave reconhecida", () => {

    // Arrange: prepara uma descrição sem palavra-chave de categoria conhecida.
    const descricao = "presente";

    // Act: solicita uma categoria sem informar uma tag.
    const resultado = definirCategoria(descricao);

    // Assert: confirma o uso da categoria padrão.
    assert.strictEqual(resultado, "outros");
});

test("Reconhece ônibus como transporte mesmo com acento", () => {

    // Arrange: prepara uma palavra-chave escrita com acento.
    const descricao = "ônibus";

    // Act: identifica a categoria correspondente à descrição.
    const resultado = definirCategoria(descricao);

    // Assert: confirma que a normalização reconhece a palavra-chave.
    assert.strictEqual(resultado, "transporte");
});

test("Normaliza tag com letras maiúsculas e acento", () => {

    // Arrange: combina uma descrição sem palavra-chave com uma tag em maiúsculas.
    const descricao = "hospital";
    const tag = "SAÚDE";

    // Act: define a categoria usando a tag informada.
    const resultado = definirCategoria(descricao, tag);

    // Assert: confirma que a tag corresponde à categoria oficial.
    assert.strictEqual(resultado, "saúde");
});

test("Preserva uma tag personalizada fora das categorias oficiais", () => {

    // Arrange: prepara uma descrição sem palavra-chave e uma categoria personalizada.
    const descricao = "teste";
    const categoria = "viagem";

    // Act: define a categoria usando a tag personalizada.
    const resultado = definirCategoria(descricao, categoria);

    // Assert: confirma que a tag personalizada é preservada.
    assert.strictEqual(resultado, "viagem");
});

test("Remove vários # do início da tag informada", () => {

    // Arrange: prepara uma tag oficial com vários # no início.
    const descricao = "teste";
    const tag = "##saúde";

    // Act: define a categoria usando a tag informada.
    const resultado = definirCategoria(descricao, tag);

    // Assert: confirma que os # extras não alteram a categoria oficial.
    assert.strictEqual(resultado, "saúde");
});

test("Reconhece palavra-chave mesmo com pontuação na descrição", () => {

    // Arrange: separa a palavra-chave do restante da descrição por uma vírgula.
    const descricao = "compra, mercado";

    // Act: identifica a categoria correspondente à descrição.
    const resultado = definirCategoria(descricao);

    // Assert: confirma que a pontuação não impede o reconhecimento da palavra-chave.
    assert.strictEqual(resultado, "alimentação");
});

test("Define saúde quando a palavra-chave farmacia está sem acento", () => {

    // Arrange: prepara uma descrição com a palavra-chave "farmacia" sem acento.
    const descricao = "farmacia saúde";

    // Act: identifica a categoria correspondente à descrição.
    const resultado = definirCategoria(descricao);

    // Assert: confirma que a palavra-chave pertence à categoria saúde.
    assert.strictEqual(resultado, "saúde");
});

test("Reconhece a palavra-chave farmácia com acento", () => {

    // Arrange: prepara uma descrição com a palavra-chave escrita com acento.
    const descricao = "farmácia saúde";

    // Act: identifica a categoria correspondente à descrição.
    const resultado = definirCategoria(descricao);

    // Assert: confirma que a normalização reconhece a palavra-chave com acento.
    assert.strictEqual(resultado, "saúde");
});

test("Reconhece palavra-chave mesmo escrita em maiúsculas", () => {

    // Arrange: prepara uma palavra-chave em letras maiúsculas.
    const descricao = "MERCADO";

    // Act: identifica a categoria correspondente à descrição.
    const resultado = definirCategoria(descricao);

    // Assert: confirma que a comparação ignora diferenças entre maiúsculas e minúsculas.
    assert.strictEqual(resultado, "alimentação");
});
