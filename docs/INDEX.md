[← README](../README.md)

# Índice Mestre — Documentação Dark Ages (CK3)

> **Versão do mod:** `3.62 (13/11/2026)` | **Alvo CK3:** `1.20.1.2` | **Base Steam instalada:** `1.21.0.3 (Florin)` | **Steam Workshop ID:** `2975514448`  
> **Diretório do mod (somente leitura):** `darkages/` (`503` arquivos) | **Descritor:** `darkages.mod`

> [!WARNING]
> **Divergência de versão (`1.20.1.2` vs `1.21.0.3 Florin`):** Ao comparar `darkages/` contra o jogo base instalado, diferenças envolvendo `merchant_government`, `prosperity_*`, `popular_opinion_add`, `trade_good_*`, `gdp_*` e a reorganização de `common/buildings/special_buildings/` são **drift de versão**, não remoções propositais do mod. Leia [11 — Compatibilidade e Migração 1.21](11-compatibility-bugs-and-121-migration.md) e a auditoria completa em [12 — Conflitos e Plano `1.21`](12-update-plan-and-conflicts-121.md) antes de editar arquivos vanilla.

---

## 1. Protocolo de Economia de Tokens (Como Usar Esta Documentação)

1. **Consulte a tabela de roteamento abaixo** para identificar exatamente **qual página** e **qual arquivo em `darkages/`** ler, em vez de varrer pastas grandes como `events/` (`105` arquivos customizados).
2. **Só abra o script `.txt` original em `darkages/`** quando precisar da linha exata de um efeito/trigger já localizado pelos intervalos `L...` documentados aqui.
3. **Nunca confunda overrides `1.20` com intenção do autor**: verifique se a mudança está em `MOD-SPECIFIC` / `#Darkages` (Docs `08` e `09`) antes de portar ou mesclar.

---

## 2. Mapa Arquitetural do Mod

```mermaid
flowchart TD
    Boot["on_game_start_after_lobby (Doc 01)"] --> Startup["darkages_startup.01..08 e adm_maa_fixes.01"]
    Rules["33 Game Rules (Doc 02)"] --> Pulses["6 Pulsos Temporais e Hooks (Doc 01)"]
    Defines["defines + zzzz_darkages_ai (Doc 02)"] --> Vanilla["144+3 Overrides Vanilla (Docs 08, 09)"]
    Pulses --> Mortality["Mortalidade, Stress, Dread, Spymaster (Doc 04)"]
    Pulses --> Realm["Conselho, Vassalos, Economia, Guerra (Doc 05)"]
    Pulses --> Chars["Traços, Genética, Landless, Nômades (Doc 06)"]
    Decisions["27 Decisões + 4 Interações (Doc 03)"] --> Realm
    Decisions --> Chars
    Data["Modifiers, Traits, Opinions, char_gen (Doc 07)"] --> Mortality
    Data --> Realm
    Data --> Chars
    Assets["Loc 4669 chaves, GUI, 25 DDS, 149 Musics (Doc 10)"] --> UI["Presentation & Audio"]
    Vanilla --> Migration["Bugs, Conflitos e Port 1.21 (Doc 11)"]
```

---

## 3. Roteamento Rápido ("Quero fazer / entender X -> Leia Y")

| Necessidade | Página Alvo | Arquivos-Chave em `darkages/` |
| :--- | :--- | :--- |
| Fluxo de início da campanha, pulsos, pesos de `on_action` ou herança pós-morte | [01 — Arquitetura e Pulsos](01-architecture-and-pulses.md) | `common/on_action/darkages_*.txt`, `events/darkages_startup.txt` |
| Opções de Game Rules, multiplicadores de dificuldade ou constantes numéricas (`NCombat`, `NDomain`, `NAI`) | [02 — Regras e Defines](02-game-rules-and-defines.md) | `common/game_rules/darkages_game_rules.txt`, `common/defines/*.txt` |
| Decisões do grupo Dark Ages (`Borrow Gold`, `Order Purge`, `Forge Heir`, etc.) ou interações | [03 — Decisões e Interações](03-decisions-and-interactions.md) | `common/decisions/darkages_decisions.txt`, `zzzzzzzzzz_Dark_Ages_character_interactions.txt` |
| Chance de assassinato, avisos do Spymaster, pragas, AVC de stress, fertilidade/infertilidade | [04 — Eventos: Mortalidade e Plots](04-events-mortality-health-and-plots.md) | `events/darkages_*_death.txt`, `diseases`, `spymaster`, `dread` |
| Conselheiros, redução de impostos por nº de vassalos (`bureaucracy`), pirataria, comércio, guerra | [05 — Eventos: Reino e Economia](05-events-realm-council-and-economy.md) | `events/darkages_vassal_taxes.txt`, `check_development`, `piracy`, `trade`, `war` |
| Traços genéticos atrasados, limite de 3 traços, atributos `<8`, casamentos lowborn, aventureiros, nômades | [06 — Eventos: Personagens e Sem-Terra](06-events-characters-landless-and-nomads.md) | `events/darkages_genetic_traits.txt`, `swap_traits`, `low_*`, `landless_*`, `nomads` |
| Modificadores de personagem/condado, traços compat (AGOT/Sappho), opiniões, causas de morte, templates `char_gen` | [07 — Modificadores e Dados](07-modifiers-traits-and-data.md) | `common/modifiers/darkages_*.txt`, `darkages_traits.txt`, `darkages_opinions.txt`, `darkages_char_gen.txt` |
| Mudanças em atividades, tradições culturais, perks, leis, governos, esquemas ou eventos vanilla (`pregnancy`, `funeral`) | [08 — Overrides Vanilla: Gameplay](08-vanilla-overrides-gameplay.md) | `common/activities/`, `character_interactions/`, `lifestyle_perks/`, `governments/`, `events/*.txt` |
| Cortes de MaA (`stack` pela metade), valores estáticos de ouro (`00_basic_values`), edifícios, domicílios, salários | [09 — Overrides Vanilla: Economia e Valores](09-vanilla-overrides-economy-warfare-and-values.md) | `common/buildings/`, `men_at_arms_types/`, `script_values/`, `domiciles/` |
| Chaves YAML, cores de títulos `#tier0..#tier5`, ícones `.dds`, playlists `music/`, `_*.info` | [10 — Assets, Localização e GUI](10-assets-localization-and-gui.md) | `localization/`, `gui/titleformatting.gui`, `gfx/`, `music/` |
| Corrigir bugs (`= =`, IDs `.4`/`.04`, `development < 19`), remover código morto ou portar mod para `1.21.0.3` | [11 — Compatibilidade, Bugs e Migração 1.21](11-compatibility-bugs-and-121-migration.md) | `darkages_legitimacy.txt`, `darkages_piracy.txt`, `darkages_piety.txt`, `common/buildings/` |
| Auditoria completa de conflitos `1.21` + *Silk and Silver*/*By God Alone*, plano de atualização em 5 fases e ajustes de jogabilidade | [12 — Conflitos `1.21`, Plano e Balanceamento](12-update-plan-and-conflicts-121.md) | `common/buildings/`, `00_basic_modifiers.txt`, `darkages_county_modifiers.txt`, `darkages_defines.txt`, `darkages_*.txt` |

---

## 4. Catálogo Completo das Páginas

| # | Documento | Linhas | Tamanho | Cobertura Verificada |
| :--- | :--- | :--- | :--- | :--- |
| `01` | [01-architecture-and-pulses.md](01-architecture-and-pulses.md) | `87` | `11.7 KB` | Anatomia (`503` arq.), boot (`startup.01..08`), `6` pulsos, `77` blocos de `on_action`, hooks pós-morte e sazonais |
| `02` | [02-game-rules-and-defines.md](02-game-rules-and-defines.md) | `135` | `19.5 KB` | `33` regras (`32` custom + `advantage_damage_effect`), `darkages_defines.txt` (`186L`), `zzzz_darkages_ai.txt` (`54L`) |
| `03` | [03-decisions-and-interactions.md](03-decisions-and-interactions.md) | `92` | `12.9 KB` | Todas as `27` decisões custom, grupo `darkages`, `4` interações custom, `7` `trigger_localization`, índice vanilla |
| `04` | [04-events-mortality-health-and-plots.md](04-events-mortality-health-and-plots.md) | `70` | `9.4 KB` | `31` arquivos `events/darkages_*.txt`: assassinatos (`13`), saúde/infertilidade (`5`), stress/loucura (`5`), dread/spymaster/plots (`8`) |
| `05` | [05-events-realm-council-and-economy.md](05-events-realm-council-and-economy.md) | `79` | `12.8 KB` | `42` arquivos `events/darkages_*.txt`: conselho (`6`), reino/vassalos/legitimidade (`13`), economia/comércio/pirataria (`16`), guerra (`7`) |
| `06` | [06-events-characters-landless-and-nomads.md](06-events-characters-landless-and-nomads.md) | `71` | `9.2 KB` | `32` arquivos `events/darkages_*.txt`: traços/genética (`10`), `low_*` (`5`), casamento/dinastia/educação (`14`), landless/nômades (`3`) |
| `07` | [07-modifiers-traits-and-data.md](07-modifiers-traits-and-data.md) | `109` | `14.1 KB` | `7` traços, `159` mod. personagem (incl. `67` tiers de burocracia), `100` mod. condado, `65` opiniões, `6` mortes, `5` apelidos, `15` `char_gen` |
| `08` | [08-vanilla-overrides-gameplay.md](08-vanilla-overrides-gameplay.md) | `129` | `15.9 KB` | Todos os `89` overrides vanilla de gameplay (atividades, interações, cultura, decisões, perks, governos, situações, `8` `events/`) |
| `09` | [09-vanilla-overrides-economy-warfare-and-values.md](09-vanilla-overrides-economy-warfare-and-values.md) | `93` | `11.8 KB` | Todos os `55` overrides diffed de economia/MaA/values/buildings/traits + `3` arquivos de edifícios `1.20` sem mapa direto no `1.21` |
| `10` | [10-assets-localization-and-gui.md](10-assets-localization-and-gui.md) | `82` | `6.5 KB` | `localization/` (`4.669` chaves EN + `replace/` + `8` idiomas), `titleformatting.gui`, `25` `.dds`, `149` música, `10` `_*.info` |
| `11` | [11-compatibility-bugs-and-121-migration.md](11-compatibility-bugs-and-121-migration.md) | `75` | `9.3 KB` | Bugs confirmados (`= =`, IDs `.4`/`.04`, `format ==`), dead code, duplicatas, compatibilidade (AGOT/MIV) e roadmap `1.20 -> 1.21` |
| `12` | [12-update-plan-and-conflicts-121.md](12-update-plan-and-conflicts-121.md) | `261` | `49.6 KB` | Conflitos `1.21.0.3` + *Silk and Silver* (`EP5`) / *By God Alone* (`CE3`), quebras `darkages_*`, plano em 5 fases e 8 eixos de balanceamento |

---

## 5. Alertas Críticos Descobertos na Auditoria

1. **Bug sintático silenciando evento (`events/darkages_legitimacy.txt:L9`)**: `darkages_legitimacy.01 = = {` possui sinal `=` duplicado, invalidando o evento de manutenção anual de legitimidade.
2. **Bug sintático de UI (`gui/titleformatting.gui:L13`)**: `format == "color:{0.4,0.61,0.3}"` usa `==` em `tier1` (Count).
3. **4 incompatibilidades de zero à esquerda em IDs de eventos**:
   - `darkages_guardian_changes_culture_religion.03` chama `.04` -> arquivo define `.4` (`L203`).
   - `darkages_more_illnesses.03` chama `.05` -> arquivo define `.5` (`L480`).
   - `darkages_piracy.06` chama `.7`/`.8` -> arquivo define `.07`/`.08` (`L1028`/`L1072`).
   - `darkages_piety.02` chama `.6` -> arquivo define `.06` (`L1486`).
4. **Bloco de pulso morto (`darkages_primary_on_actions.txt:L1722-L1734`)**: `darkages_herd_complications` não é chamado em nenhum pulso e referencia a opção inexistente `darkages_herd_control_activated` (correta: `darkages_herd_control_enabled`).
5. **Gap de desenvolvimento (`events/darkages_check_development.txt:L30,L90`)**: faixa `_10` usa `development_level < 19` enquanto `_20` começa em `> 19`, pulando o nível `19`.
