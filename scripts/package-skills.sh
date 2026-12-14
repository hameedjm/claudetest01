#!/usr/bin/env bash
# يجهّز كل مهارة كملف zip منفصل لرفعها على تطبيق Claude (الجوال/الويب/سطح المكتب):
# الإعدادات ← Capabilities ← Skills ← Upload skill
# الاستخدام:  bash scripts/package-skills.sh [مجلد_الإخراج] [اسم_مهارة ...]
# بدون أسماء = كل المهارات.
set -euo pipefail
repo_dir="$(cd "$(dirname "$0")/.." && pwd)"
src="$repo_dir/.claude/skills"
out="$(mkdir -p "${1:-$repo_dir/dist/skills}" && cd "${1:-$repo_dir/dist/skills}" && pwd)"
shift || true
names=("$@")
if [ ${#names[@]} -eq 0 ]; then
  for d in "$src"/*/; do [ -f "$d/SKILL.md" ] && names+=("$(basename "$d")"); done
fi
for name in "${names[@]}"; do
  [ -f "$src/$name/SKILL.md" ] || { echo "ما لقيت المهارة: $name" >&2; continue; }
  rm -f "$out/$name.zip"
  (cd "$src" && zip -qr "$out/$name.zip" "$name" -x "$name/evals/*")
done
echo "تم تجهيز ${#names[@]} ملف في: $out"
