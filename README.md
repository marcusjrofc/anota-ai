# Anota Aí — Bot de Gastos no Telegram

Bot desenvolvido em **TypeScript / Node.js** com **grammY** e **Turso** para registrar e consultar gastos pessoais diretamente pelo Telegram, enviando mensagens simples como `mercado 45,90` ou com `#categoria` opcional.

## Funcionalidades

- **Registro rápido por texto:** envia descrição e valor em linguagem natural (ex.: `uber centro 24,90`, `mercado R$24,90` ou `mercado 1.234,56`) e o bot salva no banco automaticamente. Aceita vírgula ou ponto decimal, separador de milhar com ponto e `R$` junto ou separado do valor. Ignora mensagens iniciadas com `/` para não conflitar com comandos.
- **Categorização automática e por `#tag`:** classifica gastos por palavras-chave em `alimentação`, `transporte` e `saúde`, ignorando acentos e pontuação; usa `outros` quando nenhuma palavra-chave corresponde. Também aceita `#tag` opcional em qualquer posição da mensagem, incluindo categorias personalizadas como `#pets`, e ignora `#` soltos ou seguidos de número (como `#2`) e `#` extras no início (ex.: `##saúde`).
- **Menu de comandos no Telegram:** configurado automaticamente ao iniciar o servidor via `setMyCommands` com os principais comandos do dia a dia.
- **`/start`:** envia a saudação inicial com instruções rápidas de uso e a lista de comandos.
- **`/ajuda` (ou `/help`):** exibe novamente o guia rápido de uso e os comandos disponíveis.
- **`/ultimos [categoria]`:** lista os 5 gastos mais recentes do usuário com `#id`, descrição, valor (`R$`), categoria e data no fuso de Brasília. A categoria é opcional e aceita categorias personalizadas, como `pets`.
- **`/total [categoria]`:** exibe botões interativos (`Mês`, `Semana` e `Dia`) e calcula a soma do período selecionado, opcionalmente filtrando pela categoria. `Mês` e `Dia` consideram o fuso `-03:00`; `Semana` considera os últimos 7 dias.
- **`/resumo`:** exibe o resumo dos gastos do mês atual agrupados por categoria e o total geral.
- **`/editar <id> <descrição> <valor> [#tag]`:** edita um gasto existente pertencente ao próprio usuário. Quando nenhuma `#tag` é informada, mantém a categoria anterior.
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
│   │   ├── editar.ts          # Comando /editar
│   │   ├── resumo.ts          # Comando /resumo por categoria
│   │   ├── start.ts           # Comandos /start, /ajuda e /help
│   │   ├── total.ts           # Comando /total e callbacks dos botões
│   │   └── ultimos.ts         # Comando /ultimos
│   ├── handlers/
│   │   └── registrarGastos.ts # Handler de texto para registrar gastos (ignora /)
│   └── bot.ts                 # Instância principal e registro dos módulos
├── database/
│   └── banco.ts               # Conexão com o Turso e criação da tabela gastos
├── services/
│   ├── categorizar.ts         # Categorização por #tag ou palavras-chave
│   ├── formatar.ts            # Formatação de valores (pt-BR) e datas (America/Sao_Paulo)
│   └── interpretar.ts         # Extração de { descricao, valor, categoria } e #tag opcional
└── server.ts                  # Ponto de entrada: inicializa banco, menu de comandos e bot
```

> **Proteção contra comandos:** no `bot.ts`, os comandos com `/` são registrados antes do `registrarGastosHandler`, e o próprio handler descarta mensagens iniciadas por `/`.

## Como rodar localmente

1. Clone o repositório e instale as dependências:
   ```bash
   git clone [https://github.com/marcusjrofc/anota-ai.git](https://github.com/marcusjrofc/anota-ai.git)
   cd anota-ai
   npm install
   ```

2. Crie o arquivo `.env` a partir do modelo `.env.example` e preencha suas credenciais:
   ```bash
   cp .env.example .env
   ```
   ```env
   TELEGRAM_BOT_TOKEN=seu_token_do_botfather
   TURSO_DATABASE_URL=sua_url_do_turso
   TURSO_AUTH_TOKEN=seu_token_do_turso
   ```

3. Inicie o bot:
   ```bash
   # Desenvolvimento (com recarregamento automático)
   npm run dev

   # Execução padrão
   npm start

   # Testes automatizados
   npm test

   # Verificação de tipos TypeScript
   npm run typecheck
   ```

## Exemplos de uso no Telegram

| Mensagem | Ação |
| --- | --- |
| `/start` | Exibe a saudação inicial e o guia rápido de comandos |
| `/ajuda` ou `/help` | Mostra as instruções de uso novamente |
| `mercado 45,90` | Salva e categoriza automaticamente em `alimentação` |
| `uber centro 24.90` | Aceita ponto decimal e categoriza em `transporte` |
| `lanche, suco 25` | Ignora a pontuação e categoriza em `alimentação` |
| `farmacia ##saúde 30` | Remove os `#` extras e usa a categoria `saúde` |
| `camisa #2 50` | Mantém `#2` na descrição e salva em `outros` |
| `/ultimos` | Lista os 5 últimos lançamentos com `#id` |
| `/ultimos transporte` | Lista os 5 lançamentos mais recentes da categoria `transporte` |
| `/total` | Abre os botões **Mês**, **Semana** e **Dia** |
| `/total pets` | Abre os períodos para somar gastos da categoria personalizada `pets` |
| `/resumo` | Mostra os gastos do mês agrupados por categoria |
| `/editar 2 uber 30,00` | Atualiza descrição e valor do gasto `#2` mantendo a categoria atual |
| `/editar 2 mercado 120,00 #alimentação` | Atualiza descrição, valor e altera a categoria do gasto `#2` |
| `/apagar 2` | Remove o gasto de ID `#2` (se pertencer ao usuário) |

## Próximos passos

- [x] Categorização automática por palavras-chave e manual por `#tag`
- [x] Resumo mensal por categoria (`/resumo`) e menu de comandos no Telegram
- [ ] Interface web (front-end) para visualização e gerenciamento dos gastos
- [x] Filtros por categoria nos comandos `/ultimos` e `/total`
- [x] Testes automatizados para o serviço `interpretar`
- [x] Testes automatizados para os serviços `categorizar` e `formatar`
