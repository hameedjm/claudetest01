#!/usr/bin/env bash
# ينسخ كل المهارات من هذا المستودع إلى ~/.claude/skills
# عشان تشتغل في Claude Code على جهازك في أي مشروع، مو بس هذا المستودع.
# الاستخدام (من داخل المستودع):  bash scripts/install-skills.sh
set -euo pipefail
repo_dir="$(cd "$(dirname "$0")/.." && pwd)"
src="$repo_dir/.claude/skills"
dest="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills"
mkdir -p "$dest"
count=0
for d in "$src"/*/; do
  [ -f "$d/SKILL.md" ] || continue
  name="$(basename "$d")"
  rm -rf "${dest:?}/$name"
  cp -R "$d" "$dest/$name"
  count=$((count + 1))
done
echo "تم تثبيت $count مهارة في: $dest"
