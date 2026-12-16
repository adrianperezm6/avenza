#!/usr/bin/env bash
# Copia la base de conocimiento de CMO al repo (si existe) antes de desplegar.
SRC=/workspace/avenza/site-kb/knowledge-base.md
DIR="$(cd "$(dirname "$0")/.." && pwd)"
if [ -f "$SRC" ]; then cp "$SRC" "$DIR/knowledge-base.md"; echo "KB de CMO copiada"; else echo "Sin KB de CMO; se usa placeholder"; fi
