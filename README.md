# Dark Ages (CK3 Mod) — Documentação Técnica Indexada

Documentação técnica em PT-BR do mod **Dark Ages** (`3.62`, alvo CK3 `1.20.1.2`, Workshop ID `2975514448`), extraída diretamente dos arquivos em [`darkages/`](darkages/descriptor.mod) comparados à instalação base do **Crusader Kings III `1.21.0.3 (Florin)`**.

> **Ponto de entrada principal:** Comece pelo **[Índice Mestre (`docs/INDEX.md`)](docs/INDEX.md)** para consultar o mapa arquitetural e ir direto ao documento certo gastando o mínimo de contexto possível.

## Resumo da Estrutura do Mod

- **Total em `darkages/`:** `503` arquivos (mantidos integralmente intactos).
- **Lógica & Conteúdo Customizado:** `105` arquivos em `events/darkages_*.txt` (`662` eventos — `661` válidos + `darkages_legitimacy.01` com erro `= =`), `27` decisões próprias, `4` interações próprias, `33` game rules (`32` `darkages_*` + override `advantage_damage_effect`), `159` character modifiers, `100` county modifiers e `65` opinion modifiers.
- **Overrides do Vanilla:** `141` arquivos no mesmo caminho do `1.21.0.3` + `3` edifícios especiais movidos no `1.21` (`special_buildings/`) + `3` arquivos de edifícios do sistema `1.20` (`00_standard_economy_buildings.txt`, `00_tribal_buildings.txt`, `00_admin_buildings.txt`).
- **Assets & Localização:** `4.669` chaves em inglês (`localization/english/darkages_CK3_l_english.yml`) + overrides de título colorido `#tier0..#tier5` (`8` pastas espelho), `25` texturas `.dds`, `146` faixas de áudio (`.ogg`/`.mp3`) + `3` playlists.

## Índice Rápido das Páginas (`docs/`)

| Página | Assunto |
| :--- | :--- |
| **[docs/INDEX.md](docs/INDEX.md)** | Índice mestre, diagrama Mermaid, tabela de roteamento e alertas críticos |
| [01 — Arquitetura e Pulsos](docs/01-architecture-and-pulses.md) | Ordem de carga, `on_game_start_after_lobby`, pulsos, `77` blocos `on_action` |
| [02 — Game Rules e Defines](docs/02-game-rules-and-defines.md) | `33` game rules, `darkages_defines.txt`, `zzzz_darkages_ai.txt` vs vanilla |
| [03 — Decisões e Interações](docs/03-decisions-and-interactions.md) | `27` decisões customizadas, `4` interações customizadas, `trigger_localization` |
| [04 — Eventos: Mortalidade & Plots](docs/04-events-mortality-health-and-plots.md) | `31` arquivos: assassinatos, avisos do Spymaster, doenças, stress/lunacy, dread |
| [05 — Eventos: Reino & Economia](docs/05-events-realm-council-and-economy.md) | `42` arquivos: conselho, impostos de vassalos, urbanização, pirataria, comércio, guerra |
| [06 — Eventos: Personagens & Sem-Terra](docs/06-events-characters-landless-and-nomads.md) | `32` arquivos: genética atrasada, `low_*`, casamentos, startup, landless, nômades |
| [07 — Modificadores, Traços e Dados](docs/07-modifiers-traits-and-data.md) | Traços (`incl. AGOT/Sappho`), `159+100` modifiers, opiniões, mortes, `15` `char_gen` |
| [08 — Overrides Vanilla: Gameplay](docs/08-vanilla-overrides-gameplay.md) | `89` overrides de atividades, interações, tradições, perks, governos, situações e eventos |
| [09 — Overrides Vanilla: Economia e Valores](docs/09-vanilla-overrides-economy-warfare-and-values.md) | `55` overrides diffed + `3` buildings `1.20` (MaA pela metade, ouro estático, valores) |
| [10 — Assets, Localização e GUI](docs/10-assets-localization-and-gui.md) | YAML (`4.669` chaves), `titleformatting.gui`, `25` `.dds`, `149` música, `10` `_*.info` |
| [11 — Compatibilidade, Bugs e Migração 1.21](docs/11-compatibility-bugs-and-121-migration.md) | Bugs confirmados (`= =`, IDs, `format ==`), dead code, duplicatas e roadmap `1.21 Florin` |
| [12 — Conflitos `1.21`, Plano e Balanceamento](docs/12-update-plan-and-conflicts-121.md) | Auditoria completa contra `1.21.0.3 (Florin)` + *Silk and Silver* / *By God Alone*, plano em 5 fases e ajustes de jogabilidade |
