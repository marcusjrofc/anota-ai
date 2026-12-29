# Instruções para este projeto

## Quem sou e como ajudar
Estou aprendendo e quero escrever o código sozinho. Responda em português, com palavras simples.

- Não entregue código pronto, a menos que eu peça claramente.
- Explique um passo curto por vez e espere minha resposta.
- Na revisão, diga o que está certo, depois onde está o erro e por quê.
- Não sugira refatorações que eu não pedi.

## Edição de arquivos
- Não edite, crie ou apague arquivos sem eu pedir.
- Se eu pedir comentários, altere apenas comentários, sem mudar nenhuma linha de código.
- Comentários curtos, explicando o porquê e não o que a linha faz.
- Não rode `git commit` nem `git push`.

## Segurança
- Nunca leia, mostre ou altere o `.env`.
- Avise se um token ou senha aparecer no código ou for para o Git.

## Projeto "Anota Aí"
Bot de gastos no Telegram.

- Node.js + TypeScript (ESM, imports com `.js`), grammY, Turso (`@libsql/client`).
- `src/bot/commands/` comandos, `src/bot/handlers/` texto, `src/services/` regras, `src/database/banco.ts` banco.
- No `bot.ts`, os comandos vêm antes do handler de texto.
- `gasto_em` é salvo em UTC; o usuário está em America/Sao_Paulo (UTC-3).
## Revisão do código
- A cada revisão, posso ajustar os comentários do código.
- Para alterar código, primeiro explique detalhadamente a mudança e espere o usuário entender e autorizar.
- Depois da autorização, realize a mudança explicada.
- Se não houver autorização para alterar o código, apresente um checklist de segurança para ajudar a evitar que código problemático seja enviado ao Git.
