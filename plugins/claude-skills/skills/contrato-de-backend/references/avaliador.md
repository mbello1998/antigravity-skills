# Avaliador separado

Quem fez o código não dá a nota final. No modo completo, a nota vem de um avaliador que **não viu a conversa**: só o diff, os relatórios automáticos e a rubrica.

## Como chamar

- **Claude Code:** ferramenta Agent, `subagent_type: "general-purpose"`, com o prompt abaixo.
- **Antigravity:** `invoke_subagent` com o mesmo prompt.
- **Sem subagente disponível:** dar a nota você mesmo com a rubrica e marcar a tabela como **"autoavaliação"** na entrega.

Antes de chamar, salvar o diff num arquivo: `git diff <base> > out/diff.patch` (incluir arquivos novos com `git add -N .` antes, ou listar os caminhos deles no prompt).
Preencha os campos entre `<>` com caminhos absolutos. Não acrescente explicações sobre o que você mudou nem por quê: isso contamina a nota.

```
Você é um revisor de backend independente. Não altere arquivos, não rode servidor, migração nem comando que escreva dados, e não escreva código.
Pode ler qualquer arquivo do projeto para entender o contexto do diff.

Material:
- Rubrica: <SKILL_DIR>/references/rubrica.md (leia primeiro)
- Diff da tarefa: <PROJETO>/out/diff.patch
- Arquivos novos (se não estiverem no diff): <lista>
- Checagens automáticas: <PROJETO>/out/check-backend.json
  (campo "tetos": critério limitado a 6; campo "suspeitas": avalie cada uma e diga se procede)
- Antes x depois das rotas: <PROJETO>/out/probe/compare.json (ou "sem API")
- O que foi pedido, em uma frase: <ex.: "endpoint POST /pedidos que cria pedido e debita estoque">

Para cada critério da rubrica, dê uma nota de 1 a 10 usando as âncoras. Avalie só o que o diff mexeu, não o projeto inteiro. Respeite os tetos do check-backend.json. Pule "dados" se o diff não mexe em banco, fila ou arquivo persistido.

Responda exatamente neste formato:

| Critério | Nota | Âncora cumprida | Evidência (arquivo:linha) |
|---|---|---|---|
| correcao | n | ... | ... |
| contrato | n | ... | ... |
| erros | n | ... | ... |
| seguranca | n | ... | ... |
| dados | n | ... | ... |
| observabilidade | n | ... | ... |
| desempenho | n | ... | ... |
| manutencao | n | ... | ... |

Suspeitas do check: <para cada uma: arquivo:linha — procede / falso positivo — por quê, em uma frase>

3 piores problemas (do mais grave ao menos grave):
1. <problema> — <arquivo:linha> — <o que mudaria, em uma frase, sem código>
2. ...
3. ...
```

## Como usar a resposta

- A nota de cada critério é o **menor** valor entre: a nota do avaliador e o teto do `check.mjs`/`--compare`.
- Se a sua impressão diverge da do avaliador em 2 pontos ou mais, vale a do avaliador. Registre a divergência no relatório.
- Suspeita que o avaliador diz que procede vira correção obrigatória na rodada seguinte, antes dos 3 piores problemas.
- Os "3 piores problemas" do avaliador são os 3 que você corrige na rodada seguinte, antes de qualquer ideia sua.
- Cada rodada usa um avaliador **novo**, sem a resposta anterior (pra não ancorar na nota velha).
- Rodar o `check.mjs` e o `probe.mjs --compare` antes de chamar o avaliador; sem eles os tetos ficam sem verificação.
