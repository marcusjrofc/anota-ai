// ==================================================
// CONEXÃO E SCHEMA DO BANCO DE DADOS (TURSO / LIBSQL)
// ==================================================
import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
    throw new Error("Faltam os dados do Turso no .env");
}

export const banco = createClient({ url, authToken });

// Cria a tabela completa para ambientes novos
await banco.execute(`
    CREATE TABLE IF NOT EXISTS gastos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INT NOT NULL,
        nome VARCHAR(255) NOT NULL,
        descricao VARCHAR(255) NOT NULL,
        valor DECIMAL(18,2) NOT NULL,
        gasto_em DATETIME NOT NULL DEFAULT (datetime('now')),
        categoria TEXT NOT NULL DEFAULT 'outros'
    );
`);

// Migração segura: adiciona a coluna categoria caso a tabela já existisse antes
try {
    await banco.execute(
        "ALTER TABLE gastos ADD COLUMN categoria TEXT NOT NULL DEFAULT 'outros'"
    );
} catch (erro) {
    // Ignora apenas o erro esperado quando a coluna já foi criada
    const mensagem = erro instanceof Error ? erro.message : "";
    if (!mensagem.includes("duplicate column name")) {
        throw erro;
    }
}