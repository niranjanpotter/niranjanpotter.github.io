# Website Post-Change Verification Rule (`D:\niranjanpotter.github.io`)

After finishing any edits to this website (or its companion sites `D:\mulesoft-hub` and `D:\enterprise-integration-hub`):

1. Run `python D:\mulesoft-hub\scripts\verify_all_sites_post_change.py --fix` to sync cross-site numbering, `llms.txt`, `llms-full.txt`, `feed.xml`, `sitemap.xml`, and duplicate canonicals.
2. Run `python D:\mulesoft-hub\scripts\verify_all_sites_post_change.py --check` and ensure exit code `0`.
3. Stage explicit changed files only (never `git add -A`; leave pre-existing untracked `assets/js/hub.1adf18c3.js` untouched unless asked) and push with `$env:GIT_TERMINAL_PROMPT="0"`.
4. After deployment propagates, run `python D:\mulesoft-hub\scripts\verify_all_sites_post_change.py --check --live` and ensure exit code `0`.
5. Submit any new/updated URLs to IndexNow (`key: e8c4f1a9b7d24e5093a6c8d1f2e4b7a3`) and keep all configs on **\$0 free** tiers.
