#!/usr/bin/env bash
# يثبت المهارات من هذا المجلد في ~/.claude/skills على الكمبيوتر (Mac/Linux/WSL)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TARGET="${HOME}/.claude/skills"
mkdir -p "$TARGET"
plugins=("$@"); [ ${#plugins[@]} -eq 0 ] && plugins=($(ls -d "$HERE"/*/ | xargs -n1 basename))
for p in "${plugins[@]}"; do
  src="$HERE/$p"; [ -d "$src" ] || { echo "غير موجود: $p"; continue; }
  if [ -d "$src/skills" ]; then
    for s in "$src"/skills/*/; do n=$(basename "$s"); rm -rf "$TARGET/$n"; cp -R "$s" "$TARGET/$n"; echo "✓ $p/$n"; done
  elif [ -f "$src/SKILL.md" ]; then
    rm -rf "$TARGET/$p"; cp -R "$src" "$TARGET/$p"; echo "✓ $p"
  fi
done
echo "تم. افتح جلسة Claude Code جديدة واكتب / عشان تشوف المهارات."
