# Fluxo de trabalho

## Branches

| Branch | Papel |
| :--- | :--- |
| `main` | Versão estável, a publicada. Só recebe merge vindo da `HML`. |
| `HML` | Versão em teste (homologação). Recebe as branches `FEATURE_*` e `FIX_*`. |
| `FEATURE_nome` | Nova funcionalidade. Sai da `HML` e volta para a `HML`. |
| `FIX_nome` | Correção de bug. Sai da `HML` e volta para a `HML`. |

```
main  ←  HML  ←  FEATURE_nome / FIX_nome
```

## Passo a passo

1. Atualize a HML e crie sua branch:
   ```bash
   git checkout HML
   git pull
   git checkout -b FEATURE_evento-peste
   ```
2. Faça os commits no padrão (veja abaixo) e envie: `git push -u origin FEATURE_evento-peste`
3. Abra uma PR de `FEATURE_evento-peste` para `HML` (merge com **Squash**).
4. Teste a HML no jogo.
5. Quando estiver estável, abra uma PR de `HML` para `main` (merge com **Merge commit**).

As regras são verificadas automaticamente pelo check **validar** em toda PR.

## Padrão de commits e títulos de PR

Formato: `tipo(escopo opcional): descrição curta`

| Tipo | Quando usar | Exemplo |
| :--- | :--- | :--- |
| `feat` | nova funcionalidade | `feat(eventos): adiciona evento de peste` |
| `fix` | correção de bug | `fix(decisoes): corrige custo da rota comercial` |
| `refactor` | reorganiza código sem mudar comportamento | `refactor(on_actions): separa pulsos anuais` |
| `docs` | documentação | `docs: atualiza índice` |
| `style` | formatação | `style: padroniza indentação dos eventos` |
| `perf` | desempenho | `perf(pulsos): reduz checagens por mês` |
| `test` | testes | `test: adiciona save de teste` |
| `chore` | manutenção, release | `chore: release v2.2` |
| `ci` / `build` | automações | `ci: ajusta workflow de PR` |

Quebra de compatibilidade de saves: `feat(regras)!: remove game rule antiga`.

### Validar commits na sua máquina

Rode uma vez depois de clonar:

```bash
git config core.hooksPath .githooks
```
