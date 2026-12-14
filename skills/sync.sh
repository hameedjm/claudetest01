#!/usr/bin/env bash
# ينسخ المهارات المتزامنة من الحساب (داخل جلسة Claude Code) إلى هذا المجلد ويحدّث الفهرس
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
for base in "$HOME"/.claude/plugins/synced/*/; do
  for d in "$base"*/; do
    pj="$d.claude-plugin/plugin.json"; [ -f "$pj" ] || continue
    n=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['name'])" "$pj")
    rm -rf "$REPO/skills/$n"; mkdir -p "$REPO/skills/$n"
    tar -C "$d" --exclude=node_modules --exclude=.git --exclude=tests --exclude=benchmarks --exclude=evals --exclude=__pycache__ --exclude='*.gif' -cf - . | tar -C "$REPO/skills/$n" -xf -
    echo "✓ $n"
  done
done
python3 - "$REPO" <<'PY'
import json,os,sys
r=sys.argv[1]; os.chdir(r); pl=[]
for n in sorted(os.listdir('skills')):
    pj=f'skills/{n}/.claude-plugin/plugin.json'
    if os.path.isfile(pj):
        pl.append({"name":n,"source":f"./skills/{n}","description":json.load(open(pj)).get("description","")[:300]})
os.makedirs('.claude-plugin',exist_ok=True)
json.dump({"name":"my-skills","owner":{"name":"hameedjm"},"plugins":pl},open('.claude-plugin/marketplace.json','w'),indent=2,ensure_ascii=False)
print(len(pl),"plugins in marketplace")
PY
