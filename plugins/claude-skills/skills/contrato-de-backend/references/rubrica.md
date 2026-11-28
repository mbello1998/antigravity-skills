# Rubrica do contrato de backend

Âncoras para dar nota sem chute. Use a âncora mais alta que o código cumpre **por inteiro**. Se cumpre o 8 e só parte do 10, a nota é 8 ou 9.
Os tetos do `check.mjs` e do `probe.mjs --compare` vêm antes de tudo: critério com falha automática não passa de 6.

## Correção
- **4** — Não faz o que foi pedido em pelo menos um caso comum, ou os testes falham.
- **6** — Faz o caminho feliz, mas sem teste que prove, ou com caso de borda óbvio quebrado (lista vazia, valor nulo, limite).
- **8** — Faz o pedido; testes cobrem o caminho feliz e os casos de borda principais; bug corrigido tem teste que falhava antes.
- **10** — Os testes descrevem o comportamento como especificação: dá pra entender a regra de negócio só lendo os testes.

## Contrato
- **4** — Quebra quem já usa (campo removido, tipo mudou, rota renomeada) sem pedido, ou aceita entrada sem validar.
- **6** — Compatível, mas a validação é parcial ou os erros saem cada um num formato.
- **8** — Compatível com o antes; entrada validada na borda com schema; erros num formato só, com status HTTP certo (400/401/403/404/409/422/5xx).
- **10** — Contrato documentado (OpenAPI, tipos exportados ou exemplos) e testado; mudança futura incompatível seria pega por teste.

## Tratamento de erros
- **4** — Erro engolido (`catch` vazio), stack trace vazando pro cliente, ou falha de dependência derruba o processo.
- **6** — Erros tratados, mas sem timeout em chamada externa ou com retry sem limite.
- **8** — Todo caminho infeliz da operação tem resposta definida; chamada externa com timeout; retry só em idempotente, com limite.
- **10** — Falha parcial deixa o sistema consistente (rollback, compensação ou fila de reprocesso) e o erro diz ao cliente o que fazer.

## Segurança
- **4** — Segredo no código, SQL/comando montado com entrada do usuário, ou rota sensível sem checagem de permissão.
- **6** — Sem falha óbvia, mas com algo aberto demais: CORS `*`, mensagem de erro detalhada, dependência vulnerável média.
- **8** — Segredos só por ambiente; tudo parametrizado; autorização checada no servidor em cada rota que precisa; audit limpo.
- **10** — Também limita abuso (rate limit, tamanho máximo de corpo) e registra tentativas negadas sem logar dado sensível.

## Dados (pular se a tarefa não mexeu em dados)
- **4** — Várias escritas sem transação, migração sem volta ou que apaga dado em uso.
- **6** — Transação e migração ok, mas consulta sem índice no que é filtrado, ou N+1 num laço.
- **8** — Transação onde precisa; índice no que é consultado; migração reversível e testada; operação repetida não duplica.
- **10** — Migração roda sem downtime (expandir → migrar → contrair) e há constraint no banco garantindo a regra, não só no código.

## Observabilidade
- **4** — `print`/`console.log` solto, ou erro sem log nenhum.
- **6** — Usa logger, mas sem contexto (qual usuário, qual requisição, qual entrada) ou loga dado sensível.
- **8** — Log estruturado nos pontos de decisão e de erro, com id de requisição/contexto; nenhum segredo ou dado pessoal no log.
- **10** — Dá pra responder "por que essa requisição falhou?" só pelo log, e há métrica ou health check para o que importa.

## Desempenho
- **4** — Regressão de latência clara, consulta em laço ou carregar tudo na memória sem necessidade.
- **6** — Sem regressão, mas com trabalho repetido evidente (mesma consulta duas vezes, sem paginação em lista que cresce).
- **8** — p95 estável no `--compare`; listas paginadas; nenhuma consulta dentro de laço; trabalho pesado fora do caminho da requisição.
- **10** — Custo previsível com crescimento de dados (limites explícitos, cache com invalidação clara onde ajuda).

## Manutenção
- **4** — Função gigante, lógica duplicada, nomes que não dizem nada ou tipos desligados (`any`, `type: ignore`) para passar.
- **6** — Legível, mas com duplicação ou mistura de camadas (regra de negócio dentro do handler HTTP, SQL espalhado).
- **8** — Lint e tipos limpos; uma responsabilidade por função; regra de negócio separada do transporte; nomes claros.
- **10** — Um dev novo acha onde mexer em menos de 5 minutos; mudança na regra toca um lugar só.
