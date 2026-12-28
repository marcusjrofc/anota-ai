# Anota Aí — Bot de Gastos no Telegram

Bot desenvolvido em **TypeScript / Node.js** com **grammY** e **Turso** para registrar e consultar gastos pessoais diretamente pelo Telegram, enviando mensagens simples como `mercado 45,90` ou com `#categoria` opcional.

## Funcionalidades

- **Registro rápido por texto:** envia descrição e valor em linguagem natural (ex.: `uber centro 24,90`) e o bot salva no banco automaticamente. Ignora mensagens iniciadas com `/` para não conflitar com comandos.
- **Categorização automática e por `#tag`:** classifica gastos por palavras-chave em `alimentação`, `transporte`, `saúde` ou `outros` (ignorando acentos e pontuação). Também aceita `#tag` opcional em qualquer posição da mensagem (ex.: `#alimentação`), ignorando `#` soltos ou seguidos de número (como `#2`) e limpando `#` extras no início (ex.: `##uber`).
- **`/start`:** mensagem inicial de boas-vindas ao usuário.
- **`/ultimos`:** lista os 5 gastos mais recentes do usuário com `#id`, descrição, valor (`R$`) e data no fuso de Brasília.
- **`/total`:** exibe botões interativos (`Mês`, `Semana` e `Dia`) e calcula a soma dos gastos do período selecionado (`Mês` e `Dia` consideram o fuso `-03:00`; `Semana` considera os últimos 7 dias).
- **`/editar`:** permite editar um gasto já registrado pertencente ao próprio usuário.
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
│   │   ├── start.ts           # Comando /start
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
└── server.ts                  # Ponto de entrada da aplicação
```

> **Proteção contra comandos:** no `bot.ts`, os comandos com `/` são registrados antes do `registrarGastosHandler`, e o próprio handler descarta mensagens iniciadas por `/`.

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
| `mercado 45,90` | Salva e categoriza automaticamente em `alimentação` |
| `uber centro 24.90` | Aceita ponto decimal e categoriza em `transporte` |
| `lanche, suco 25` | Ignora a pontuação e categoriza em `alimentação` |
| `farmacia ##saúde 30` | Remove os `#` extras e usa a categoria `saúde` |
| `camisa #2 50` | Mantém `#2` na descrição e salva em `outros` |
| `/ultimos` | Lista os 5 últimos lançamentos |
| `/total` | Abre os botões **Mês**, **Semana** e **Dia** |
| `/editar` | Edita um gasto existente do usuário |
| `/apagar 2` | Remove o gasto de ID `#2` (se pertencer ao usuário) |

## Próximos passos

- [x] Categorização automática por palavras-chave e manual por `#tag`
- [ ] Interface web (front-end) para visualização e gerenciamento dos gastos
- [ ] Filtros personalizados por categoria
- [ ] Testes automatizados para os serviços (`interpretar`, `categorizar` e `formatar`)