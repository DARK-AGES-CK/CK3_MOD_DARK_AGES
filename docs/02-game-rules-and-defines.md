[← Back to Index](INDEX.md)

# 02 — Game Rules & Defines

> **Scope:** All `33` game rules in `darkages/common/game_rules/darkages_game_rules.txt`, the vanilla `00_game_rules.txt` override, core defines in `darkages_defines.txt`, new `1.21` economy/trade/control defines in `zz_darkages_121_economy_defines.txt`, and AI defines in `ai/zzzz_darkages_ai.txt`.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**.

---

## 1. Executive Summary

- **Game Rules (`common/game_rules/darkages_game_rules.txt`):** `33` rules total (`32` custom `darkages_*` rules + redefinition of vanilla `advantage_damage_effect` under *"Dark Ages: Warfare"*). `common/game_rules/00_game_rules.txt` sets `custom_duchies = on_custom_duchies` and omits `advantage_damage_effect` so it does not duplicate `darkages_game_rules.txt`.
- **Defines split across `3` files:**
  1. `common/defines/darkages_defines.txt` (`186L`): combat variance (`COMMANDER_MAX_ROLL = 50`, `COMBAT_ROLL_DAYS = 15`, `ADVANTAGE_DAMAGE_SCALING_FACTOR = 8`), slower/costlier fleets (`FLEET_SPEED = 6`), stricter domain & opinion penalties (`TOO_MANY_DUCHIES_OPINION = -50`), and anti-MIV vanilla guard keys.
  2. `common/defines/zz_darkages_121_economy_defines.txt` (`17L`, **new in `v2.1`**): sets `NDomain.TAX_AT_MAX_COUNTY_PROSPERITY = 0.125`, scales trade via `NTrade.SELL_PRICE_SCALAR = 0.8` (`-20%`), restores `NTrade.BUY_PRICE_SCALAR = 0.95`, and disables hardcoded conquest control loss (`COUNTY_CONTROL_LOSS_ON_HOSTILE_OWNER_CHANGE = 0`) in favor of `darkages_121_conquest_control_on_actions.txt`.
  3. `common/defines/ai/zzzz_darkages_ai.txt` (`54L`): conservative AI war pacing (`AI_BASE_WAR_CHANCE = 0.6`, `AI_WAR_BASE_COOLDOWN = 1095`, `DESIRED_WAR_SIDE_POWER = 2.5`) and broader noble-spouse searches (`64` courts/candidates).
- **Technical notes on `darkages_defines.txt`:**
  - `L109-L111` (`NDomain.TAX_AT_ZERO_COUNTY_CONTROL`, `LEVIES_AT_MAX_COUNTY_DEVELOPMENT`, `TAX_AT_MAX_COUNTY_DEVELOPMENT`) no longer exist in CK3 `1.21` and are harmlessly ignored by the engine (their behavior was ported to `00_basic_modifiers.txt` and `zz_darkages_121_economy_defines.txt`).
  - Pre-existing duplicate definitions inside `darkages_defines.txt` remain (`MONTHLY_INFLUENCE_GAIN_ALLIED_TO_HOUSE_HEAD` `L29/L33`, `MONTHLY_INFLUENCE_GAIN_BEING_GOVERNOR` `L30/L34`, and repeated `NMercenary` header `L159/L177`), where Jomini applies the final value.

---

## 2. Complete Game Rules Catalog (`darkages_game_rules.txt`)

| Rule ID | Lines | Display Name | Default | Options (`ID`: Effect / Modifiers) | Referenced By |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `darkages_easy_mode` | `L1-L22` | Difficulty | `_inactive` | `_active` (Easy, player `darkages_easy_mode`); `_inactive` (Normal, AI `darkages_basic_ai_income`); `_apocaliptic` (player `darkages_apocaliptic_mode_player`, AI `_ai`) | Applied via rule `apply_modifier` |
| `darkages_murder_warnings_rule` | `L24-L40` | Warnings | `_yes` | `darkages_murder_warnings_yes` (Yes); `_no` (No) | `6` `*_brings_death` / `bad_traits_courtier` events |
| `darkages_murders_rule` | `L42-L62` | Murder System | `_yes` | `darkages_murders_yes` (Yes); `_halved` (Rarer); `_no` (No) | `darkages_primary_on_actions.txt` + `14` death/warning events |
| `darkages_traits_limit_rule` | `L64-L80` | Personality Traits | `_yes` | `_yes` (Three Traits); `_no` (Unlimited Traits) | `darkages_primary_on_actions.txt` (`darkages_fix_traits_*`) |
| `darkages_lowborn_marriages_rule` | `L82-L98` | Lowborn Marriages | `_yes` | `_yes` (Social Penalty); `_no` (No Social Penalty) | `common/on_action/marriage_concubinage.txt` |
| `darkages_warfare_stress_rule` | `L100-L116` | Offensive Warfare | `_yes` | `_yes` (Stressful); `_no` (Not Stressful) | `darkages_primary_on_actions.txt` |
| `darkages_wr_rule` | `L118-L134` | Wound Recovery | `_yes` | `_yes` (Active); `_no` (Inactive) | `darkages_wound_consequences` |
| `darkages_illnesses_rule` | `L136-L152` | Health Risk | `_yes` | `_yes` (Active); `_no` (Inactive) | `da_diseases_1/2`, `darkages_more_illnesses_on_action` |
| `darkages_dangerous_stress_thresholds_rule` | `L154-L170` | Dangerous Stress Thresholds | `_yes` | `_yes` (5% stroke chance on stress tier up); `_no` (Disabled) | `events/darkages_stress_lunatic.txt` |
| `darkages_high_stress_risk_rule` | `L172-L188` | High Stress Risks | `_yes` | `_yes` (Active when `stress > 99`); `_no` (Inactive) | `darkages_high_stress` |
| `darkages_pregnancy_rule` | `L190-L206` | General Pregnancies | `_highrisk` | `_highrisk` (High Risk); `_lowrisk` (Low Risk) | `events/pregnancy_events.txt` |
| `darkages_pregnancy_PC_rule` | `L208-L224` | Player Pregnancies | `_lowrisk` | `_highrisk` (~6–7% maternal risk); `_lowrisk` (~3–3.5%) | `events/pregnancy_events.txt` |
| `darkages_vassal_limit_rule` | `L226-L253` | Vassal Limit | `_default` | `_default` (AI `+10`); `_plus5` (`+5`/`+10`); `_plus10` (`+10`/`+10`); `_plus20` (`+20`/`+20`) | `darkages_gr_vassals_*` modifiers |
| `darkages_disinheriting_rule` | `L255-L271` | Disinheriting Cost | `_default` | `_default` (Increased); `_reduced` (Reduced) | `00_dynast_interactions.txt` |
| `darkages_lifestyle_xp_rule` | `L273-L320` | Lifestyle XP | `_default` | `_default`, `_50`, `_100`, `_150`, `_200`, `_250` (`darkages_gr_lifestyle_*`) | Base cost in `00_lifestyles.txt` (`3000` XP/level) |
| `darkages_children_mortality_rule` | `L322-L338` | Children Mortality | `_default` | `_default` (Normal); `_reduced` (Reduced) | `events/darkages_sickly_child_dies.txt` |
| `darkages_infertility_rule` | `L340-L356` | Infertility | `_rule_default` | `_rule_default` (5% infertile); `_rule_no` (No) | `darkages_primary_on_actions.txt`, `darkages_startup.txt` |
| `darkages_grace_period` | `L358-L395` | Grace Period | `_rule_10` | `_rule_5`, `_10`, `_15`, `_20`, `_25`, `_forever`, `_0` (Off) | `events/darkages_startup.txt` |
| `darkages_education` | `L397-L413` | Education | `_rule_yes` | `_rule_yes` (Default); `_rule_no` (Vanilla) | `da_guardians_change_culture_religion` |
| `darkages_genetics` | `L415-L431` | Delayed Genetics | `_yes` | `darkages_rule_genetics_yes` (On); `_no` (Off) | `events/darkages_genetic_traits.txt` |
| `darkages_vassal_distance` | `L433-L449` | Political Cohesion | `_on` | `_on` (On); `_off` (Off) | `darkages_vassal_range` |
| `darkages_provisions_upkeep` | `L451-L483` | Provisions Upkeep | `_low` | `_none`, `_vlow`, `_low`, `_average`, `_high`, `_vhigh` | `darkages_decisions.txt`, `events/darkages_landless_upkeep.txt` |
| `darkages_talented_courtiers` | `L486-L502` | Talented Courtiers | `_yes` | `_yes` (Enabled); `_no` (Disabled) | `events/darkages_startup.txt` |
| `darkages_starting_followers` | `L504-L520` | Starting Followers | `_yes` | `_yes` (>=3 followers); `_no` (Disabled) | `events/darkages_startup.txt` |
| `darkages_complex_dread` | `L522-L538` | Complex Dread | `_active` | `_active` (Enabled); `_inactive` (Disabled) | `zzzzzzzzzz_Dark_Ages_character_interactions.txt`, `darkages_dread_opinion.txt` |
| `darkages_levy_size` | `L541-L568` | Levy Size | `_nobonus` | `_nobonus`, `_33`, `_50`, `_100` (`darkages_base_modifier_33/50/100`) | Applied by rule & checked in `darkages_startup.txt` |
| `darkages_influence` | `L570-L594` | Influence | `_normal` | `_normal`, `_small`, `_medium`, `_large` (AI bonus) | `darkages_influence.txt` |
| `darkages_vassal_taxes_rule` | `L596-L604` | Vassal Taxes | `_everyone` | `_player` (Player only), `_everyone` (>10 vassals), `_disabled` | `darkages_vassal_taxes` (`darkages_vassals_bureaucracy.01`) |
| `darkages_favoured_dynasties_rule` | `L606-L614` | Favoured Dynasties | `_disabled` | `darkages_dynasty_disabled`, `_simple_enabled` (+30% fertility), `_plus_enabled` (+30% fertility, +3 skills) | `zzzzzzzzzz_Dark_Ages_character_interactions.txt`, `darkages_dynasties.txt` |
| `darkages_herd_control_rule` | `L616-L623` | Nomad Herd Control | `_enabled` | `darkages_herd_control_disabled`; `darkages_herd_control_enabled` | `darkages_zud_complications`, `darkages_nomads_more_culling` |
| `darkages_court_positions_cost_rule` | `L625-L636` | Court Positions Cost | `_decreased` | `_normal` (1.0x), `_decreased` (0.75x), `_sdecreased` (0.5x), `_increased` (1.25x), `_sincreased` (1.5x) | `common/script_values/00_court_position_values.txt` |
| `darkages_AI_Byz_nerf_rule` | `L638-L645` | AI Byzantium Nerf | `_enabled` | `_enabled`; `_disabled` | `darkages_byzantium_nerf` |
| `advantage_damage_effect` *(override)* | `L649-L658` | Warfare | `_7` | `_2` (Childish `*_2`); `_5` (Gamey `*_4`); `_7` (Realistic `*_8`) | CK3 engine (`ADVANTAGE_DAMAGE_SCALING_FACTOR`) |

---

## 3. Core Defines (`darkages_defines.txt`) vs Vanilla `1.21.0.3`

Keys kept identical to vanilla solely to prevent third-party mods (such as *More Interactive Vassals*) from overriding them are marked *"`= vanilla`"*.

| Section | Key | Line | Dark Ages | Vanilla `1.21` | Impact |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NChildbirth` | `BASE_NR_OF_CHILDREN_PER_COUPLE` | `L2` | `{ 1 1 4 4 5 5 8 }` | `{ 1 1 2 3 5 5 8 }` | Higher base child caps for counts/dukes |
| `NChildbirth` | `INBRED_RELATEDNESS_MULT` | `L17` | `1.5` | `0.3` | 5x inbreeding relatedness penalty |
| `NCharacter` | `RANDOM_CHARACTER_MAX_HEALTH` | `L22` | `6.0` | `5.0` | `#Cardolan` |
| `NCharacter` | `MAXIMUM_DIPLOMATIC_RANGE_RESTRICTED` | `L23` | `750` | `750` | `= vanilla` |
| `NCharacter` | `PERCENTAGE_HOMOSEXUAL` / `BISEXUAL` / `ASEXUAL` | `L24-L26` | `5` / `5` / `5` | `5.0` / `5.0` / `1.0` | Raises asexual chance to 5% |
| `NCharacter` | `MONTHLY_INFLUENCE_GAIN_ALLIED_TO_TOP_LIEGE` | `L28` | `0.5` | `1.5` | -67% admin alliance influence gain |
| `NCharacter` | `MONTHLY_INFLUENCE_GAIN_ALLIED_TO_HOUSE_HEAD` | `L29`, `L33` | `0.25` -> **`0.5`** | `1` | **Duplicate key**: `L33` overwrites `L29` |
| `NCharacter` | `MONTHLY_INFLUENCE_GAIN_BEING_GOVERNOR` | `L30`, `L34` | `0.5` -> `0.5` | `1` | **Duplicate key** (same value) |
| `NCharacter` | `FOCUS_ADULT_COOLDOWN_MONTHS` | `L31` | `60` | `60` | `= vanilla` |
| `NCharacter` | `DESIRED_CONCUBINES_PER_TIER` | `L32` | `{ 0 1 2 2 3 3 3 }` | `{ 0 0 0 1 2 3 3 }` | Lower tiers also seek concubines |
| `NSkills` | `MAX_DIPLOMACY..MAX_PROWESS` | `L39-L44` | `100` | `100` | `= vanilla` (6 keys) |
| `NFleet` | `EMBARK_GOLD_COST_PER_HUNDRED` / `FLEET_SPEED` | `L48-L49` | `1.5` / `6` | `1` / `15` | +50% embark cost; fleets 2.5x slower |
| `NFleet` | `GOLD_COST_MAINTENANCE_MULT` / `ATTRITION_AFTER_DAYS` | `L50-L51` | `0.1` / `75` | `0.25` / `30` | Lower ship upkeep mult & later naval attrition due to slower speed |
| `NWar` | `ATTACKER/DEFENDER_TICKING_WAR_SCORE`, `CAPTURED_HEIR`, `MAX_ATTACKER_BATTLES` | `L55-L58` | vanilla values | `0.055`, `{50 25 10}`, `50` | `= vanilla` (anti-MIV) |
| `NWar` | `CAPTURED_VASSAL_WAR_SCORE` / `CAPTURED_SPOUSE_WAR_SCORE` | `L59-L60` | `10` / `5` | `0` / `0` | Capturing vassals/spouses grants warscore |
| `NCombat` | `LEVY_TOUGHNESS` / `LEVY_ATTACK` / `KNIGHT_DAMAGE_PER_PROWESS` | `L64-L66` | `10` / `10` / `50` | `10` / `10` / `50` | `= vanilla` |
| `NCombat` | `KNIGHT_TOUGHNESS_PER_PROWESS` | `L67` | `7` | `10` | Knights 30% less durable |
| `NCombat` | `UNRAISED_LEVY_REGIMENTS_SPEED` | `L68` | `5.0` | `40.0` | 8x slower army gathering |
| `NCombat` | `ADVANTAGE_DAMAGE_SCALING_FACTOR` | `L69` | `8` | `5` | Higher advantage lethality |
| `NCombat` | `COMBAT_ROLL_DAYS` / `COMMANDER_MAX_ROLL` | `L70-L71` | `15` / `50` | `3` / `10` | Rolls every 15d on a 0–50 die (high battle variance) |
| `NPathFinding` | `EMBARK_COST` / `DISEMBARK_COST` | `L75-L76` | `45` / `15` | `30` / `10` | +50% sea pathing penalty |
| `NPlayer` | `MIN_PATH_COST_SAVINGS_TO_CONSIDER_WATER_PATH` | `L80` | `60` | `45` | Avoids short sea hops |
| `NCharacterOpinion` | `CONCUBINE`, `SAME_TRAIT`, `OPPOSITE_TRAIT` | `L85-L88` | `5` / `10` / `-10` | `0` / `5` / `-5` | Stronger trait & concubine opinion polarity |
| `NCharacterOpinion` | `PIOUS` / `PRESTIGIOUS` | `L90`, `L92` | `{-10..30}` / `{-10..20}` | `{-10..75}` / `{-10..30}` | Lower piety/prestige opinion caps |
| `NCharacterOpinion` | `OFFENSIVE_WAR_PENALTY_PER_MONTH`, `COUNT_LIEGE_HOLDS_MY_DUCHY`, `TOO_MANY_DUCHIES_OPINION` | `L94,L97,L101` | `1` / `-30` / `-50` | `0.5` / `-25` / `-15` | Stricter war & duchy penalties |
| `NCharacterOpinion` | `PREDECESSOR_OPINION_SCALE_POSITIVE` / `NEGATIVE` | `L99-L100` | `0.3` / `0.6` | `0.25` / `0.5` | Stronger predecessor opinion inheritance |
| `NDomain` | `ABOVE_LIMIT_TAX_INCOME_PENALTY` / `LEVY_PENALTY` | `L105-L106` | `0.33` / `0.33` | `0.2` / `0.2` | -33% per county over domain limit |
| `NDomain` | `TAX_AT_ZERO_COUNTY_CONTROL`, `LEVIES_AT_MAX_COUNTY_DEVELOPMENT`, `TAX_AT_MAX_COUNTY_DEVELOPMENT` | `L109-L111` | `0.33` / `0.66` / `0.25` | *(removed in 1.21)* | Legacy defines ignored; ported via `00_basic_modifiers.txt` & `zz_darkages_121_economy_defines.txt` |
| `NArmy` | `MOVEMENT_SPEED_RETREAT` / `MOVEMENT_SPEED` | `L115-L116` | `3` / `2` | `4.5` / `3` | 33% slower land movement |
| `NArmy` | `REGIMENT_MONTHLY_REINFORCE_SPEED` / `MAA_...` | `L118-L119` | `0.02` / `0.05` | `0.03` / `0.1` | Slower levy (-33%) & MaA (-50%) reinforcement |
| `NCounty` | `COUNTY_CONTROL_LOSS_ON_HOSTILE_OWNER_CHANGE` | `L123` | `25` | `20` | **Overridden to `0`** by `zz_darkages_121_economy_defines.txt` (`L16`) |
| `NRoyalCourt` | `MIN_MONTHS_BETWEEN_COURT_EVENTS` / `RANDOM_...` / `ABSENT` | `L127-L130` | `96` / `32` / `120` | `48` / `16` / `100` | Court events half as frequent |
| `NInventory` | `ARTIFACT_DURABILITY_DECAY_DISPLAY`, quality thresholds | `L134-L139` | `1.0` / `100,150,200` | `0.0` / `50,130,180` | Displayed artifact decay & higher quality bars |
| `NTravel` | `TRAVEL_DANGER_MINIMUM` / `DANGER_TYPE_SCORES` | `L143`, `L145` | `10` / `{ 10 85 ... }` | `1` / `{ 1 85 ... }` | 10x higher minimum travel danger |
| `NMercenary` | `LEVIES`, `MIN/MAX_HIRE_MONTHS`, `ALLOWED_DEBT_MONTHS` | `L159-L181` | `{300 600 900}` / `12` / `120` / `36` | `{400 800 1200}` / `11` / `108` / `24` | Note: `NMercenary` header appears twice (`L159`, `L177`) |
| `NOldAge` | `LOWER_PROWESS_START_AGE` / `MAX_CHANCE` / `FACTOR` | `L169-L173` | `40` / `0.90` / `0.15` | `45` / `0.75` / `0.1` | Earlier & steeper prowess decay with age |
| `NScheme` | `CONTRACT_SCHEME_MAX_SUCCESS_CHANCE` | `L185` | `95` | `100` | Contracts keep a 5% minimum failure chance |

---

## 4. `1.21` Economy, Trade & Control Defines (`zz_darkages_121_economy_defines.txt`, New in `v2.1`)

| Section | Key | Line | Dark Ages `v2.1` | Vanilla `1.21` | Design Rationale (`DA_121`) |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `NDomain` | `TAX_AT_MAX_COUNTY_PROSPERITY` | `L4` | `0.125` | `0.25` | Preserves DA's `-50%` ratio relative to vanilla (replaces removed `TAX_AT_MAX_COUNTY_DEVELOPMENT`) |
| `NTrade` | `BUY_PRICE_SCALAR` | `L9` | `0.95` | `0.95` | Restored to vanilla `1.21` in `2.1` (`2.0` had `0.76`, unintentionally making trade purchases cheaper) |
| `NTrade` | `SELL_PRICE_SCALAR` | `L10` | `0.8` | `1.0` | Reduces trade route and toll income by `20%`, matching DA building tax scaling |
| `NCounty` | `COUNTY_CONTROL_LOSS_ON_HOSTILE_OWNER_CHANGE` | `L16` | `0` | `20` | Overrides `darkages_defines.txt:L123`; conquest loss is applied dynamically via `darkages_121_conquest_control_on_actions.txt` (`-7 * baseline/35`) |

---

## 5. AI Defines (`common/defines/ai/zzzz_darkages_ai.txt`)

| Section | Key | Line | Dark Ages | Vanilla `1.21` | AI Effect |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `NAI` | `MARRIAGE_MALE_DESPERATION_AGE` / `FEMALE` / `MULT` | `L2-L4` | `40` / `30` / `75` | `25` / `25` / `50` | AI delays lowborn/desperation marriages until `40` (male) / `30` (female) |
| `NAI` | `MIN_PATH_COST_TO_CONSIDER_WATER_PATH` / `SAVINGS` | `L5-L6` | `130` / `100` | `120` / `65` | AI requires >=100 days path savings before embarking (`#Cardolan`) |
| `NAI` | `AI_BASE_WAR_CHANCE` | `L7` | `0.6` | `1` | -40% AI war declaration tendency |
| `NAI` | `AI_WAR_BASE_COOLDOWN` | `L8` | `1095` | `50` | Minimum 3-year cooldown between AI wars |
| `NAI` | `DESIRED_WAR_SIDE_POWER` | `L9` | `2.5` | `1.25` | AI attacks only with ~2.5x expected power advantage |
| `NAI` | `MAX_NUMBER_OF_COURTS_TO_SEARCH_FOR_SPOUSES` / `CANDIDATES` | `L10,L20` | `{ 0 0 64 64 64 64 64 }` | `{ 0 0 8..32 }` / `{ 0 0 4..64 }` | Scans up to `64` courts/candidates for noble spouses |
| `NAI` | `NORMAL_SUB_REGIMENTS_PER_SIEGE_SUB_REGIMENT` / `SUBTRACT` | `L35,L44` | `3` / `2` | `5` / `3` | AI builds proportionally more siege MaA |
| `NActivity` | `ACTIVITY_SCORE_THRESHOLD` | `L53` | `40` | `20` | AI needs double score threshold to host activities |
