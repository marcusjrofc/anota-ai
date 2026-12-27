# Anota Aí — Bot de Gastos no Telegram

Bot desenvolvido em **TypeScript / Node.js** com **grammY** e **Turso** para registrar e consultar gastos pessoais diretamente pelo Telegram, enviando mensagens simples como `mercado 45,90`.

## Funcionalidades

- **Registro rápido por texto:** envia descrição e valor em linguagem natural (ex.: `uber centro 24,90`) e o bot salva no banco automaticamente.
- **`/start`:** mensagem inicial de boas-vindas ao usuário.
- **`/ultimos`:** lista os 5 gastos mais recentes do usuário com `#id`, descrição, valor (`R$`) e data no fuso de Brasília.
- **`/total`:** exibe botões interativos (`Mês`, `Semana` e `Dia`) e calcula a soma dos gastos do período selecionado (`Mês` e `Dia` consideram o fuso `-03:00`; `Semana` considera os últimos 7 dias).
- **`/apagar <id>`:** exclui um gasto específico garantindo que ele pertença ao próprio usuário.

## Tecnologias

- **Node.js** + **TypeScript**
- **[grammY](https://grammy.dev/)** (framework para bots do Telegram)
- **[Turso](https://turso.tech/)** (banco de dados SQLite/LibSQL distribuído)

## Estrutura do Projeto

```text
src/
├── bot/
│   ├── commands/
│   │   ├── apagar.ts          # Comando /apagar <id>
│   │   ├── start.ts           # Comando /start
│   │   ├── total.ts           # Comando /total e callbacks dos botões
│   │   └── ultimos.ts         # Comando /ultimos
│   ├── handlers/
│   │   └── registrarGastos.ts # Handler de texto para registrar novos gastos
│   └── bot.ts                 # Instância principal e registro dos módulos
├── database/
│   └── banco.ts               # Conexão com o Turso e criação da tabela gastos
├── services/
│   ├── formatar.ts            # Formatação de valores (pt-BR) e datas (America/Sao_Paulo)
│   └── interpretar.ts         # Extração de { descricao, valor } a partir do texto
└── server.ts                  # Ponto de entrada da aplicação
```

> **Ordem dos middlewares:** no `bot.ts`, os comandos com `/` são registrados antes do `registrarGastosHandler`, evitando que o handler genérico de texto intercepte comandos.

## Como rodar localmente

1. Clone o repositório e instale as dependências:
   ```bash
   git clone <url-do-seu-repositorio>
   cd <pasta-do-projeto>
   npm install
   ```

2. Configure as variáveis de ambiente (arquivo `.env`):
   ```env
   TELEGRAM_BOT_TOKEN=seu_token_do_botfather
   # Adicione aqui as variáveis de conexão/autenticação do Turso usadas em src/database/banco.ts
   ```

3. Inicie o projeto conforme os scripts configurados no seu `package.json` (apontando para `src/server.ts`):
   ```bash
   npm run dev
   ```

## Exemplos de uso no Telegram

| Mensagem | Ação |
| --- | --- |
| `/start` | Exibe a saudação inicial |
| `mercado 45,90` | Salva o gasto e confirma o valor formatado |
| `uber centro 24.90` | Também aceita ponto como separador decimal |
| `/ultimos` | Lista os 5 últimos lançamentos |
| `/total` | Abre os botões **Mês**, **Semana** e **Dia** |
| `/apagar 2` | Remove o gasto de ID `#2` (se pertencer ao usuário) |

## Próximos passos

- [ ] Interface web (front-end) para visualização e gerenciamento dos gastos
- [ ] Categorias de gastos e filtros personalizados
- [ ] Testes automatizados para os serviços (`interpretar` e `formatar`)