# skill-d

給 Codex 和 OpenCode 的 14 個工程技能。全域安裝一次，在各專案的工作目錄使用。規劃與交接文件留在目前 worktree 的 `.scratch/`，不用另外執行 setup。

## 安裝與更新

需要 Node.js 22.20+。先用 `npx skills list -g` 確認同名技能的來源。若已裝 Matt 原版，請先選定要保留的版本，避免同名覆蓋。更新整套時也可重跑相同的安裝命令。

```sh
npx skills add wahengchang/skill-d -g -a codex opencode --skill '*' --copy
```

開發本機版本時，在本 repo 根目錄用 `npx skills add . -g -a codex opencode --skill '*' --copy`。同一台機器選一種來源。全域只涵蓋執行安裝的使用者環境。其他主機、帳號或隔離環境需要各自安裝。

**從舊版升級**　安裝新版可能保留三個舊技能。確認清單裡的舊版來自本庫且沒有需要保留的本機修改後，按需移除。這不會搬動專案的舊草稿。

```sh
npx skills remove draft-to-plan draft-to-work do-work -g -a codex opencode
```

## 第一次使用

進入目標專案，例如 `~/projects/xba`。以下以 Codex 為例，每一步都可以單獨啟動。需求已清楚時可直接從原工單進入 `implement`。

```text
$grill-with-docs 討論 CSV 匯出，先釐清欄位和權限，功能名稱 csv-export。
$to-spec 把已確認的需求整理到 .scratch/csv-export/spec.md。
$to-tickets 依 .scratch/csv-export/spec.md 建立可獨立驗收的工作。
$implement 執行 .scratch/csv-export/issues/01-export.md，只做這一張，先不推送。
```

最後一行請使用上一步回傳的實際檔名。跨 worktree 時，將原始規格、工單及必要依賴提供給接手者。只有路徑或交接摘要可能無法還原原始要求。

| 階段 | 入口與方法 | 產出 |
| --- | --- | --- |
| 需求 | [grill-with-docs](skills/grill-with-docs/SKILL.md) 使用 [grilling](skills/grilling/SKILL.md) 和 [domain-modeling](skills/domain-modeling/SKILL.md) | 已決事項、依據和待決問題 |
| 驗證 | [prototype](skills/prototype/SKILL.md) | 可執行的邏輯實驗或 UI 版本 |
| 規劃 | [to-spec](skills/to-spec/SKILL.md)、[to-tickets](skills/to-tickets/SKILL.md) | 驗收條件、工作切片與依賴 |
| 交接 | [handoff](skills/handoff/SKILL.md) | 原文位置、版本、證據、下一步 |
| 實作 | [implement](skills/implement/SKILL.md)、[tdd](skills/tdd/SKILL.md)、[diagnosing-bugs](skills/diagnosing-bugs/SKILL.md) | 指定範圍的變更與測試結果 |
| 審查交付 | [code-review](skills/code-review/SKILL.md)、[pr](skills/pr/SKILL.md) | 分開檢查工程規範與需求，撰寫 PR 說明 |
| 架構 | [codebase-design](skills/codebase-design/SKILL.md)、[improve-codebase-architecture](skills/improve-codebase-architecture/SKILL.md) | 模組設計與可離線閱讀的 HTML 報告 |

## 專案資料放在哪裡

以呼叫端指定的專案為準。Git 專案通常從目前 worktree 的根目錄解析路徑。技能安裝目錄只供讀取。建議在每個目標專案的 `.gitignore` 加入 `/.scratch/`。本庫的忽略設定只對本庫有效，全域安裝不會修改目標專案。

| 相對路徑 | 用途 |
| --- | --- |
| `.scratch/<feature>/decisions.md` | 提案、確認內容、原始來源和待決事項 |
| `.scratch/<feature>/spec.md` | 規格與可追溯的驗收編號 |
| `.scratch/<feature>/issues/NN-slug.md` | 一份文件一個工作，重跑保留 ID、狀態、備註與證據 |
| `.scratch/<feature>/prototype/`、`.scratch/<feature>/debug/` | 獨立原型與已遮蔽敏感資料的除錯材料 |
| `.scratch/handoffs/`、`.scratch/reports/` | 含時間戳的交接文件與架構報告 |

正式原始碼、測試與已授權的領域文件沿用各專案原有結構。整合式 UI 原型可在指定的實驗分支開發。規劃不自動改正式文件或開遠端工單。這些路徑規則是給 Agent 的指令，沒有建立檔案系統沙箱。

## 給 Worker 和自動化

- 交辦時指定技能名、工作目錄、原始需求或可讀快照、驗收條件與交付範圍。涉及 Git 時附基準版本。若有多個 repo，明確指出這次要寫哪一個。
- 例如 `$implement 依附件中的原始工單與 spec 在目前 worktree 實作。無人值守，只交付 diff 和驗證證據。`
- 缺少必要決策或原文時，回報缺口與可繼續的部分。無人值守時不等待互動。自我檢查和獨立審查分開標示。
- `pr` 只草擬說明。派工、排程、狀態同步、推送與發布由呼叫端依任務授權處理。未內建 Bot 設定或跨專案自動化。

## 來源與檢查

改自 [mattpocock/skills · 558baad](https://github.com/mattpocock/skills/tree/558baad362af1352fb24c7998d758ba15ed8d581/skills)。保留 [MIT 授權](LICENSE) 與 [PR 方法來源](skills/pr/CREDITS.md)。`grilling`、`handoff` 來自 productivity，其餘來自 engineering。各技能保留上游名稱與啟動設定。

維護時可在 checkout 跑 `node scripts/check.mjs`。若要驗證全域副本與目前 checkout 一致，可跑 `node scripts/check.mjs "$HOME/.agents/skills"`。檢查不會執行安裝或修改專案。
