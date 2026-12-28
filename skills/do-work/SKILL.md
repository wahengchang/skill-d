---
name: do-work
description: 依原工作文件開發功能、修正問題或重構，以可獨立驗收的 milestone 推進實作、驗證與 PR 交付。
---

# Do Work

先讀 [工作文件約定](../draft-to-work/references/work-documents.md)。理解到足以開始工作後直接推進，沿用規劃決策。

## 接手與工作環境

收到工作文件時，直接讀原文件、總覽與前置依賴，保留其絕對路徑供 review 使用。缺少文件的小型明確任務可直接依使用者原始要求執行；需要多階段規劃才使用 [draft-to-work](../draft-to-work/SKILL.md)，不另建一份重述需求的 plan。

在專用 branch／worktree 工作；沿用本任務已有的隔離環境。新建時以最新主線為預設，使用者指定基底時從其指定版本開始。同步主線只做安全 fast-forward；保留既有修改，不強制 reset。

## 實作與驗證

通常一次完成一份工作文件，對應一個 milestone／PR。核對前置交付可用後，盡早完成可驗收的端到端路徑，再補齊必要細節。
- 在有意義的工作單位留下 commit。
- 測試涵蓋實際風險；能合理先證明失敗時採 Red → Green。既有測試只有修改前確實失敗才算 Red 證據；UI／視覺工作不強制。
- 依 repository 要求執行檢查與相關 E2E，區分 mock、真實整合及未驗證部分。
- 在原工作文件更新狀態、必要修訂及證據連結；重大模組上線或大修時，依共用約定同步必要正式文件。

## 實作 review 與 PR 交付

需要獨立實作審查時呼叫 [ai-x](../ai-x/SKILL.md)，傳原工作文件路徑、變更範圍及驗證證據；依其模式處理有效 findings 並重新驗證。

完成後檢查最終 diff 與範圍、建立 PR，將 PR 連結回填原工作文件／總覽。PR 說明交付行為、驗證與限制；不是另一份需求文件。

PR review 是另行手動或指令啟動的操作；不因建立 PR 自動觸發，也不設 review 關卡。本 skill 不自動 merge、housekeeping 或啟動下一項工作。
