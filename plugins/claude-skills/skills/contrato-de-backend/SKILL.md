---
name: contrato-de-backend
description: Contrato de qualidade para código de backend — API, serviço, worker, script, CLI, migração — sem quebrar o que funciona. Checagens automáticas (testes, tipos, lint, audit de dependências, segredos e sobras de debug no diff) limitam as notas; rubrica com âncoras 4/6/8/10; avaliador separado que só vê o diff e os relatórios; antes/depois das rotas (status, formato da resposta, latência p50/p95) acusa quebra de contrato; modo rápido para ajustes e completo (máx. 4 rodadas) para features novas. Sem dependências, só Node 18+. Use ao terminar trabalho de backend (endpoint, regra de negócio, banco, integração, job, script) antes de declarar pronto, ou quando o usuário pedir "revisa o backend", "deixa isso robusto", "aplica o contrato de backend" ou invocar /contrato-de-backend.
---

# Contrato de backend

Irmão do `contrato-de-estilo`, para o que não tem tela: API, serviço, worker, fila, script, CLI, migração.
O objetivo é entregar código correto, seguro e observável sem quebrar quem já usa.

## 0. Padrão de entrega

Ao terminar uma tarefa de backend:

1. Não declarar "pronto" ainda.
2. Escolher o modo (seção 1) e rodar o loop dele no que a tarefa mexeu (não no projeto inteiro).
3. Se alguma nota ficar abaixo de 8, corrigir antes de entregar. Se bater o limite de rodadas, entregar com o relatório de parada da seção 1.
4. Entregar com a tabela de notas final, o resultado do `check.mjs` e o antes/depois das rotas (quando houver API).

Tarefa que mexe em backend **e** interface: este contrato no backend, `contrato-de-estilo` nas telas.

### O "antes" quando a tarefa já terminou

1. **Capturar no início da próxima vez.** Ao começar qualquer tarefa com API, rodar `probe.mjs --label before` antes de editar.
2. **Recuperar do git.** `git worktree add out/_before HEAD`, instalar as dependências **dentro** do worktree (`npm ci`, `pip install -r ...`, etc.), subir o servidor dele numa porta diferente, rodar `probe.mjs --label before` contra essa porta, derrubar o servidor e `git worktree remove out/_before`. Não usar `git stash` nem `checkout` na pasta de trabalho.
3. **Sem antes.** Entregar só o "depois" e dizer explicitamente que não houve comparação.

## 1. Modos

| | Rápido | Completo |
|---|---|---|
| Quando | Correção de bug, ajuste em endpoint existente, refatoração pequena, até ~3 arquivos | Endpoint ou serviço novo, mudança de schema/migração, integração externa, autenticação, pedido explícito |
| `check.mjs` | Obrigatório | Obrigatório |
| `probe.mjs` | Só as rotas tocadas, se houver API | Todas as rotas tocadas e as vizinhas que dependem do mesmo código |
| Notas | Você mesmo, com a rubrica, só nos critérios que a tarefa tocou | Avaliador separado (subagente), com a rubrica, em todos os critérios |
| Rodadas | 1 rodada; se algo ficar < 8, corrige e roda de novo só o `check.mjs` | Até todas as notas 8+, **no máximo 4 rodadas** |
| Entrega | 1 linha por critério tocado + falhas corrigidas | Tabela completa + antes/depois + o que mudou por rodada |

Na dúvida entre os dois, usar o rápido e dizer ao usuário que o completo está disponível.
Mexeu em autenticação, permissão, pagamento ou migração destrutiva: sempre completo.

### Limite de rodadas (modo completo)

Uma rodada = corrigir → `check.mjs` → `probe.mjs` → avaliador. Na 4ª rodada, se ainda houver nota < 8, **parar** e entregar com este relatório, sem começar a 5ª:

```
Parei na rodada 4 de 4.
Notas finais: <tabela>
Ainda abaixo de 8:
- <critério> (<nota>) — o que trava: <causa concreta> — o que resolveria: <decisão ou recurso que falta>
Evolução: rodada 1 <média> → 2 <média> → 3 <média> → 4 <média>
```

Pare antes da 4ª também se duas rodadas seguidas não subirem nenhuma nota: o problema não é de execução. Geralmente falta um requisito, um ambiente de teste, uma credencial ou uma decisão do usuário. Diga qual.

## 2. Ferramentas

Scripts em `${CLAUDE_SKILL_DIR}/scripts/` (`${CLAUDE_SKILL_DIR}` = a pasta deste `SKILL.md`; se a variável não expandir, use o caminho real, ex.: `~/.claude/skills/contrato-de-backend`). Só precisam de Node 18+, sem instalação. Rodar sempre na raiz do projeto.

### Checar

```bash
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs"              # diff contra HEAD + arquivos novos
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" --base main  # diff contra outro ref
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" --src src --full   # sem git ou projeto inteiro
```

- Detecta a stack (Node, Python, Go, Rust) e roda **só o que o projeto já tem**: testes, tipos, lint, audit. Não instala nada.
  - Node: scripts `test`, `typecheck`/`tsc --noEmit`, `lint` do `package.json`; `npm audit`.
  - Python: `pytest`, `mypy`/`pyright`, `ruff`/`flake8` (se configurados no projeto); `pip-audit` se instalado.
  - Go: `go test`, `go vet`, `golangci-lint`, `govulncheck`. Rust: `cargo test`, `check`, `clippy`, `audit`.
- Cada etapa sai como `passou`, `falhou`, `nao-configurado` ou `nao-verificado` (ex.: audit offline). **"Não configurado" nunca conta como passou.**
- Varre só as linhas adicionadas no diff (dívida antiga não trava a tarefa nova):
  - **Tetos:** segredo no código (o valor nunca é impresso), sobra de debug (`console.log`, `print(`, `debugger`, `pdb`, `dbg!`...), marcador de conflito de merge, `.env` fora do `.gitignore`.
  - **Suspeitas** (não limitam nota, vão pro avaliador): SQL montado com string, `catch`/`except` vazio, HTTP sem timeout, TODO novo, CORS `*`, TLS desligado, `eval`/`exec`/`shell=True`.
  - Falso positivo: comentário `contrato:ok` na linha. Use pouco e só com motivo.
- Saída: resumo no console, `out/check-backend.json` e código de saída 1 se algum critério ficou limitado.
- Testes lentos: `--timeout 600` (segundos por comando). Pular etapa: `--skip audit,lint`.

### Antes/depois das rotas

Reaproveitar o servidor de dev que já estiver no ar; subir no máximo um.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/probe.mjs" --url http://localhost:3000 --routes "GET /health,GET /api/users/1" --label before
# ... fazer as mudanças ...
node "${CLAUDE_SKILL_DIR}/scripts/probe.mjs" --url http://localhost:3000 --routes "GET /health,GET /api/users/1" --label after
node "${CLAUDE_SKILL_DIR}/scripts/probe.mjs" --compare out/probe/before.json out/probe/after.json
```

- Mede por rota: status, content-type, **formato** da resposta (chaves e tipos, nunca valores) e latência p50/p95 em `--n` requisições (padrão 20).
- `--compare` acusa **quebra**: status mudou de família ou virou 5xx, campo removido, tipo mudou, resposta deixou de ser JSON, mais erros. Acusa **regressão**: p95 subiu mais que `--limiar` (padrão 25%) e mais de 5 ms. Campo novo é só informação.
- Rotas com corpo ou cabeçalho: `--routes-file rotas.json` com `[{ "method": "POST", "path": "/x", "body": {...} }]`. Autenticação: `--header "Authorization: Bearer ..."` (não vai pro JSON).
- **Segurança:** só GET/HEAD/OPTIONS por padrão. POST/PUT/PATCH/DELETE pedem `--allow-write` e devem rodar contra banco de teste. URL fora de localhost pede `--allow-remote`. Nunca rodar contra produção.
- Sem API (worker, script, CLI): o "antes/depois" é a saída dos testes e, se fizer sentido, a saída do comando em uma entrada fixa (`out/before.txt` x `out/after.txt`).

## 3. Antes de mexer em qualquer coisa

1. Identificar o tipo: API HTTP (Express, Fastify, Hono, Nest, FastAPI, Django, Flask, Gin...), worker/fila, script/CLI, serverless (Netlify/Vercel functions), migração.
2. Descobrir como rodar os testes e o servidor de dev. Se o projeto não tem teste nenhum, dizer isso ao usuário logo no começo.
3. Mapear o contrato atual: rotas, formato das respostas, códigos de erro, variáveis de ambiente, schema do banco.
4. Capturar o "antes" com `probe.mjs --label before` (se houver API) e rodar `check.mjs` uma vez para saber o estado de partida.

## 4. Rotas de melhoria

- **Rota A — Contrato primeiro:** validar entrada na borda (schema: zod, pydantic, joi, validator), formato de resposta e de erro padronizado, códigos HTTP certos.
- **Rota B — Caminho infeliz:** para cada operação, o que acontece com entrada inválida, recurso inexistente, sem permissão, dependência fora do ar, timeout, chamada repetida. Cada caso com teste.
- **Rota C — Dados:** transação onde há mais de uma escrita, índice para o que é consultado, migração reversível, nada de N+1 nos laços.
- **Rota D — Operação:** log estruturado nos pontos de decisão, erro com contexto (sem segredo), timeout e retry com limite em toda chamada externa, configuração por variável de ambiente.

Ordem padrão: A → B → C → D.

## 5. Contrato

- **Não quebrar quem usa.** Não remover campo, mudar tipo, renomear rota nem mudar o significado de um status sem pedido explícito. Mudança incompatível = nova versão ou campo novo ao lado do antigo.
- **Não mudar comportamento além do pedido.** Refatoração e tarefa nova não andam no mesmo passo.
- **Toda mudança de comportamento tem teste.** Bug corrigido ganha um teste que falhava antes.
- **Nenhum segredo no código.** Segredo vem de variável de ambiente ou cofre; `.env` no `.gitignore`; `.env.example` com nomes e sem valores.
- **Entrada é hostil.** Validar tipo, tamanho e formato antes de usar. SQL só com parâmetro. Nada de `eval`, `shell=True` ou caminho de arquivo montado com entrada do usuário.
- **Erro nunca vaza interno.** Cliente recebe mensagem e código; stack trace e detalhes vão para o log.
- **Toda chamada externa tem timeout.** Retry só em operação idempotente, com limite e espera crescente.
- **Migração tem volta.** `down` ou plano de reversão escrito; nunca apagar coluna/tabela no mesmo deploy que para de usá-la.
- **Idempotência onde há retry.** Webhook, fila e pagamento aguentam a mesma mensagem duas vezes.

### Defaults proibidos

- `catch (e) {}` / `except: pass` / erro engolido sem log.
- `console.log`/`print` no lugar de logger; log com senha, token, CPF ou cartão.
- `SELECT *` em rota pública; consulta dentro de laço.
- Status 200 com `{ "error": ... }` no corpo; 500 para erro de validação.
- Configuração hardcoded (URL, porta, credencial, limite).
- Teste que só cobre o caminho feliz; teste que depende de rede externa ou da ordem de execução.
- `any`/`# type: ignore` para calar o verificador de tipos.

## 6. Loop antes de entregar

1. Rodar `check.mjs`. Cada falha limita a nota de um critério a **no máximo 6**, sem exceção:

   | Falha automática | Critério limitado a 6 |
   |---|---|
   | Teste falhou ou estourou o tempo | correção |
   | Nenhum teste configurado | correção |
   | Erro de tipo | correção, manutenção |
   | Lint falhou | manutenção |
   | Audit com vulnerabilidade alta/crítica | segurança |
   | Segredo no diff / `.env` fora do `.gitignore` | segurança |
   | Sobra de debug | manutenção; observabilidade se for print/console.log |
   | Marcador de conflito de merge | correção, manutenção |
   | Quebra no `probe.mjs --compare` (não pedida) | contrato |
   | Regressão de p95 no `probe.mjs --compare` | desempenho |

2. Rodar `probe.mjs` (depois) e o `--compare`. LER o `out/probe/compare.json`.
3. Dar nota de 1 a 10 usando as âncoras de `references/rubrica.md` (4, 6, 8, 10 por critério), respeitando os tetos do passo 1.
   - **Modo completo:** a nota vem de um avaliador separado que só vê o diff, os relatórios e a rubrica. Prompt e regras em `references/avaliador.md`. Nota final = menor valor entre avaliador e teto. Divergência de 2+ pontos: vale a do avaliador.
   - **Modo rápido:** você mesmo dá a nota, com a rubrica aberta.

   Critérios:
   - correção (faz o que foi pedido, com testes que provam)
   - contrato (compatível com quem já usa; entrada validada; erros padronizados)
   - tratamento de erros (caminho infeliz, timeout, retry, nada engolido)
   - segurança (segredos, injeção, autorização, dependências)
   - dados (transação, índice, migração reversível, idempotência) — pular se não mexeu em dados
   - observabilidade (log estruturado, contexto do erro, sem dado sensível)
   - desempenho (sem N+1, sem trabalho repetido, p95 estável)
   - manutenção (legível, tipado, sem duplicação, nomes claros)
4. Corrigir na ordem: todas as falhas automáticas, depois as suspeitas que o avaliador confirmou, depois os 3 piores problemas. Repetir até todas as notas serem 8+ (respeitando o limite de rodadas da seção 1).
5. Só então apresentar, com a tabela de notas final, o resultado do `check.mjs` (passou ou o que ficou, incluindo o que saiu como `nao-configurado`/`nao-verificado`) e o resumo do `--compare`. Dizer quem deu a nota (avaliador ou autoavaliação).

## 7. Regras gerais

- Manter o CLAUDE.md do projeto atualizado a cada decisão de backend (stack, como rodar testes, formato de erro, convenção de rotas, variáveis de ambiente), sem precisar pedir.
- `out/` não é versionado (adicionar ao `.gitignore`).
- Mudanças grandes vão em etapas pequenas e verificáveis, cada uma com teste passando. Nunca reescrever tudo de uma vez.
- Nunca rodar `probe.mjs` com `--allow-write` nem migração contra banco de produção. Na dúvida sobre qual banco a variável de ambiente aponta, perguntar.
