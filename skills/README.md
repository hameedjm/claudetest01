# 🧰 مهاراتي (Skills)

نسخة احتياطية منظمة لكل المهارات (الإضافات / Plugins) اللي أضفتها لحسابي.
كل مجلد هنا = إضافة كاملة كما جت (مهاراتها + سكربتاتها + إعداداتها).

## الفهرس

| الإضافة | عدد المهارات | المهارات |
|---|---|---|
| `design` | 7 | accessibility-review, design-critique, design-handoff, design-system, research-synthesis, user-research, ux-copy |
| `equity-research` | 9 | catalyst-calendar, earnings-analysis, earnings-preview, idea-generation, initiating-coverage, model-update, morning-note, sector-overview, thesis-tracker |
| `ffmpeg-llm` | 1 | ffmpeg-command |
| `frontend-design` | 1 | frontend-design |
| `geoai` | 18 | arcgis-pro-automation, cartography-geoviz, change-detection, geo-data-engineering, geo-deep-learning, geoai-orchestrator, geostatistics-interpolation, google-earth-engine, mcda-suitability-analysis, ml-experiment-standards, movement-trajectory, network-accessibility-analysis, point-cloud-lidar, postgis-spatial-sql, remote-sensing-analysis, spatial-statistics, swe-devops-standards, terrain-hydrology |
| `marketing` | 53 | ab-testing, ad-creative, ads, ai-seo, analytics, aso, attribution, churn-prevention, co-marketing, cold-email, community-marketing, competitor-profiling, competitors, content-strategy, conversion-tracking, copy-editing, copywriting, cro, customer-research, directory-submissions, emails, events, free-tools, image, influencer-marketing, launch, lead-magnets, link-building, marketing-council, marketing-ideas, marketing-loops, marketing-plan, marketing-psychology, offers, onboarding, paywalls, popups, pricing, product-marketing, programmatic-seo, prospecting, public-relations, referrals, reverse-engineer-marketing, revops, sales-enablement, schema, seo-audit, signup, site-architecture, sms, social, video |
| `prompt-design` | 1 | prompt-design |
| `reanimate` | 1 | reanimate |
| `remotion` | 12 | remotion-best-practices, remotion-captions, remotion-create, remotion-docs, remotion-interactivity, remotion-maps, remotion-markup, remotion-multimedia, remotion-render, remotion-saas, remotion-studio, remotion-upgrade |
| `superpowers` | 15 | brainstorming, diagnosing-superpowers, dispatching-parallel-agents, executing-plans, finishing-a-development-branch, receiving-code-review, requesting-code-review, subagent-driven-development, systematic-debugging, test-driven-development, using-git-worktrees, using-superpowers, verification-before-completion, writing-plans, writing-skills |
| `telegram` | 2 | access, configure |
| `watch-video` | 1 | watch-video |

> ملاحظة: `marketing` (من coreyhaines31/marketingskills، ترخيص MIT) مضافة من GitHub ومو من الحساب، فما توصل للجوال إلا إذا رفعتها لحسابك.

## وين تشتغل؟

| المكان | كيف توصل المهارات |
|---|---|
| الجوال / claude.ai / تطبيق Claude | تلقائياً من الحساب (Settings ← Customize ← Plugins/Skills) |
| جلسات Claude Code السحابية (هنا) | تلقائياً من الحساب + هذا المستودع |
| Claude Code على الكمبيوتر | تلقائياً لو مسجل بنفس الحساب، وإذا لا: شغّل `install.sh` أو أوامر الماركت بليس تحت |

## التثبيت على الكمبيوتر (احتياطي)

داخل Claude Code:
```
/plugin marketplace add hameedjm/claudetest01
/plugin install superpowers@my-skills
```
(كرر `/plugin install <اسم>@my-skills` لأي إضافة من الفهرس)

أو من الطرفية بعد ما تنسخ المستودع:
```
bash skills/install.sh        # يثبت الكل
bash skills/install.sh geoai  # يثبت إضافة وحدة
```

## إضافة مهارة جديدة
1. أضفها من الحساب (عشان تنزل على الجوال والكمبيوتر تلقائياً).
2. في أي جلسة Claude Code على هذا المستودع قل: **"زامن المهارات"** — يفحص سلامتها، ينسخها هنا، يحدّث الفهرس، ويرفعها.
