# What counts as mod content for releases (stable and beta).
# Only a change in these paths creates a version; docs/, wiki/, .github/ and any
# documentation inside the mod folder (*.md, *.info) do not.
MOD_PATHS=(
  darkages
  darkages.mod
  ':(exclude,glob)darkages/**/*.md'
  ':(exclude,glob)darkages/**/*.info'
)
