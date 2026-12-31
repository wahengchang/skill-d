# 04｜PeakFrame 攝影與 Vue 補測

Orca 工單 193 有 30 筆正式試跑、60 份首終版快照及 1,290 筆 Vue 原版 Playwright 判定。PeakFrame 由 Claude Sonnet 5.6 與 Antigravity Gemini Neon（均為 High）各完成 20 組視覺與 UX 盲評。歸檔交付對應 Orca 工單 199。

[Benchmark 索引](../README.md) · [離線報告](report.html) · [計畫摘錄](plan.md) · [結果 JSON](results.json) · [公開證據 ZIP](evidence.zip) · [SHA-256](SHA256SUMS)

| 條件 | PeakFrame 終版視覺／8 | PeakFrame 終版 UX／10 | Vue 終版通過數 | Vue 終版成功率 |
| --- | ---: | ---: | ---: | ---: |
| A · [規格加票單](../2026-12-30-01-spec-and-tickets/README.md) | 5.9 | 9.1 | 155 / 215 | 72.1% |
| B · [有技能，規格直接開工](../2026-12-30-02-spec-direct/README.md) | 6.4 | 9.8 | 157 / 215 | 73.0% |
| C · [停用技能，規格直接開工](../2026-12-30-03-spec-direct-no-skills/README.md) | 7.1 | 9.6 | 196 / 215 | 91.2% |

攝影分數等權平均兩位評審，再平均同條件五組。評審對同一配對的偏好一致為視覺 7 / 20、UX 13 / 20，包含平手。Vue 終版最高 41 / 43，MMM B 與 LLH C 同分。Vue 首版合計通過 501 / 645，終版通過 508 / 645，兩個階段各有 0 / 15 組全過。每格只有一個正式樣本。

## 重算報告

- 正式樣本取已交付且首終版齊全的 30 筆。Token 倍數與時間倍數各除以同題同指標最低正值。PeakFrame 的分母為 119,288 token、約 240.168 秒，Vue 為 310,216 token、約 368.727 秒。JSON 保留秒數原精度及 32 筆嘗試。
- Vue 每階段用 43 筆預期測例。ZIP 保留 30 份去敏 Playwright 投影及逐例 JSON Pointer。每組成功率為通過數除以 43，分條件逐例成功率的分母為 215。
- 盲評 ZIP 保留兩份各 20 列的 CSV、左右次序、每側九項分數、偏好及經去敏的評審觀察。重複候選先在評審內平均，兩位評審的平均再等權合併。配對偏好按候選對齊左右並保留平手。30 份 UX 摘錄各附桌機與手機觀察。
- `cases/` 將公開案例 ID 連至 60 個快照指紋與各階段證據。`sources.json` 保存固定上游版本、六卷原始附件與最後 HTML 的指紋，以及評審原件來源。完整原件依 Orca 工單 193 留存。

在本目錄核對五個公開檔案後，可用 Python 3.9 以上離線執行 ZIP 內附的重算程式，比對 `results.json`、逐例來源和盲評表。

```sh
shasum -a 256 -c SHA256SUMS
python3 -m zipfile -e evidence.zip evidence
python3 evidence/verify.py results.json
```
