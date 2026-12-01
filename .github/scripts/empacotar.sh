#!/usr/bin/env bash
# Gera o zip do mod pronto para a pasta "mod/" do CK3.
# Uso: .github/scripts/empacotar.sh <versao> <pasta-de-saida>
# Só entram darkages.mod e darkages/ (docs/, README, .github etc. ficam de fora).
set -euo pipefail

VER="$1"
OUT="$2"
BUILD="$(mktemp -d)"

cp -r darkages "$BUILD/darkages"
cp darkages.mod "$BUILD/darkages.mod"

# Versão: troca o número depois do último "v" (ex: "... update v2.1" -> "... update v2.2.0").
# Se não houver "v<numero>", substitui o campo inteiro.
for f in "$BUILD/darkages.mod" "$BUILD/darkages/descriptor.mod"; do
  if grep -Eq '^version=".*v[0-9][0-9.]*"' "$f"; then
    sed -i -E "s/^(version=\".*v)[0-9][0-9.]*\"/\1${VER}\"/" "$f"
  else
    sed -i -E "s/^version=\".*\"/version=\"${VER}\"/" "$f"
  fi
done

# path relativo: funciona em qualquer PC quando extraído em Documents/Paradox Interactive/Crusader Kings III/mod/
sed -i -E '/^path=/d' "$BUILD/darkages.mod"
printf '\npath="mod/darkages"\n' >> "$BUILD/darkages.mod"

# Beta: aparece como mod separado no launcher e sem id da Workshop,
# para um upload por engano não sobrescrever o item publicado.
if [[ "$VER" == *-beta.* ]]; then
  sed -i -E -e 's/^name="(.*)"/name="\1 [BETA]"/' -e '/^remote_file_id=/d' \
    "$BUILD/darkages.mod" "$BUILD/darkages/descriptor.mod"
fi

mkdir -p "$OUT"
ZIP="$(cd "$OUT" && pwd)/DarkAges-v${VER}.zip"
rm -f "$ZIP"
(cd "$BUILD" && zip -r -q -X "$ZIP" darkages.mod darkages)
rm -rf "$BUILD"
echo "$ZIP"
