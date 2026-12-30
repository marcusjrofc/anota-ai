import assert from "node:assert";
import test from "node:test";
import { formatarValor, formatarData } from "../../src/services/formatar.js";

test("Formata valor com duas casas decimais e vírgula", () => {

    // Arrange: prepara um valor com apenas uma casa decimal.
    const valor = 45.9;

    // Act: converte o valor para o formato usado pelo bot.
    const resultado = formatarValor(valor);

    // Assert: confirma a vírgula decimal e o preenchimento dos centavos.
    assert.strictEqual(resultado, "45,90");
});

test("Formata valor inteiro com centavos zerados", () => {

    // Arrange: prepara um valor inteiro sem centavos.
    const valor = 1200;

    // Act: converte o valor para o formato usado pelo bot.
    const resultado = formatarValor(valor);

    // Assert: confirma que os centavos aparecem como zero.
    assert.strictEqual(resultado, "1200,00");
});

test("Formata zero com duas casas decimais", () => {

    // Arrange: prepara o valor zero.
    const valor = 0;

    // Act: converte o valor para o formato usado pelo bot.
    const resultado = formatarValor(valor);

    // Assert: confirma que zero também mantém as duas casas decimais.
    assert.strictEqual(resultado, "0,00");
});

test("Formata data UTC no horário de São Paulo", () => {

    // Arrange: prepara um timestamp UTC para converter ao fuso local.
    const data = "2026-12-29 18:30:00";

    // Act: formata a data para exibição ao usuário.
    const resultado = formatarData(data);

    // Assert: confirma a conversão de UTC para o horário de São Paulo.
    assert.strictEqual(resultado, "29/12/2026, 15:30");
});

test("Preserva texto original quando a data é inválida", () => {

    // Arrange: prepara um texto que não representa uma data válida.
    const data = "data inválida";

    // Act: tenta formatar o texto como uma data.
    const resultado = formatarData(data);

    // Assert: confirma que o texto original é mantido quando a data não pode ser interpretada.
    assert.strictEqual(resultado, data);
});

test("Pode voltar um dia ao converter UTC para São Paulo", () => {

    // Arrange: prepara um horário UTC que corresponde à noite do dia anterior em São Paulo.
    const data = "2026-12-29 02:30:00";

    // Act: converte o timestamp para o fuso de São Paulo.
    const resultado = formatarData(data);

    // Assert: confirma que a data local corresponde ao dia anterior.
    assert.strictEqual(resultado, "28/12/2026, 23:30");
});

test("Formata timestamp com Z no horário de São Paulo", () => {

    // Arrange: prepara um timestamp que já informa UTC com o sufixo Z.
    const data = "2026-12-29T18:30:00Z";

    // Act: formata o timestamp no fuso de São Paulo.
    const resultado = formatarData(data);

    // Assert: confirma que o horário UTC foi convertido para o horário local.
    assert.strictEqual(resultado, "29/12/2026, 15:30");
});

test("Formata NaN como zero", () => {

    // Arrange: prepara um número que não representa um valor finito.
    const valor = NaN;

    // Act: tenta formatar o valor numérico.
    const resultado = formatarValor(valor);

    // Assert: confirma o valor de segurança usado para entradas não finitas.
    assert.strictEqual(resultado, "0,00");
});
